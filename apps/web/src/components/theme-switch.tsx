import { useLang } from '../i18n.ts';
import { chooseTheme, useTheme } from '../theme.ts';
import { MoonIcon, SunIcon } from './icons.tsx';

/** Shows the look that a press brings. */
export const ThemeSwitch = () => {
  const { t } = useLang();
  const next = useTheme() === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="theme-switch"
      aria-label={t.themes[next]}
      title={t.themes[next]}
      onClick={() => chooseTheme(next)}
    >
      <SunIcon />
      <MoonIcon />
    </button>
  );
};
