import cover from '../pictures/al-ghazali/cover.webp';
import small from '../pictures/al-ghazali/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The teacher's place in the college at Baghdad, left empty. */
export const AlGhazali = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1450} y={495} r={250} color="#ffb85e" opacity={0.45} className="pulse" />
    <Dust seed={70} color="#ffd9a0" />
  </>
);
