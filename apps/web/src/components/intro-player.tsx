import type { StoryCard } from '@siyar/content/types';
import { Scene } from '@siyar/scenes';
import { createContext, use, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { mediaUrl, narrate } from '../audio/narrate.ts';
import { startWind } from '../audio/wind.ts';
import { useLang } from '../i18n.ts';
import { storyPath } from '../routes.ts';
import { PlayIcon } from './icons.tsx';

type Intro = { playing: boolean; play: (story: StoryCard) => void };
const IntroContext = createContext<Intro>({ playing: false, play: () => {} });
export const useIntro = () => use(IntroContext);

/** Holds the one introduction that can play at a time, for the banner, the tiles and the story page. */
export const IntroProvider = ({ children }: { children: ReactNode }) => {
  const [story, setStory] = useState<StoryCard | null>(null);
  return (
    <IntroContext value={{ playing: story !== null, play: setStory }}>
      {children}
      {story && <IntroPlayer key={story.slug} story={story} onClose={() => setStory(null)} />}
    </IntroContext>
  );
};

export const PlayIntroButton = ({ story, compact = false }: { story: StoryCard; compact?: boolean }) => {
  const { t } = useLang();
  const { play } = useIntro();
  return (
    <button
      type="button"
      className={compact ? 'round-button' : 'button'}
      aria-label={compact ? `${t.playIntro}: ${story.name}` : undefined}
      onClick={() => play(story)}
    >
      <PlayIcon />
      {!compact && t.playIntro}
    </button>
  );
};

const IntroPlayer = ({ story, onClose }: { story: StoryCard; onClose: () => void }) => {
  const { lang, t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [line, setLine] = useState(0);
  const src = mediaUrl(story.audio.intro);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  useEffect(() => {
    const stopWind = src ? () => {} : startWind();
    const narrator = narrate({
      lang,
      lines: story.intro,
      src,
      times: story.audio.introTimes,
      rate: 0.82,
      pause: 650,
      onLine: setLine,
      onEnd: () => {
        setLine(story.intro.length);
        stopWind();
      },
    });
    return () => {
      narrator.stop();
      stopWind();
    };
  }, [lang, src, story]);

  return (
    <dialog
      ref={dialog}
      className="intro-player live"
      aria-label={`${t.intro}: ${story.name}`}
      onCancel={onClose}
    >
      <div className="intro-scene">
        <Scene slug={story.slug} />
      </div>
      {!src && <p className="intro-note">{t.noRecording}</p>}
      <p className="intro-line" aria-live="polite">
        {/* A new key restarts the fade for each line. */}
        <span key={line}>{story.intro[line] ?? story.name}</span>
      </p>
      <div className="actions">
        <Link className="button" to={storyPath(lang, story.slug)} onClick={onClose}>
          {t.readStory}
        </Link>
        <button type="button" className="button quiet" onClick={onClose}>
          {t.close}
        </button>
      </div>
    </dialog>
  );
};
