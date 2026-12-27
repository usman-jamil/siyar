import { LANGS } from '@siyar/content/types';
import { Link, useLocation } from 'react-router';
import { useLang } from '../i18n.ts';
import { homePath, translatePath } from '../routes.ts';
import { siteName } from '../site.ts';

const languageNames = { ur: 'اردو', en: 'English' };

export const SiteHeader = () => {
  const { lang } = useLang();
  const { pathname } = useLocation();
  return (
    <header className="site-header pad">
      <Link className="brand" to={homePath(lang)}>
        {siteName[lang]}
      </Link>
      <nav className="languages" aria-label={LANGS.map((l) => languageNames[l]).join(' / ')}>
        {LANGS.map((l) => (
          <Link
            key={l}
            lang={l}
            hrefLang={l}
            to={translatePath(pathname, l)}
            aria-current={l === lang ? 'true' : undefined}
          >
            {languageNames[l]}
          </Link>
        ))}
      </nav>
    </header>
  );
};
