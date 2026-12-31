import cover from '../pictures/ali-ibn-abi-talib/cover.webp';
import small from '../pictures/ali-ibn-abi-talib/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The banner before the fortress of Khaybar. */
export const AliIbnAbiTalib = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={970} y={566} r={340} color="#ff9a4e" opacity={0.3} className="pulse" />
    <Dust seed={119} color="#ffd9a0" />
  </>
);
