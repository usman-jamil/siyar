import cover from '../pictures/umar-ibn-al-khattab/cover.webp';
import small from '../pictures/umar-ibn-al-khattab/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The open gate of Jerusalem, and the shoes he carried through the water. */
export const UmarIbnAlKhattab = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1100} y={335} r={260} color="#ffc46e" opacity={0.45} className="pulse" />
    <Dust seed={133} color="#ffd9a0" />
  </>
);
