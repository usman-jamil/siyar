import cover from '../pictures/umm-sulaym-bint-milhan/cover.webp';
import small from '../pictures/umm-sulaym-bint-milhan/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** Barley loaves at the door of her house. */
export const UmmSulaymBintMilhan = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1139} y={417} r={220} color="#ffb85e" opacity={0.45} className="pulse" />
    <Dust seed={154} color="#ffd9a0" />
  </>
);
