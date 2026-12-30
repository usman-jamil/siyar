import type { Story } from '@siyar/content/types';
import { ChapterScene, loadChapterScenes, Scene, sectionScene } from '@siyar/scenes';
import { Fragment, use, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { mediaUrl, narrate, type Narrator } from '../audio/narrate.ts';
import { PauseIcon, PlayIcon, ScreenIcon, StopIcon } from '../components/icons.tsx';
import { PlayIntroButton, useIntro } from '../components/intro-player.tsx';
import { LikeButton } from '../components/likes.tsx';
import { ListeningMode, savedPlace } from '../components/listening-mode.tsx';
import { PageMeta } from '../components/page-meta.tsx';
import { RichText, toPlainText } from '../components/rich-text.tsx';
import { loadStory } from '../content.ts';
import { dirOf, useLang } from '../i18n.ts';
import { NotFoundPage } from './not-found-page.tsx';

export const StoryPage = () => {
  const { lang } = useLang();
  const { slug = '' } = useParams();
  const loading = loadStory(lang, slug);
  if (loading) void loadChapterScenes(slug);
  return loading ? <LoadedStory key={`${lang}/${slug}`} loading={loading} /> : <NotFoundPage />;
};

const LoadedStory = ({ loading }: { loading: Promise<Story> }) => {
  const { lang, t } = useLang();
  const story = use(loading);
  const reader = useStoryReader(story);
  const [listeningFrom, setListeningFrom] = useState<number | null>(null);
  const sections = story.blocks.flatMap((block, i) => (block.t === 'p' ? [] : [i]));
  const Heading = { h2: 'h2', h3: 'h3', p: 'p' } as const;

  return (
    <main>
      <PageMeta lang={lang} title={story.name} description={story.tagline} slug={story.slug} />
      <div className="cover story-cover live">
        <Scene slug={story.slug} />
        <div className="cover-text pad">
          <h1>{story.name}</h1>
          <p>{story.tagline}</p>
          <div className="actions">
            <PlayIntroButton story={story} />
            <button type="button" className="button quiet" onClick={reader.toggle}>
              {reader.reading ? <StopIcon /> : <PlayIcon />}
              {reader.reading ? t.stop : t.listen}
            </button>
            <button
              type="button"
              className="button quiet"
              onClick={() => {
                // Whoever is already listening goes on from the same paragraph.
                setListeningFrom(reader.reading ? Math.max(0, reader.line) : savedPlace(story));
                reader.stop();
              }}
            >
              <ScreenIcon />
              {t.listeningMode}
            </button>
            <LikeButton slug={story.slug} />
          </div>
        </div>
      </div>

      {reader.reading && (
        <button
          type="button"
          className="round-button floating-pause"
          aria-label={reader.paused ? t.play : t.pause}
          onClick={reader.togglePause}
        >
          {reader.paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      )}

      <div className="story-columns pad">
        <article className="story-text" lang={story.bodyLang} dir={dirOf(story.bodyLang)}>
          {story.bodyLang !== lang && (
            <p className="story-notice" lang={lang} dir={dirOf(lang)}>
              {t.untranslated}
            </p>
          )}
          {story.blocks.map((block, i) => {
            const Tag = Heading[block.t];
            const scene = block.t === 'p' ? undefined : sectionScene(story.slug, sections.indexOf(i) + 1);
            return (
              <Fragment key={i}>
                {scene !== undefined && (
                  <div className="section-scene">
                    <ChapterScene slug={story.slug} name={scene} />
                  </div>
                )}
                <Tag
                  ref={i === reader.line ? reader.follow : undefined}
                  className={i === reader.line ? 'reading' : undefined}
                >
                  <RichText nodes={block.c} />
                </Tag>
              </Fragment>
            );
          })}
        </article>

        <aside className="story-side">
          <dl>
            {story.facts.map(({ key, value }) => (
              <div key={key}>
                <dt>{t.facts[key]}</dt>
                <dd lang={story.factsLang} dir={dirOf(story.factsLang)}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          {story.timeline.length > 0 && (
            <section className="story-timeline">
              <h2>{t.timeline}</h2>
              <ol lang={story.factsLang} dir={dirOf(story.factsLang)}>
                {story.timeline.map(({ year, event }, i) => (
                  <li key={i}>
                    <b>{year}</b>
                    {event}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </aside>
      </div>

      <section className="references pad" id="references">
        <div>
          <h2>{t.references}</h2>
          <p>{t.referencesNote}</p>
          {/* The entries are mostly English titles and addresses, whatever language the page is in. */}
          <ol lang="en" dir="ltr">
            {story.references.map((nodes, i) => (
              <li key={i} id={`ref-${i + 1}`}>
                <RichText nodes={nodes} />
              </li>
            ))}
          </ol>
        </div>
      </section>
      {listeningFrom !== null && (
        <ListeningMode
          story={story}
          sections={sections}
          from={listeningFrom}
          onClose={() => setListeningFrom(null)}
        />
      )}
    </main>
  );
};

/** Reads the story aloud and says which paragraph is being read. */
const useStoryReader = (story: Story) => {
  const [line, setLine] = useState(-1);
  /** Stays true while paused. */
  const [reading, setReading] = useState(false);
  const [paused, setPaused] = useState(false);
  const narrator = useRef<Narrator | null>(null);
  const intro = useIntro();

  const end = () => {
    narrator.current?.stop();
    narrator.current = null;
    setReading(false);
    setPaused(false);
    setLine(-1);
  };

  const start = () => {
    setReading(true);
    narrator.current = narrate({
      lang: story.bodyLang,
      lines: story.blocks.map((block) => toPlainText(block.c)),
      src: mediaUrl(story.audio.story),
      times: story.audio.storyTimes,
      rate: 0.92,
      pause: 350,
      onLine: setLine,
      onEnd: end,
    });
  };

  const togglePause = () => {
    if (paused) narrator.current?.resume();
    else narrator.current?.pause();
    setPaused(!paused);
  };

  // Two voices at once would be unreadable, so the introduction takes over from the story.
  const [introWasPlaying, setIntroWasPlaying] = useState(intro.playing);
  if (introWasPlaying !== intro.playing) {
    setIntroWasPlaying(intro.playing);
    if (intro.playing) {
      setReading(false);
      setPaused(false);
      setLine(-1);
    }
  }
  useEffect(() => {
    if (intro.playing) narrator.current?.stop();
  }, [intro.playing]);

  useEffect(() => () => narrator.current?.stop(), []);

  return {
    line,
    reading,
    paused,
    stop: end,
    toggle: () => (reading ? end() : start()),
    togglePause,
    // Runs again on every render. A pause leaves the page where it is, and going on returns to the paragraph.
    follow: (element: HTMLElement | null) => {
      if (!paused) element?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    },
  };
};
