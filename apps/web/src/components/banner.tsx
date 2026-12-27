import type { StoryCard } from '@siyar/content/types';
import { Scene } from '@siyar/scenes';
import { useEffect, useEffectEvent, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { useLang } from '../i18n.ts';
import { storyPath } from '../routes.ts';
import { PauseIcon, PlayIcon } from './icons.tsx';
import { PlayIntroButton, useIntro } from './intro-player.tsx';
import { usePageHidden, useReducedMotion } from './use-media.ts';

/** Keep in step with the `banner-fill` animation in banner.css. */
const SLIDE_MS = 5000;

/** The newest stories, five seconds each. It is a normal sideways scroller, so swiping works without extra code. */
export const Banner = ({ stories }: { stories: StoryCard[] }) => {
  const { lang, t } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [choice, setChoice] = useState<'play' | 'pause' | null>(null);
  const intro = useIntro();
  const hidden = usePageHidden();
  const reducedMotion = useReducedMotion();

  const wantsToPlay = choice ? choice === 'play' : !reducedMotion;
  const running = wantsToPlay && !hidden && !intro.playing;

  const goTo = (index: number) => {
    const next = (index + stories.length) % stories.length;
    const slide = track.current?.children[next];
    if (slide instanceof HTMLElement)
      track.current?.scrollTo({ left: slide.offsetLeft, behavior: reducedMotion ? 'instant' : 'smooth' });
    setCurrent(next);
  };

  const advance = useEffectEvent(() => goTo(current + 1));
  useEffect(() => {
    if (!running) return;
    // Starting again on every change of slide gives a swiped slide its full five seconds.
    const timer = setTimeout(advance, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [running, current]);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let settled: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(settled);
      settled = setTimeout(() => {
        const slides = [...element.children] as HTMLElement[];
        const index = slides.findIndex(
          (s) => Math.abs(s.offsetLeft - element.scrollLeft) < s.offsetWidth / 2,
        );
        if (index >= 0) setCurrent(index);
      }, 140);
    };
    element.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(settled);
      element.removeEventListener('scroll', onScroll);
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.target !== event.currentTarget) return;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    goTo(current + (t.dir === 'rtl' ? -step : step));
  };

  return (
    <section className="banner" aria-roledescription="carousel" aria-label={t.latest}>
      <div className="banner-track" ref={track} tabIndex={0} onKeyDown={onKeyDown}>
        {stories.map((story, i) => (
          <article
            key={story.slug}
            className={i === current ? 'cover banner-slide live' : 'cover banner-slide'}
          >
            <Scene slug={story.slug} />
            <div className="cover-text pad">
              <h2>{story.name}</h2>
              <p>{story.tagline}</p>
              <div className="actions">
                <PlayIntroButton story={story} />
                <Link className="button quiet" to={storyPath(lang, story.slug)}>
                  {t.readStory}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className={running ? 'banner-controls pad running' : 'banner-controls pad'}>
        {stories.map((story, i) => (
          <button
            key={story.slug}
            type="button"
            className="banner-dot"
            aria-label={story.name}
            aria-current={i === current ? 'true' : undefined}
            onClick={() => goTo(i)}
          >
            <i />
          </button>
        ))}
        <button
          type="button"
          className="banner-pause"
          aria-label={wantsToPlay ? t.pauseBanner : t.playBanner}
          onClick={() => setChoice(wantsToPlay ? 'pause' : 'play')}
        >
          {wantsToPlay ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>
    </section>
  );
};
