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

/** Starts reading and returns a function that stops it. Call it from a click, or browsers will block the sound. */
export const narrate = ({ lang, lines, src, times, rate, pause, onLine, onEnd }: Narration): (() => void) => {
  let active = true;
  let audio: HTMLAudioElement | undefined;

  const finish = () => {
    if (!active) return;
    active = false;
    onEnd();
  };

  const readAloud = async () => {
    const voice = pickVoice(lang);
    let hasVoice = voice !== undefined;
    for (const [i, line] of lines.entries()) {
      if (!active) return;
      onLine(i);
      const started = Date.now();
      if (hasVoice && voice) hasVoice = await speak(spoken(line, lang), voice, rate);
      // Without a voice the captions still move on, at reading speed.
      if (!hasVoice) await sleep(Math.max(0, 1300 + words(line) * 330 - (Date.now() - started)));
      await sleep(pause);
    }
    finish();
  };

  const playRecording = (address: string) => {
    // Without times, captions follow the recording by length: a line with twice the words gets twice the time.
    const weights = lines.map((line) => words(line) + 3);
    const total = weights.reduce((a, b) => a + b, 0);
    let current = -1;
    audio = new Audio(address);
    audio.ontimeupdate = () => {
      if (!active || !audio?.duration) return;
      let index: number;
      if (times) {
        const now = audio.currentTime + CAPTION_LEAD;
        index = Math.max(
          0,
          times.findLastIndex((time) => time <= now),
        );
      } else {
        let left = (audio.currentTime / audio.duration) * total;
        const found = weights.findIndex((w) => (left -= w) < 0);
        index = found < 0 ? lines.length - 1 : found;
      }
      if (index !== current) onLine((current = index));
    };
    audio.onended = finish;
    audio.play().catch(() => active && void readAloud());
  };

  if (src) playRecording(src);
  else void readAloud();

  return () => {
    active = false;
    audio?.pause();
    if ('speechSynthesis' in globalThis) speechSynthesis.cancel();
  };
};

/** Recordings live beside the site, so the address follows the folder it is served from. */
export const mediaUrl = (path: string | undefined) => (path ? import.meta.env.BASE_URL + path : undefined);
