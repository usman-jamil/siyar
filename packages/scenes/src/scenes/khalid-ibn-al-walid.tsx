import cover from '../pictures/khalid-ibn-al-walid/cover.webp';
import small from '../pictures/khalid-ibn-al-walid/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** Nine broken swords and the one that lasted. */
export const KhalidIbnAlWalid = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1206} y={304} r={330} color="#ffc46e" opacity={0.4} className="pulse" />
    <Dust seed={133} color="#ffd9a0" />
  </>
);
