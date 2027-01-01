import type { Lang } from '@siyar/content/types';

/** Urdu is the default language, so its pages have no prefix. */
export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const storyPath = (lang: Lang, slug: string) => `${homePath(lang)}stories/${slug}/`;

export const isHomePath = (pathname: string) => /^\/(en\/?)?$/.test(pathname);

export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'ur');

/** The same page in the other language. */
export const translatePath = (pathname: string, to: Lang) => {
  const rest = pathname.replace(/^\/en(?=\/|$)/, '').replace(/^\//, '');
  return homePath(to) + rest;
};
