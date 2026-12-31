import cover from '../pictures/umm-haram-bint-milhan/cover.webp';
import small from '../pictures/umm-haram-bint-milhan/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** Ships with full sails on a green sea at sunrise. */
export const UmmHaramBintMilhan = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1204} y={234} r={320} color="#ffdc96" opacity={0.4} className="pulse" />
    <Dust seed={147} color="#ffd9a0" />
  </>
);
