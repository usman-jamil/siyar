import { useLocation } from 'react-router';
import { getCatalogue } from '../content.ts';
import { useLang } from '../i18n.ts';
import { storyPath } from '../routes.ts';
import { issueUrl, repositoryUrl } from '../site.ts';

export const SiteFooter = () => {
  const { lang, t } = useLang();
  const { pathname } = useLocation();
  // Only a story is worth naming in a report. The address may come without its last slash.
  const page = getCatalogue(lang)
    .stories.map((story) => storyPath(lang, story.slug))
    .find((path) => path === pathname.replace(/\/?$/, '/'));

  return (
    <footer className="site-footer pad">
      <p>{t.noPeople}</p>
      <p>{t.contribute}</p>
      <nav>
        <a href={issueUrl(page)}>{t.reportProblem}</a>
        <a href={repositoryUrl}>{t.viewSource}</a>
      </nav>
    </footer>
  );
};
