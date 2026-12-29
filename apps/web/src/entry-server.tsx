import { LANGS } from '@siyar/content/types';
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { App } from './app.tsx';
import { getCatalogue } from './content.ts';
import { dirOf } from './i18n.ts';
import { homePath, langOf, storyPath } from './routes.ts';
import { hasShareImage } from './share-image.ts';
import { siteUrl } from './site.ts';

/** Every page of the site. */
export const pages = LANGS.flatMap((lang) => [
  homePath(lang),
  ...getCatalogue(lang).stories.map((story) => storyPath(lang, story.slug)),
]);

/** Stories that would be shared with the picture of the site instead of their own. */
export const missingShareImages = LANGS.flatMap((lang) =>
  getCatalogue(lang).stories.flatMap(({ slug }) => (hasShareImage(lang, slug) ? [] : [{ lang, slug }])),
);

export { siteUrl };

/** Renders one page to HTML and waits for its story to load. */
export const render = async (path: string) => {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
    {
      onError: (error) => {
        throw error;
      },
    },
  );
  const lang = langOf(path);
  return { html: await new Response(prelude).text(), lang, dir: dirOf(lang) };
};
