import type { Lang } from '@siyar/content/types';

/**
 * The name and address of the site, kept in one place.
 * "Siyar" is a working name. The address is only used for canonical links, the sitemap and social previews.
 */
export const siteName: Record<Lang, string> = { ur: 'سِیَر', en: 'Siyar' };
export const siteUrl = (import.meta.env.VITE_SITE_URL ?? 'https://siyar.logfn.io').replace(/\/$/, '');

/** The like counter in apps/api. `nx dev api` runs it on this computer. */
export const apiUrl = (
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? 'http://localhost:8787' : 'https://siyar-api.logfn.io')
).replace(/\/$/, '');

export const repositoryUrl = 'https://github.com/usman-jamil/siyar';

/** The form in .github/ISSUE_TEMPLATE/story-issue.yml. `page` is the id of its first field. */
export const issueUrl = (page?: string) =>
  `${repositoryUrl}/issues/new?template=story-issue.yml${page ? `&page=${encodeURIComponent(siteUrl + page)}` : ''}`;
