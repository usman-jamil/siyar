import type { Lang } from '@siyar/content/types';
import { useLocation } from 'react-router';
import { translatePath } from '../routes.ts';
import { siteName, siteUrl } from '../site.ts';

/** React 19 moves these tags into <head> by itself, wherever they are rendered. */
export const PageMeta = ({
  lang,
  title,
  description,
}: {
  lang: Lang;
  title?: string;
  description: string;
}) => {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | ${siteName[lang]}` : siteName[lang];
  const address = (to: Lang) => siteUrl + translatePath(pathname, to);
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content={title ? 'article' : 'website'} />
      <meta property="og:title" content={title ?? siteName[lang]} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={address(lang)} />
      <meta property="og:locale" content={lang === 'ur' ? 'ur_PK' : 'en_GB'} />
      <link rel="canonical" href={address(lang)} />
      <link rel="alternate" hrefLang="ur" href={address('ur')} />
      <link rel="alternate" hrefLang="en" href={address('en')} />
      <link rel="alternate" hrefLang="x-default" href={address('ur')} />
    </>
  );
};
