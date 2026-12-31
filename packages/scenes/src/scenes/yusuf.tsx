import cover from '../pictures/yusuf/cover.webp';
import small from '../pictures/yusuf/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The well at the end of the night, with the sun, the moon and the stars of the dream above it. */
export const Yusuf = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1296} y={403} r={230} color="#ffb85e" opacity={0.4} className="pulse" />
    <Dust seed={95} color="#ffd9a0" />
  </>
);
