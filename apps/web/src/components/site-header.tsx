import { LANGS } from '@siyar/content/types';
import { Link, useLocation } from 'react-router';
import { useLang } from '../i18n.ts';
import { homePath, translatePath } from '../routes.ts';
import { siteName } from '../site.ts';
import { ThemeSwitch } from './theme-switch.tsx';

const languageNames = { ur: 'اردو', en: 'English' };

export const SiteHeader = ({ onHome }: { onHome: () => void }) => {
  const { lang } = useLang();
  const { pathname } = useLocation();
  return (
    <header className="site-header pad">
      <Link className="brand" to={homePath(lang)} onClick={onHome}>
        {siteName[lang]}
      </Link>
      <div className="header-tools">
        <ThemeSwitch />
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
      </div>
    </header>
  );
};
