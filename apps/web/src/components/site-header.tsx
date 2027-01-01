import { LANGS, type Category } from '@siyar/content/types';
import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation } from 'react-router';
import { useLang } from '../i18n.ts';
import { homePath, isHomePath, translatePath } from '../routes.ts';
import { siteName } from '../site.ts';
import { shelfOrder, shelvesId } from './shelf.tsx';
import { useScrolled } from './use-media.ts';

const languageNames = { ur: 'اردو', en: 'English' };

type Filter = { category: Category | null; onCategory: (category: Category | null) => void };

export const SiteHeader = ({ category, onCategory }: Filter) => {
  const { lang } = useLang();
  const { pathname } = useLocation();
  const scrolled = useScrolled();
  const home = isHomePath(pathname);
  return (
    <header
      className={['site-header pad', home && 'home', home && scrolled && 'scrolled']
        .filter(Boolean)
        .join(' ')}
    >
      <Link className="brand" to={homePath(lang)} onClick={() => onCategory(null)}>
        {siteName[lang]}
      </Link>
      {home && <CategoryPills category={category} onCategory={onCategory} />}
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

const CategoryPills = ({ category, onCategory }: Filter) => {
  const { t } = useLang();
  const pills = useRef<HTMLDivElement>(null);
  const choose = (next: Category | null) => {
    // The page must have its new height before it can scroll to the right place.
    flushSync(() => onCategory(next));
    const shelves = document.getElementById(shelvesId);
    const header = pills.current?.closest('header');
    if (!shelves || !header) return;
    // The pills wrap, so the height of the header depends on the language and the width.
    const style = getComputedStyle(header);
    const covered =
      style.position === 'fixed' ? header.offsetHeight - parseFloat(style.getPropertyValue('--tucked')) : 0;
    window.scrollTo({ top: shelves.getBoundingClientRect().top + window.scrollY - covered });
  };
  return (
    <div className="pills" ref={pills} role="group" aria-label={t.filter}>
      {[null, ...shelfOrder].map((c) => (
        <button key={c ?? 'all'} type="button" aria-pressed={c === category} onClick={() => choose(c)}>
          {c ? t.categories[c] : t.all}
        </button>
      ))}
    </div>
  );
};
