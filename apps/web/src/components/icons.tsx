const Icon = ({ path }: { path: string }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d={path} />
  </svg>
);
export const PlayIcon = () => <Icon path="M4 2l14 8-14 8z" />;
export const PauseIcon = () => <Icon path="M4 2h4v16H4zM12 2h4v16h-4z" />;
