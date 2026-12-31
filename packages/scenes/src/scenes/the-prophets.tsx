import cover from '../pictures/the-prophets/cover.webp';
import small from '../pictures/the-prophets/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** One road, and the same light at every point along it. */
export const TheProphets = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1422} y={740} r={210} color="#ffb85e" opacity={0.4} className="pulse" />
    <Dust seed={84} color="#ffd9a0" />
  </>
);
