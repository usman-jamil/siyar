import type { Story } from '@siyar/content/types';
import { chapterScene, loadChapterScenes, Scene } from '@siyar/scenes';
import { Fragment, use, type MouseEvent } from 'react';
import { useParams } from 'react-router';
import { PlayIcon, StopIcon } from '../components/icons.tsx';
import { PlayIntroButton } from '../components/intro-player.tsx';
import { LikeButton } from '../components/likes.tsx';
import { PageMeta } from '../components/page-meta.tsx';
import { RichText } from '../components/rich-text.tsx';
import { StoryPicture } from '../components/story-picture.tsx';
import { StoryPlayer } from '../components/story-player.tsx';
import { useStoryReader } from '../components/use-story-reader.ts';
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
  const sections = story.blocks.flatMap((block, i) => (block.t === 'p' ? [] : [i]));
  const Heading = { h2: 'h2', h3: 'h3', p: 'p' } as const;

  /** While the story is read aloud, a click on a sentence moves the voice there. The player does the same for the keyboard. */
  const onTextClick = ({ target }: MouseEvent) => {
    if (!reader.reading || !(target instanceof Element) || target.closest('a')) return;
    // Somebody who marks text to copy it does not want to jump.
    if (!getSelection()?.isCollapsed) return;
    const line = target.closest('[data-line]')?.getAttribute('data-line');
    if (line) reader.playFrom(Number(line));
  };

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
              {reader.reading ? t.stop : reader.started ? t.goOnListening : t.listen}
            </button>
            <LikeButton slug={story.slug} />
          </div>
        </div>
      </div>

      <div className="story-columns pad">
        <article
          className={reader.reading ? 'story-text listening' : 'story-text'}
          lang={story.bodyLang}
          dir={dirOf(story.bodyLang)}
          onClick={onTextClick}
        >
          {story.bodyLang !== lang && (
            <p className="story-notice" lang={lang} dir={dirOf(lang)}>
              {t.untranslated}
            </p>
          )}
          {story.blocks.map((block, i) => {
            const Tag = Heading[block.t];
            const section = sections.findLastIndex((start) => start <= i);
            const paragraph = i - (sections[section] ?? 0);
            const scene = chapterScene(story.slug, section + 1, paragraph);
            const first = reader.firstLine(i);
            return (
              <Fragment key={i}>
                {scene !== undefined && (
                  <StoryPicture slug={story.slug} name={scene} opens={paragraph === 0} />
                )}
                <Tag>
                  {story.sentences[i]?.map((sentence, n) => (
                    <Fragment key={n}>
                      {n > 0 && ' '}
                      <span
                        data-line={first + n}
                        className={first + n === reader.line ? 'sentence reading' : 'sentence'}
                      >
                        <RichText nodes={sentence.c} />
                      </span>
                    </Fragment>
                  ))}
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
      {reader.reading && <StoryPlayer story={story} sections={sections} reader={reader} />}
    </main>
  );
};
