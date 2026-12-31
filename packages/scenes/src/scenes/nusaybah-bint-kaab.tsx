import cover from '../pictures/nusaybah-bint-kaab/cover.webp';
import small from '../pictures/nusaybah-bint-kaab/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** Her shield, sword and water skin below Mount Uhud. */
export const NusaybahBintKaab = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1450} y={210} r={300} color="#ffdc96" opacity={0.25} className="pulse" />
    <Dust seed={126} color="#ffd9a0" />
  </>
);
