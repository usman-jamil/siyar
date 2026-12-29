import type { Lang } from '@siyar/content/types';
import { useLocation } from 'react-router';
import { translatePath } from '../routes.ts';
import { shareImage } from '../share-image.ts';
import { siteName, siteUrl } from '../site.ts';

/** React 19 moves these tags into <head> by itself, wherever they are rendered. */
export const PageMeta = ({
  lang,
  title,
  description,
  slug,
}: {
  lang: Lang;
  /** The story on this page. Its cover becomes the picture of a shared link. */
  slug?: string;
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
      <meta property="og:site_name" content={siteName[lang]} />
      <meta property="og:image" content={shareImage(lang, slug)} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={address(lang)} />
      <link rel="alternate" hrefLang="ur" href={address('ur')} />
      <link rel="alternate" hrefLang="en" href={address('en')} />
      <link rel="alternate" hrefLang="x-default" href={address('ur')} />
    </>
  );
};
