import { Banner } from '../components/banner.tsx';
import { PageMeta } from '../components/page-meta.tsx';
import { Shelf } from '../components/shelf.tsx';
import { getCatalogue } from '../content.ts';
import { useLang } from '../i18n.ts';
import { siteName } from '../site.ts';

export const HomePage = () => {
  const { lang, t } = useLang();
  const { stories, latest } = getCatalogue(lang);
  return (
    <main>
      <PageMeta lang={lang} description={t.description} />
      <h1 className="visually-hidden">{siteName[lang]}</h1>
      <Banner key={lang} stories={latest.flatMap((slug) => stories.find((s) => s.slug === slug) ?? [])} />
      <Shelf title={t.prophets} stories={stories.filter((s) => s.category === 'prophet')} />
      <Shelf title={t.men} stories={stories.filter((s) => s.category === 'sahabi')} />
      <Shelf title={t.women} stories={stories.filter((s) => s.category === 'sahabia')} />
      <Shelf title={t.scholars} stories={stories.filter((s) => s.category === 'scholar')} />
      <Shelf title={t.foundations} stories={stories.filter((s) => s.category === 'foundation')} />
    </main>
  );
};
