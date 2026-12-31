import cover from '../pictures/al-khansa/cover.webp';
import small from '../pictures/al-khansa/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** A mountain with a fire upon its peak, from her own verse. */
export const AlKhansa = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1370} y={291} r={200} color="#ff9a4e" opacity={0.5} className="pulse" />
    <Dust seed={63} color="#ffd9a0" />
  </>
);
