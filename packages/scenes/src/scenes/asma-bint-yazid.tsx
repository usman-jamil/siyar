import cover from '../pictures/asma-bint-yazid/cover.webp';
import small from '../pictures/asma-bint-yazid/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The first mosque, empty, with light falling between the palm trunks. */
export const AsmaBintYazid = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1176} y={380} r={320} color="#ffe2a8" opacity={0.35} className="pulse" />
    <Dust seed={105} color="#ffd9a0" />
  </>
);
