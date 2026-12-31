import cover from '../pictures/rufaydah-al-aslamiyyah/cover.webp';
import small from '../pictures/rufaydah-al-aslamiyyah/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The healer's tent beside the mosque, with its lamp lit. */
export const RufaydahAlAslamiyyah = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1160} y={520} r={280} color="#ffb85e" opacity={0.4} className="pulse" />
    <Dust seed={154} color="#ffd9a0" />
  </>
);
