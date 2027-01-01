import { useSyncExternalStore } from 'react';

/** False while prerendering, so the first render in the browser matches the HTML. */
export const useReducedMotion = () =>
  useSyncExternalStore(
    (notify) => {
      const query = matchMedia('(prefers-reduced-motion: reduce)');
      query.addEventListener('change', notify);
      return () => query.removeEventListener('change', notify);
    },
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );

export const usePageHidden = () =>
  useSyncExternalStore(
    (notify) => {
      document.addEventListener('visibilitychange', notify);
      return () => document.removeEventListener('visibilitychange', notify);
    },
    () => document.hidden,
    () => false,
  );
