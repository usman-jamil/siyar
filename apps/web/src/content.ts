import type { Catalogue, Lang, Story } from '@siyar/content/types';

// Written by `nx build content`. Never edit these files by hand.
const catalogues = import.meta.glob<Catalogue>('../../../packages/content/dist/catalogue/*.json', {
  eager: true,
  import: 'default',
});
const storyFiles = import.meta.glob<Story>('../../../packages/content/dist/stories/*/*.json', {
  import: 'default',
});

const find = <T>(files: Record<string, T>, end: string) =>
  Object.entries(files).find(([path]) => path.endsWith(end))?.[1];

export const getCatalogue = (lang: Lang): Catalogue => {
  const catalogue = find(catalogues, `/catalogue/${lang}.json`);
  if (!catalogue) throw new Error('No catalogue found. Run "npm run content" first.');
  return catalogue;
};

// `use` needs the same promise on every render, so each story is requested once and remembered.
const requested = new Map<string, Promise<Story>>();

/** The full story, or undefined when there is no story with that slug. */
export const loadStory = (lang: Lang, slug: string): Promise<Story> | undefined => {
  const key = `/stories/${lang}/${slug}.json`;
  const load = find(storyFiles, key);
  if (!load) return undefined;
  let story = requested.get(key);
  if (!story) {
    story = load();
    // A failed download may be tried again.
    story.catch(() => requested.delete(key));
    requested.set(key, story);
  }
  return story;
};
