import { LANGS, type Lang } from '@siyar/content/types';
import { HomeScene, Scene } from '@siyar/scenes';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getCatalogue } from '../src/content.ts';
import { dirOf, strings } from '../src/i18n.ts';
import { siteName } from '../src/site.ts';

const Card = ({
  lang,
  icon,
  scene,
  title,
  text,
  home = false,
}: {
  lang: Lang;
  icon: string;
  scene: ReactNode;
  title: string;
  text: string;
  home?: boolean;
}) => (
  <div className={home ? 'card home' : 'card'} lang={lang} dir={dirOf(lang)}>
    {scene}
    <div className="shade" />
    <div className="words">
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
    <div className="brand">
      <img src={icon} alt="" />
      {!home && <span>{siteName[lang]}</span>}
    </div>
  </div>
);

/** The body of every picture, by its file name. */
export const cards = (icon: string) =>
  LANGS.flatMap((lang) => [
    {
      name: `${lang}/home`,
      html: renderToStaticMarkup(
        <Card
          home
          lang={lang}
          icon={icon}
          scene={<HomeScene />}
          title={siteName[lang]}
          text={strings[lang].description}
        />,
      ),
    },
    ...getCatalogue(lang).stories.map((story) => ({
      name: `${lang}/${story.slug}`,
      html: renderToStaticMarkup(
        <Card
          lang={lang}
          icon={icon}
          scene={<Scene slug={story.slug} />}
          title={story.name}
          text={story.tagline}
        />,
      ),
    })),
  ]);
