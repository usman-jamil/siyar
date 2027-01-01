import type { Category } from '@siyar/content/types';
import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { useLang } from '../i18n.ts';
import { shelfOrder, shelvesId } from './shelf.tsx';

/** Stands under the banner and stays at the top of the screen while the shelves scroll by. */
export const CategoryPills = ({
  category,
  onCategory,
}: {
  category: Category | null;
  onCategory: (category: Category | null) => void;
}) => {
  const { t } = useLang();
  const pills = useRef<HTMLDivElement>(null);
  const choose = (next: Category | null) => {
    // The page must have its new height before it can scroll to the right place.
    flushSync(() => onCategory(next));
    const shelves = document.getElementById(shelvesId);
    if (!shelves || !pills.current) return;
    // The pills wrap, so their height depends on the language and the width.
    const covered = pills.current.offsetHeight;
    window.scrollTo({ top: shelves.getBoundingClientRect().top + window.scrollY - covered });
  };
  return (
    <div className="pills pad" ref={pills} role="group" aria-label={t.filter}>
      {[null, ...shelfOrder].map((c) => (
        <button key={c ?? 'all'} type="button" aria-pressed={c === category} onClick={() => choose(c)}>
          {c ? t.categories[c] : t.all}
        </button>
      ))}
    </div>
  );
};
