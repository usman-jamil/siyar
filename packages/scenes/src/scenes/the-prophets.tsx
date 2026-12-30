import { Dust, Halo } from '../primitives.tsx';
import { Lamp, Track } from '../props.tsx';
import { Land } from '../stage.tsx';
import { each } from '../helpers.tsx';

/** One road, and the same light at every point along it. */
export const TheProphets = () => (
  <>
    <Land light="night" seed={401} sun={[1330, 210]} ground={600} />
    <Halo x={1172} y={600} r={330} color="#ffd9a0" opacity={0.75} className="pulse" />
    <Track to={1180} y={604} color="#c79a6a" opacity={0.55} />
    {each(
      [
        [1150, 628, 0.26],
        [1218, 646, 0.36],
        [1100, 678, 0.5],
        [1290, 716, 0.7],
        [1000, 770, 0.95],
        [1420, 832, 1.3],
      ] as const,
      ([x, y, s]) => (
        <Lamp x={x} y={y} s={s} glow={190 * s + 30} />
      ),
    )}
    <Dust seed={402} color="#ffd9a8" />
  </>
);
