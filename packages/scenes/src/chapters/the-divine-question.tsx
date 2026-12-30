import { each, repeat } from '../helpers.tsx';
import { Dust, Halo, Jar, Rocks, Stars, Wave } from '../primitives.tsx';
import { Books, Campfire, Ink, Lamp, Mat, Mountain, Page, Pool, Rain, Track, Tree } from '../props.tsx';
import { Land, Room } from '../stage.tsx';

/** A small green shoot. */
const Shoot = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="2" rx="34" ry="8" fill="#000" opacity=".25" />
    <path d="M0 0Q-4 -34 2 -62" fill="none" stroke="#6f8f45" strokeWidth="7" strokeLinecap="round" />
    <path d="M0 -40Q-40 -44 -48 -78Q-10 -78 0 -40Z" fill="#7fa04e" />
    <path d="M2 -56Q34 -62 46 -98Q6 -94 2 -56Z" fill="#9aba62" />
  </g>
);

/** Not a city, a road or a grave. */
const EmptyEarth = () => (
  <>
    <Land light="night" seed={531} sun={[1230, 330]} hills="rocky" />
    <Rocks seed={532} count={18} y={690} spread={190} color="#4b5365" shade="#2a3040" />
  </>
);

const QuietSky = () => (
  <>
    <Land light="dawn" seed={541} hills="none" sun={[1180, 560]} />
    <Wave y={650} height={12} color="#7f7f92" className="tide2" />
    <Wave y={730} height={16} color="#636a82" className="tide" />
    <Wave y={820} height={20} color="#474f69" className="tide2" />
    <path className="pulse" d="M1120 652H1240L1330 900H1030Z" fill="#ffe6bd" opacity=".3" />
  </>
);

/** Three explanations, side by side. */
const ThreePages = () => (
  <>
    <Room light="lamp" seed={551} window={760} />
    <path d="M760 700H1620V880H760Z" fill="#7a4a2a" />
    <path d="M760 880H1620V920H760Z" fill="#4b2c1a" />
    {each([930, 1180, 1430], (x) => (
      <Page x={x} y={846} s={0.95} />
    ))}
    <Books x={1490} y={740} s={0.8} />
    <Ink x={1060} y={740} s={0.8} />
    <Lamp x={1230} y={742} s={1.2} glow={290} />
  </>
);

/** A world full of things that have names. */
const NamesOfThings = () => (
  <>
    <Land light="noon" seed={561} hills="none" sun={[1050, 420]}>
      <Mountain x={1330} y={730} s={0.72} />
    </Land>
    <Pool x={1140} y={790} s={0.95} />
    <Tree x={860} y={770} scale={1.4} dark="#4f6d42" light="#7f9f58" />
    <Tree x={1500} y={760} scale={1.2} dark="#4f6d42" light="#7f9f58" />
    <Rocks seed={562} count={9} y={740} spread={120} color="#b98a63" shade="#80583c" />
    {each([980, 1330, 1420], (x) => (
      <Shoot x={x} y={858} s={0.6} />
    ))}
  </>
);

/** Fire, and clay in which something can grow. */
const FireAndClay = () => (
  <>
    <Land light="dusk" seed={571} hills="rocky" />
    <Campfire x={960} y={800} s={1.6} />
    <path d="M1180 824Q1200 736 1300 716Q1420 706 1480 764Q1530 790 1540 824Z" fill="#8a5238" />
    <path d="M1400 716Q1460 736 1480 764Q1530 790 1540 824H1440Q1450 760 1400 716Z" fill="#5c3226" />
    <Shoot x={1330} y={722} s={1.2} />
  </>
);

/** Rain on dry ground. */
const Mercy = () => (
  <>
    <Land light="storm" seed={581} sun={[1180, 470]} />
    <Halo x={1180} y={560} r={420} color="#fff0c4" opacity={0.6} className="pulse" />
    <Pool x={1170} y={800} s={0.8} color="#6f9a9c" />
    {repeat(7, (i) => (
      <Shoot x={820 + i * 116} y={720 + ((i * 47) % 130)} s={0.6 + (i % 3) * 0.15} />
    ))}
    <Rain />
  </>
);

/** The storm, seen from the shore. */
const TheStorm = () => (
  <>
    <Land light="storm" seed={591} hills="none" />
    <Wave y={600} height={40} color="#5c7078" className="tide2" />
    <Wave y={670} height={54} color="#45585f" className="tide" />
    <Wave y={740} height={44} color="#33454d" className="tide2" />
    <path d="M-20 850C420 800 900 860 1620 800V920H-20Z" fill="#6d5c48" />
    <Rocks seed={592} count={14} y={830} spread={60} color="#5a4c40" shade="#352c28" />
    <Rain />
  </>
);

/** The heavens, the earth and the mountains, and a road that divides. */
const TheTrust = () => (
  <>
    <Land light="dusk" seed={601} hills="none" sun={[1170, 560]}>
      <Stars seed={602} count={60} maxY={260} />
      <Mountain x={1200} y={730} s={0.95} color="#75495c" shade="#4b2f45" light="#96606a" />
    </Land>
    <Track to={960} y={690} color="#d9a07c" opacity={0.5} />
    <Track to={1380} y={690} color="#d9a07c" opacity={0.5} />
  </>
);

/** Two offerings were made. Only the stones are shown, one of them in the light. */
const TwoStones = () => (
  <>
    <Land light="gold" seed={611} />
    <Halo x={1360} y={700} r={280} color="#fff0c4" opacity={0.8} className="pulse" />
    {each(
      [
        [960, '#6b4136', '#472a26'],
        [1360, '#c08a62', '#8a5a40'],
      ] as const,
      ([x, color, shade]) => (
        <g transform={`translate(${x} 800)`}>
          <ellipse cy="4" rx="150" ry="16" opacity=".3" />
          <path d="M-150 0L-128 -44L-60 -78L30 -66L104 -84L140 -30L156 0Z" fill={color} />
          <path d="M30 -66L104 -84L140 -30L156 0H50L72 -34Z" fill={shade} />
        </g>
      ),
    )}
    <Dust seed={612} color="#ffd9a0" />
  </>
);

/** The dawn prayer. */
const Dawn = () => (
  <>
    <Room light="day" seed={621} door={1180} />
    <Halo x={1180} y={480} r={300} color="#ffd9a4" opacity={0.6} className="pulse" />
    <Mat x={1190} y={800} s={0.72} color="#466a68" stripe="#c9a868" />
    <Lamp x={880} y={780} s={0.95} glow={170} />
    <Jar x={1480} y={780} scale={1.1} color="#a4623a" shade="#6d3f24" />
  </>
);

export const scenes = {
  '1.0': EmptyEarth,
  '2.0': QuietSky,
  '3.0': ThreePages,
  '4.0': NamesOfThings,
  '5.0': FireAndClay,
  '6.0': Mercy,
  '7.0': TheStorm,
  '8.0': TheTrust,
  '9.0': TwoStones,
  '10.0': Dawn,
};
