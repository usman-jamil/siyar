import { QueryClientProvider } from '@tanstack/react-query';
import type { Category } from '@siyar/content/types';
import { Component, Suspense, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router';
import { IntroProvider } from './components/intro-player.tsx';
import { SiteFooter } from './components/site-footer.tsx';
import { SiteHeader } from './components/site-header.tsx';
import { dirOf, LangContext, strings } from './i18n.ts';
import { queryClient } from './likes/use-likes.ts';
import { HomePage } from './pages/home-page.tsx';
import { NotFoundPage } from './pages/not-found-page.tsx';
import { StoryPage } from './pages/story-page.tsx';
import { langOf } from './routes.ts';

export const App = () => {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const t = strings[lang];
  // Kept here, so that it is still chosen after reading a story or changing the language.
  const [category, setCategory] = useState<Category | null>(null);
  useDocumentLanguage(lang);
  useScrollToTop();

  return (
    <LangContext value={lang}>
      <QueryClientProvider client={queryClient}>
        <IntroProvider key={lang}>
          <SiteHeader onHome={() => setCategory(null)} />
          <PageErrorBoundary key={pathname} message={t.failed}>
            <Suspense fallback={<p className="message pad">{t.loading}</p>}>
              <Routes>
                <Route path="/" element={<HomePage category={category} onCategory={setCategory} />} />
                <Route path="/stories/:slug" element={<StoryPage />} />
                <Route path="/en" element={<HomePage category={category} onCategory={setCategory} />} />
                <Route path="/en/stories/:slug" element={<StoryPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </PageErrorBoundary>
          <SiteFooter />
        </IntroProvider>
      </QueryClientProvider>
    </LangContext>
  );
};

/** The prerendered HTML already has the right language. This keeps it right while moving between pages. */
const useDocumentLanguage = (lang: 'ur' | 'en') =>
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirOf(lang);
  }, [lang]);

/** A followed link starts at the top. Back and Forward are left to the browser. */
const useScrollToTop = () => {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, type]);
};

class PageErrorBoundary extends Component<{ message: string; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  override render = () =>
    this.state.failed ? <p className="message pad">{this.props.message}</p> : this.props.children;
}
