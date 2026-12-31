import cover from '../pictures/the-divine-question/cover.webp';
import small from '../pictures/the-divine-question/cover-small.webp';
import type { CoverProps } from '../primitives.tsx';
import { Dust, Halo, Picture } from '../primitives.tsx';

/** The earth before the first human being: bare clay, water, stars and the first light. */
export const TheDivineQuestion = ({ tile }: CoverProps) => (
  <>
    <Picture src={tile ? small : cover} />
    <Halo x={1131} y={469} r={380} color="#ffb574" opacity={0.35} className="pulse" />
    <Dust seed={133} color="#ffd9a0" />
  </>
);
