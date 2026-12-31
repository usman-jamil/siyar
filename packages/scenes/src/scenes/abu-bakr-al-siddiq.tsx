import cover from '../pictures/abu-bakr-al-siddiq/cover.webp';
import small from '../pictures/abu-bakr-al-siddiq/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The night valley, seen from inside the cave of Thawr. */
export const AbuBakrAlSiddiq = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1204} y={557} r={170} color="#ffc46e" opacity={0.35} className="pulse" />
    <Dust seed={126} color="#ffd9a0" />
  </>
);
