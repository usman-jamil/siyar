import { Link } from 'react-router';
import { useLang } from '../i18n.ts';
import { homePath } from '../routes.ts';

export const NotFoundPage = () => {
  const { lang, t } = useLang();
  return (
    <main className="message pad">
      <title>{t.notFound}</title>
      <meta name="robots" content="noindex" />
      <h1>{t.notFound}</h1>
      <Link className="button" to={homePath(lang)}>
        {t.goHome}
      </Link>
    </main>
  );
};
