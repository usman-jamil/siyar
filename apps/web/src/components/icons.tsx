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
export const ScreenIcon = () => <Icon path="M1 3h18v14H1zM3 5v6h14V5zM5 13h10v1.6H5z" />;
export const StopIcon = () => <Icon path="M3 3h14v14H3z" />;
export const PauseIcon = () => <Icon path="M4 2h4v16H4zM12 2h4v16h-4z" />;
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className={filled ? 'heart filled' : 'heart'}>
    <path d="M10 17.2 3.2 10.4a4.3 4.3 0 0 1 6.1-6.1l.7.7.7-.7a4.3 4.3 0 0 1 6.1 6.1z" />
  </svg>
);
