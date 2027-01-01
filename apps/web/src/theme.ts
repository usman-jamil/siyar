import { useSyncExternalStore } from 'react';

/** The script in index.html sets the look before the page is drawn, so nothing flashes. Keep the two in step. */
export type Theme = 'light' | 'dark';
const KEY = 'siyar:theme';

const systemQuery = () => matchMedia('(prefers-color-scheme: light)');
const systemTheme = (): Theme => (systemQuery().matches ? 'light' : 'dark');

/** What the visitor chose on this device. Null means: as the system. */
const chosenTheme = (): Theme | null => {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    // Some browsers forbid storage in private windows.
    return null;
  }
};

const shownTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

const listeners = new Set<() => void>();
const show = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  for (const listener of listeners) listener();
};

/** Choosing the look that the system has anyway means following the system again. */
export const chooseTheme = (theme: Theme) => {
  try {
    if (theme === systemTheme()) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // Then the choice lasts until the page is closed.
  }
  show(theme);
};

const subscribe = (notify: () => void) => {
  const system = systemQuery();
  const update = () => show(chosenTheme() ?? systemTheme());
  listeners.add(notify);
  system.addEventListener('change', update);
  // The same site in another tab.
  window.addEventListener('storage', update);
  return () => {
    listeners.delete(notify);
    system.removeEventListener('change', update);
    window.removeEventListener('storage', update);
  };
};

/** Dark while prerendering. Pictures of the switch follow the page itself, so they are right from the start. */
export const useTheme = () => useSyncExternalStore(subscribe, shownTheme, () => 'dark' as const);
