import type { Category } from '@siyar/content/types';
import { Banner } from '../components/banner.tsx';
import { CategoryPills } from '../components/category-pills.tsx';
import { PageMeta } from '../components/page-meta.tsx';
import { Shelf, shelfOrder, shelvesId } from '../components/shelf.tsx';
import { getCatalogue } from '../content.ts';
import { useLang } from '../i18n.ts';
import { siteName } from '../site.ts';

/** With a category, only its shelf is shown under the banner. */
export const HomePage = ({
  category,
  onCategory,
}: {
  category: Category | null;
  onCategory: (category: Category | null) => void;
}) => {
  const { lang, t } = useLang();
  const { stories, banner } = getCatalogue(lang);
  return (
    <main>
      <PageMeta lang={lang} description={t.description} />
      <h1 className="visually-hidden">{siteName[lang]}</h1>
      <Banner key={lang} stories={banner.flatMap((slug) => stories.find((s) => s.slug === slug) ?? [])} />
      <CategoryPills category={category} onCategory={onCategory} />
      <div id={shelvesId} className={category ? 'shelves filtered' : 'shelves'}>
        {shelfOrder
          .filter((c) => !category || c === category)
          .map((c) => (
            <Shelf key={c} title={t.categories[c]} stories={stories.filter((s) => s.category === c)} />
          ))}
      </div>
    </main>
  );
};
