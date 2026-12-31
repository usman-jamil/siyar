import type { StoryCard } from '@siyar/content/types';
import { Scene } from '@siyar/scenes';
import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { useLang } from '../i18n.ts';
import { storyPath } from '../routes.ts';
import { PlayIntroButton } from './intro-player.tsx';
import { TileLikes } from './likes.tsx';

export const Shelf = ({ title, stories }: { title: string; stories: StoryCard[] }) => (
  <section className="shelf pad">
    <h2>{title}</h2>
    <div
      className="shelf-grid"
      style={{ '--columns': Math.min(6, Math.max(4, stories.length)) } as CSSProperties}
    >
      {stories.map((story) => (
        <StoryTile key={story.slug} story={story} />
      ))}
    </div>
  </section>
);

const StoryTile = ({ story }: { story: StoryCard }) => {
  const { lang, t } = useLang();
  const [live, setLive] = useState(false);
  return (
    <article
      className={live ? 'tile live' : 'tile'}
      onPointerEnter={() => setLive(true)}
      onPointerLeave={() => setLive(false)}
    >
      <div className="tile-picture">
        <Scene slug={story.slug} tile />
        <PlayIntroButton story={story} compact />
      </div>
      <h3>
        <Link to={storyPath(lang, story.slug)}>{story.name}</Link>
      </h3>
      <p>{story.tagline}</p>
      <p className="tile-facts">
        {t.minutes(story.minutes)}
        <TileLikes slug={story.slug} />
      </p>
    </article>
  );
};
