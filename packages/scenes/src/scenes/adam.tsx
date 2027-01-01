import cover from '../pictures/adam/cover.webp';
import small from '../pictures/adam/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** Soil of every colour on an empty plain, at the first light. */
export const Adam = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1177} y={375} r={230} color="#ffb85e" opacity={0.4} className="pulse" />
    <Dust seed={96} color="#ffd9a0" />
  </>
);
