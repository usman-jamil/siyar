import { useSyncExternalStore } from 'react';

const KEY = 'siyar:liked';
const listeners = new Set<() => void>();
/** Used only where the browser forbids storage. Then a like is remembered until the page is closed. */
let forgetful: string | undefined;

/** The slugs this visitor liked, with spaces between them. They stay on this device and are never sent anywhere. */
const read = () => {
  if (forgetful !== undefined) return forgetful;
  try {
    return localStorage.getItem(KEY) ?? '';
  } catch {
    return '';
  }
};
const slugsIn = (list: string) => list.split(' ').filter(Boolean);

export const setLiked = (slug: string, liked: boolean) => {
  const others = slugsIn(read()).filter((s) => s !== slug);
  const list = (liked ? [...others, slug] : others).join(' ');
  try {
    localStorage.setItem(KEY, list);
  } catch {
    forgetful = list;
  }
  listeners.forEach((notify) => notify());
};

/** False while prerendering, so the first render in the browser matches the HTML. */
export const useLiked = (slug: string) =>
  useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      // A like in another tab.
      window.addEventListener('storage', notify);
      return () => {
        listeners.delete(notify);
        window.removeEventListener('storage', notify);
      };
    },
    () => slugsIn(read()).includes(slug),
    () => false,
  );
