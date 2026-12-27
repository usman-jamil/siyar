import type { Lang } from '@siyar/content/types';

/**
 * The name and address of the site, kept in one place.
 * "Siyar" is a working name. The address is only used for canonical links, the sitemap and social previews.
 */
export const siteName: Record<Lang, string> = { ur: 'سِیَر', en: 'Siyar' };
export const siteUrl = (import.meta.env.VITE_SITE_URL ?? 'https://siyar.logfn.io').replace(/\/$/, '');
