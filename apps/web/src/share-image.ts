import type { Lang } from '@siyar/content/types';
import { siteUrl } from './site.ts';

// Drawn by `nx share-images web`. WhatsApp and others accept no SVG, so these are kept as JPEG files.
const images = import.meta.glob<string>('./share/*/*.jpg', { eager: true, query: '?url', import: 'default' });

export const hasShareImage = (lang: Lang, slug: string) => `./share/${lang}/${slug}.jpg` in images;

/** The full address of the picture shown with a shared link. Other sites do not follow relative ones. */
export const shareImage = (lang: Lang, slug = 'home') => {
  const file = images[`./share/${lang}/${slug}.jpg`] ?? images[`./share/${lang}/home.jpg`] ?? '';
  return new URL(file, `${siteUrl}/`).href;
};
