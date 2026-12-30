import { useLang } from '../i18n.ts';
import { useLike, useLikeCount } from '../likes/use-likes.ts';
import { HeartIcon } from './icons.tsx';

/** A count of 0 is never shown, not even to screen readers. */
const Count = ({ count }: { count: number }) => {
  const { t } = useLang();
  return (
    count > 0 && (
      <span className="like-count">
        <span aria-hidden="true">{count}</span>
        <span className="visually-hidden">{t.likes(count)}</span>
      </span>
    )
  );
};

export const LikeButton = ({ slug }: { slug: string }) => {
  const { t } = useLang();
  const { liked, count, ready, unavailable, toggle } = useLike(slug);
  // A button that cannot count is worse than none.
  if (unavailable) return null;
  return (
    <button
      type="button"
      className="button quiet like-button"
      aria-pressed={liked}
      disabled={!ready}
      onClick={toggle}
    >
      <HeartIcon filled={liked} />
      {t.like}
      <Count count={count} />
    </button>
  );
};

export const TileLikes = ({ slug }: { slug: string }) => {
  const count = useLikeCount(slug);
  return (
    count > 0 && (
      <span className="tile-likes">
        <HeartIcon filled />
        <Count count={count} />
      </span>
    )
  );
};
