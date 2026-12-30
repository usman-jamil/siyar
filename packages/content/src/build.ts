import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { loadSite, type Site } from './load.ts';
import { toNarration } from './narration.ts';
import { LANGS } from './types.ts';

const root = resolve(import.meta.dirname, '../../..');
export const paths = {
  root,
  contents: join(root, 'contents'),
  /** Read by the app. Never edit by hand. */
  dist: join(root, 'packages/content/dist'),
  /** Served as static files. */
  public: join(root, 'packages/content/dist/public'),
  narration: join(root, 'dist/narration'),
};

export class ContentError extends Error {
  constructor(problems: string[]) {
    super(`${problems.length} problem(s) in contents/\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  }
}

/** Loads contents/ and throws if anything is wrong, so a broken story never reaches the site. */
export const loadValidSite = (contentsDir = paths.contents): Site => {
  const site = loadSite(contentsDir);
  if (site.errors.length) throw new ContentError(site.errors);
  return site;
};

const write = (path: string, text: string) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
};

export const buildContent = (): Site => {
  const site = loadValidSite();
  rmSync(paths.dist, { recursive: true, force: true });
  mkdirSync(paths.public, { recursive: true });
  for (const lang of LANGS) {
    write(join(paths.dist, 'catalogue', `${lang}.json`), JSON.stringify(site.catalogues[lang]));
    for (const story of site.stories[lang])
      write(join(paths.dist, 'stories', lang, `${story.slug}.json`), JSON.stringify(story));
  }
  // The like counter accepts these and nothing else.
  write(join(paths.dist, 'slugs.json'), JSON.stringify(site.stories.en.map((story) => story.slug)));
  for (const { from, to } of site.audio) {
    mkdirSync(dirname(join(paths.public, to)), { recursive: true });
    cpSync(from, join(paths.public, to));
  }
  return site;
};

export const buildNarration = (): Site => {
  const site = loadValidSite();
  rmSync(paths.narration, { recursive: true, force: true });
  for (const lang of LANGS)
    for (const story of site.stories[lang]) {
      const { intro, body } = toNarration(story);
      write(join(paths.narration, lang, `${story.slug}.intro.txt`), intro);
      // An untranslated story would only repeat the English file.
      if (story.bodyLang === lang) write(join(paths.narration, lang, `${story.slug}.story.txt`), body);
    }
  return site;
};
