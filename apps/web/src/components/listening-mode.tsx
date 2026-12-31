import type { Story } from '@siyar/content/types';
import { ChapterScene, chapterSceneAt, nextChapterScene, Scene } from '@siyar/scenes';
import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent } from 'react';
import { mediaUrl, narrate, type Narrator } from '../audio/narrate.ts';
import { dirOf, useLang } from '../i18n.ts';
import { BackIcon, CloseIcon, ForwardIcon, PauseIcon, PlayIcon } from './icons.tsx';
import { toPlainText } from './rich-text.tsx';

const SPEEDS = [1, 1.15, 0.85];

const placeKey = (story: Story) => `siyar:place:${story.lang}/${story.slug}`;

/** The paragraph where listening stopped last time. It stays on this device and is never sent anywhere. */
export const savedPlace = (story: Story): number => {
  try {
    const block = Number(localStorage.getItem(placeKey(story)));
    return Number.isInteger(block) && block > 0 && block < story.blocks.length ? block : 0;
  } catch {
    // Some browsers forbid storage in private windows.
    return 0;
  }
};

const savePlace = (story: Story, block: number) => {
  try {
    if (block > 0) localStorage.setItem(placeKey(story), String(block));
    else localStorage.removeItem(placeKey(story));
  } catch {
    // Then the story starts from the beginning next time.
  }
};

const next = <T,>(list: readonly T[], value: T): T => list[(list.indexOf(value) + 1) % list.length] ?? value;

/** The story as a film without people: a picture for each part, the voice, and subtitles in its language. */
export const ListeningMode = ({
  story,
  sections,
  from,
  onClose,
}: {
  story: Story;
  /** Block numbers of the headings. */
  sections: number[];
  /** Block to start with. */
  from: number;
  onClose: () => void;
}) => {
  const { lang, t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const narrator = useRef<Narrator | null>(null);
  const lines = story.captions.flatMap((captions, block) => captions.map((c) => ({ ...c, block })));
  const firstLine = (block: number) =>
    Math.max(
      0,
      lines.findIndex((l) => l.block === block),
    );
  const [line, setLine] = useState(() => firstLine(from));
  const [state, setState] = useState<'playing' | 'paused' | 'ended'>('playing');
  const [speed, setSpeed] = useState(1);

  const caption = lines[line];
  const block = caption?.block ?? 0;
  const section = Math.max(
    0,
    sections.findLastIndex((start) => start <= block),
  );
  const spoken = story.bodyLang;

  // The last picture stays below the new one while that fades in.
  const scene = chapterSceneAt(story.slug, sections, block) ?? '';
  const [scenes, setScenes] = useState([scene]);
  if (scenes.at(-1) !== scene) setScenes([...scenes.slice(-1), scene]);

  const upcoming = nextChapterScene(story.slug, scene);

  const play = (start: number) => {
    const times = lines.flatMap((l) => (l.at === undefined ? [] : [l.at]));
    return narrate({
      lang: spoken,
      lines: lines.map((l) => l.text),
      src: mediaUrl(story.audio.story),
      times: times.length === lines.length ? times : undefined,
      rate: 0.92,
      pause: 250,
      from: start,
      speed,
      onLine: setLine,
      onEnd: () => {
        setState('ended');
        savePlace(story, 0);
      },
    });
  };

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    playButton.current?.focus();
    return () => element?.close();
  }, []);

  const begin = useEffectEvent(() => play(line));
  useEffect(() => {
    narrator.current = begin();
    return () => narrator.current?.stop();
  }, []);

  const remember = useEffectEvent(() => {
    if (state !== 'ended') savePlace(story, block);
  });
  useEffect(() => remember(), [block]);

  const goTo = (target: number) => {
    const to = Math.min(Math.max(target, 0), lines.length - 1);
    if (state === 'ended') {
      narrator.current?.stop();
      narrator.current = play(to);
      setState('playing');
      setLine(to);
    } else narrator.current?.seek(to);
  };
  const toggle = () => {
    if (state === 'ended') goTo(0);
    else if (state === 'playing') {
      narrator.current?.pause();
      setState('paused');
    } else {
      narrator.current?.resume();
      setState('playing');
    }
  };
  const changeSpeed = () => {
    const value = next(SPEEDS, speed);
    setSpeed(value);
    narrator.current?.setSpeed(value);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const forward = dirOf(lang) === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
      goTo(line + (event.key === forward ? 1 : -1));
    // On a button, the space bar presses that button.
    else if (event.key === ' ' && !(event.target instanceof HTMLButtonElement)) toggle();
    else return;
    event.preventDefault();
  };

  const progress = (index: number) => {
    if (index !== section) return index < section ? 1 : 0;
    const start = firstLine(sections[index] ?? 0);
    const following = sections[index + 1];
    const end = following === undefined ? lines.length : firstLine(following);
    return (line - start + 1) / (end - start);
  };
  const titleOf = (start: number) => toPlainText(story.blocks[start]?.c ?? []);

  return (
    <dialog
      ref={dialog}
      className="listening-mode"
      aria-label={`${t.listeningMode}: ${story.name}`}
      onCancel={onClose}
      onKeyDown={onKeyDown}
    >
      <div className={state === 'playing' ? 'listening-scenes live' : 'listening-scenes'}>
        {scenes.map((name) => (
          <div key={name}>
            {name === '' ? <Scene slug={story.slug} /> : <ChapterScene slug={story.slug} name={name} />}
          </div>
        ))}
      </div>
      {/* Not shown. It only fetches the next picture, so that it is there when its paragraph begins. */}
      {upcoming !== undefined && (
        <div hidden key={upcoming}>
          <ChapterScene slug={story.slug} name={upcoming} />
        </div>
      )}

      <header className="listening-head pad">
        <div>
          <b>{story.name}</b>
          <span lang={spoken} dir={dirOf(spoken)}>
            {titleOf(sections[section] ?? 0)}
          </span>
        </div>
        <button type="button" className="round-button" aria-label={t.close} onClick={onClose}>
          <CloseIcon />
        </button>
      </header>

      <div className="listening-foot pad">
        {!story.audio.story && <p className="listening-note">{t.noRecording}</p>}
        {/* The voice says the same words, so screen readers are not told about every new line. */}
        <p className="subtitles" key={line} lang={spoken} dir={dirOf(spoken)}>
          {caption?.text}
        </p>

        <nav className="listening-sections" aria-label={t.sections}>
          {sections.map((start, index) => (
            <button
              key={start}
              type="button"
              aria-label={titleOf(start)}
              title={titleOf(start)}
              aria-current={index === section || undefined}
              onClick={() => goTo(firstLine(start))}
            >
              <i>
                <i style={{ inlineSize: `${Math.round(progress(index) * 100)}%` }} />
              </i>
            </button>
          ))}
        </nav>

        <div className="listening-controls">
          <button
            type="button"
            className="listening-option"
            aria-label={`${t.speed}: ${speed}`}
            onClick={changeSpeed}
          >
            <bdi dir="ltr">{speed}×</bdi>
          </button>
          <button
            type="button"
            className="round-button quiet"
            aria-label={t.previousLine}
            onClick={() => goTo(line - 1)}
          >
            <BackIcon />
          </button>
          <button
            ref={playButton}
            type="button"
            className="round-button listening-play"
            aria-label={state === 'playing' ? t.pause : t.play}
            onClick={toggle}
          >
            {state === 'playing' ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            className="round-button quiet"
            aria-label={t.nextLine}
            onClick={() => goTo(line + 1)}
          >
            <ForwardIcon />
          </button>
        </div>
      </div>
    </dialog>
  );
};
