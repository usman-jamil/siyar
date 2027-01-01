const Icon = ({ path }: { path: string }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d={path} />
  </svg>
);
export const PlayIcon = () => <Icon path="M4 2l14 8-14 8z" />;
export const BackIcon = () => <Icon path="M3 3h3v14H3zM17 3v14L7 10z" />;
export const ForwardIcon = () => <Icon path="M14 3h3v14h-3zM3 3v14l10-7z" />;
export const CloseIcon = () => (
  <Icon path="M4.2 2.8 10 8.6l5.8-5.8 1.4 1.4L11.4 10l5.8 5.8-1.4 1.4L10 11.4l-5.8 5.8-1.4-1.4L8.6 10 2.8 4.2z" />
);
export const ListIcon = () => <Icon path="M2 4h16v2H2zM2 9h16v2H2zM2 14h10v2H2z" />;
export const StopIcon = () => <Icon path="M3 3h14v14H3z" />;
export const PauseIcon = () => <Icon path="M4 2h4v16H4zM12 2h4v16h-4z" />;
export const SunIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="sun">
    <circle cx="10" cy="10" r="3.6" />
    <path d="M10 1.5v2.4M10 16.1v2.4M1.5 10h2.4M16.1 10h2.4M4 4l1.7 1.7M14.3 14.3 16 16M4 16l1.7-1.7M14.3 5.7 16 4" />
  </svg>
);
export const MoonIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="moon">
    <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7z" />
  </svg>
);
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className={filled ? 'heart filled' : 'heart'}>
    <path d="M10 17.2 3.2 10.4a4.3 4.3 0 0 1 6.1-6.1l.7.7.7-.7a4.3 4.3 0 0 1 6.1 6.1z" />
  </svg>
);
