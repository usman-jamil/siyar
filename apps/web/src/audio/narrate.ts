import type { Lang } from '@siyar/content/types';

export type Narration = {
  lang: Lang;
  /** The text, one entry per caption or paragraph. */
  lines: string[];
  /** Address of the recording. Without it, or if it fails, the browser's own voice reads the lines. */
  src?: string | undefined;
  /** When each line starts in the recording, in seconds. */
  times?: number[] | undefined;
  /** Speed of the browser voice. 1 is normal. */
  rate: number;
  /** Silence after each line of the browser voice, in milliseconds. */
  pause: number;
  onLine: (index: number) => void;
  onEnd: () => void;
  /** The line to begin with. */
  from?: number;
  /** How fast to play. 1 is as recorded. */
  speed?: number;
};

export type Narrator = {
  /** Ends it for good. */
  stop: () => void;
  pause: () => void;
  resume: () => void;
  /** Goes to the start of a line. A paused narrator stays paused. */
  seek: (line: number) => void;
  setSpeed: (speed: number) => void;
};

/** Captions fade in, so they start slightly before the voice. */
const CAPTION_LEAD = 0.25;

const words = (text: string) => text.split(/\s+/).length;
const spoken = (text: string, lang: Lang) =>
  text.replaceAll('ﷺ', lang === 'ur' ? 'صلی اللہ علیہ وسلم' : 'peace be upon him');
const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** The site uses one male voice. Browsers do not say which voices are male, so this goes by common names. */
const pickVoice = (lang: Lang) => {
  if (!('speechSynthesis' in globalThis)) return undefined;
  const voices = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
  return voices.find((v) => /\b(male|david|daniel|george|mark|guy|asad|salman)\b/i.test(v.name)) ?? voices[0];
};

/** Resolves to false when the voice never started, which happens in some embedded browsers. */
const speak = (text: string, voice: SpeechSynthesisVoice, rate: number) =>
  new Promise<boolean>((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    Object.assign(utterance, { voice, lang: voice.lang, rate, pitch: 0.72 });
    let started = false;
    utterance.onstart = () => (started = true);
    utterance.onend = () => resolve(true);
    utterance.onerror = () => resolve(started);
    setTimeout(() => started || resolve(false), 1800);
    speechSynthesis.speak(utterance);
  });

/** Starts reading. Call it from a click, or browsers will block the sound. */
export const narrate = ({
  lang,
  lines,
  src,
  times,
  rate,
  pause,
  onLine,
  onEnd,
  from = 0,
  speed = 1,
}: Narration): Narrator => {
  let active = true;
  let paused = false;
  let current = -1;
  let audio: HTMLAudioElement | undefined;
  /** Every start of the browser voice gets a number, so that an older one knows it is no longer wanted. */
  let run = 0;

  const show = (index: number) => {
    if (index !== current) onLine((current = index));
  };
  const finish = () => {
    if (!active) return;
    active = false;
    onEnd();
  };
  const silence = () => {
    run++;
    if ('speechSynthesis' in globalThis) speechSynthesis.cancel();
  };

  const readAloud = async (start: number) => {
    const mine = ++run;
    const wanted = () => active && mine === run;
    const voice = pickVoice(lang);
    let hasVoice = voice !== undefined;
    for (const [i, line] of lines.entries()) {
      if (i < start) continue;
      if (!wanted()) return;
      show(i);
      const started = Date.now();
      if (hasVoice && voice) hasVoice = await speak(spoken(line, lang), voice, rate * speed);
      if (!wanted()) return;
      // Without a voice the captions still move on, at reading speed.
      if (!hasVoice) await sleep(Math.max(0, (1300 + words(line) * 330) / speed - (Date.now() - started)));
      await sleep(pause / speed);
    }
    if (wanted()) finish();
  };

  // Without times, captions follow the recording by length: a line with twice the words gets twice the time.
  const weights = lines.map((line) => words(line) + 3);
  const total = weights.reduce((a, b) => a + b, 0);
  const lineAt = (seconds: number, duration: number) => {
    if (times)
      return Math.max(
        0,
        times.findLastIndex((time) => time <= seconds + CAPTION_LEAD),
      );
    let left = (seconds / duration) * total;
    const found = weights.findIndex((w) => (left -= w) < 0);
    return found < 0 ? lines.length - 1 : found;
  };
  const startOf = (line: number, duration: number) =>
    times?.[line] ?? (weights.slice(0, line).reduce((a, b) => a + b, 0) / total) * (duration || 0);

  const fallBack = () => {
    // A pause also ends an unfinished play(), and is no reason to change the voice.
    if (!active || paused || !audio) return;
    audio = undefined;
    void readAloud(Math.max(0, current));
  };

  const playRecording = (address: string) => {
    const recording = new Audio(address);
    audio = recording;
    recording.playbackRate = speed;
    recording.ontimeupdate = () => {
      if (active && audio === recording && recording.duration && !recording.seeking)
        show(lineAt(recording.currentTime, recording.duration));
    };
    recording.onended = finish;
    if (from > 0) {
      show(from);
      if (times) recording.currentTime = startOf(from, 0);
      else
        recording.onloadedmetadata = () => {
          recording.currentTime = startOf(from, recording.duration);
        };
    }
    recording.play().catch(fallBack);
  };

  if (src) playRecording(src);
  else void readAloud(from);

  return {
    stop: () => {
      active = false;
      audio?.pause();
      silence();
    },
    pause: () => {
      paused = true;
      if (audio) audio.pause();
      else silence();
    },
    resume: () => {
      if (!active || !paused) return;
      paused = false;
      if (audio) audio.play().catch(fallBack);
      else void readAloud(Math.max(0, current));
    },
    seek: (line) => {
      if (!active) return;
      show(line);
      if (audio) audio.currentTime = startOf(line, audio.duration);
      else {
        silence();
        if (!paused) void readAloud(line);
      }
    },
    setSpeed: (value) => {
      speed = value;
      if (audio) audio.playbackRate = value;
    },
  };
};

/** Recordings live beside the site, so the address follows the folder it is served from. */
export const mediaUrl = (path: string | undefined) => (path ? import.meta.env.BASE_URL + path : undefined);
