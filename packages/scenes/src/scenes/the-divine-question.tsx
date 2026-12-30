import { Dust, Halo, Rocks } from '../primitives.tsx';
import { Pool } from '../props.tsx';
import { Land } from '../stage.tsx';

/** The earth before the first human being: bare clay, water, stars and the first light. */
export const TheDivineQuestion = () => (
  <>
    <Land light="night" seed={451} sun={[1420, 180]} hills="rocky" ground={620} />
    <Halo x={1180} y={600} r={460} color="#ffb574" opacity={0.7} className="pulse" />
    <path d="M-20 700C300 650 620 720 960 676S1420 650 1620 690V920H-20Z" fill="#7a4a35" />
    <path d="M-20 790C320 750 700 830 1040 800S1460 770 1620 810V920H-20Z" fill="#4e2c22" />
    <Pool x={1180} y={746} s={0.95} color="#54718c" light="#ffe0b0" />
    <Rocks seed={452} count={16} y={690} spread={190} color="#8c5a42" shade="#5c372a" />
    <Dust seed={453} color="#ffd9a8" />
  </>
);
