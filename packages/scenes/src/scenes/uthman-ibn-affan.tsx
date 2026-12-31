import cover from '../pictures/uthman-ibn-affan/cover.webp';
import small from '../pictures/uthman-ibn-affan/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The well of Rumah in the first light, with water for everyone. */
export const UthmanIbnAffan = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1314} y={275} r={320} color="#ffd28a" opacity={0.4} className="pulse" />
    <Dust seed={112} color="#ffd9a0" />
  </>
);
