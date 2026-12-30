import { each, repeat } from '../helpers.tsx';
import { Dust, Halo, Jar, Rocks, Ship, WaterSkin, Wave } from '../primitives.tsx';
import {
  BookStand,
  Campfire,
  Door,
  Lamp,
  Mat,
  Mountain,
  Rain,
  Sack,
  Sandals,
  Scales,
  Track,
  Tree,
  Well,
} from '../props.tsx';
import { Land, Room } from '../stage.tsx';

/** Different lamps, the same light. */
const OneLight = () => (
  <>
    <Room light="lamp" seed={411} />
    <path d="M620 720H1620V764H620Z" fill="#6b4128" />
    <path d="M620 764H1620V920H620Z" fill="#3f2518" />
    {each(
      [
        [740, 0.85],
        [930, 1.15],
        [1140, 1.5],
        [1340, 1.1],
        [1510, 0.8],
      ] as const,
      ([x, s]) => (
        <Lamp x={x} y={718} s={s} glow={210} />
      ),
    )}
  </>
);

/** Scripture, and a balance. */
const FullWeight = () => (
  <>
    <Room light="day" seed={421} window={830} />
    <path d="M820 740H1620V790H820Z" fill="#7a4a2a" />
    <path d="M820 790H1620V920H820Z" fill="#4b2c1a" />
    <Scales x={1130} y={742} />
    <BookStand x={1440} y={742} s={0.85} />
    <Sack x={910} y={740} s={0.7} />
  </>
);

const Staff = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <path
    transform={`translate(${x} ${y}) rotate(${r})`}
    d="M0 0V-250Q0 -300 34 -300T66 -262"
    fill="none"
    stroke="#6b4128"
    strokeWidth="13"
    strokeLinecap="round"
  />
);

/** The pasture outside Makkah, with a staff and a water skin left by a rock. */
const Pasture = () => (
  <>
    <Land light="gold" seed={431} hills="rocky" />
    <Tree x={900} y={712} scale={1.1} dark="#4a4a2c" light="#7a7340" />
    <path d="M1130 790L1166 690L1270 650L1390 690L1440 790Z" fill="#9a6146" />
    <path d="M1270 650L1390 690L1440 790H1320Z" fill="#6d3f30" />
    <Staff x={1108} y={806} r={12} />
    <WaterSkin x={1290} y={818} scale={0.8} />
    <Rocks seed={432} count={12} y={760} spread={110} color="#a86a48" shade="#6d3f30" />
  </>
);

/** The beautiful house with room for one more brick. */
const OneBrick = () => (
  <>
    <Land light="dawn" seed={441} hills="soft" />
    <path d="M820 330H1620V800H820Z" fill="#d3a878" />
    {repeat(8, (row) =>
      repeat(9, (i) => {
        const x = 826 + i * 100 - (row % 2) * 50;
        const gap = row === 3 && i === 4;
        return gap ? null : (
          <path
            d={`M${Math.max(822, x)} ${336 + row * 58}H${Math.min(1620, x + 92)}V${386 + row * 58}H${Math.max(822, x)}Z`}
            fill={(row * 5 + i * 3) % 4 ? '#bd8a5a' : '#c99868'}
          />
        );
      }),
    )}
    <Halo x={1222} y={535} r={230} color="#fff0c4" opacity={0.95} className="pulse" />
    <path d="M1176 510H1268V560H1176Z" fill="#fff3cf" />
    <path d="M800 310H1620V336H800Z" fill="#8c5f3a" />
    <path d="M800 796H1620V820H800Z" fill="#7a5034" />
  </>
);

/** The ship of Nuh, when the water rose. */
const TheFlood = () => (
  <>
    <Land light="storm" seed={461} hills="rocky" />
    <Rain />
    <Wave y={640} height={26} color="#4a6470" className="tide2" />
    <Ship x={1180} y={712} scale={1.05} sail="#cbb994" shade="#9a8862" hull="#6b3d22" />
    <Wave y={730} height={30} color="#38525f" className="tide" />
    <Wave y={810} height={34} color="#263c48" className="tide2" />
  </>
);

/** The fire that was made cool and safe. */
const TheFire = () => (
  <>
    <Land light="night" seed={471} sun={[1430, 190]} />
    <Halo x={1170} y={680} r={420} color="#ff8a3a" opacity={0.6} className="pulse" />
    <Campfire x={1040} y={770} s={1.7} />
    <Campfire x={1330} y={776} s={1.6} />
    <Campfire x={1184} y={792} s={2.5} />
  </>
);

const TheWell = () => (
  <>
    <Land light="dusk" seed={481} hills="rocky" />
    <Track to={1420} y={668} color="#c98b72" />
    <Well x={1160} y={790} scale={1.15} />
    <Rocks seed={482} count={10} y={780} spread={90} color="#8a5a50" shade="#54343a" />
  </>
);

/** The shade beside the water of Madyan, where Musa asked his Lord for help. */
const ShadeInMadyan = () => (
  <>
    <Land light="noon" seed={491} />
    <Tree x={1300} y={780} scale={2.3} dark="#55713f" light="#86a258" />
    <ellipse cx="1290" cy="792" rx="270" ry="30" fill="#5c3b24" opacity=".35" />
    <Staff x={1130} y={806} r={-8} />
    <Sandals x={1220} y={812} s={0.9} />
    <Jar x={940} y={800} scale={0.95} color="#a4623a" shade="#6d3f24" />
  </>
);

/** The dark sea, with one light above it. */
const DarkSea = () => (
  <>
    <Land light="night" seed={501} sun={[1190, 380]} hills="none" />
    <Wave y={610} height={20} color="#22374c" className="tide2" />
    <Wave y={690} height={26} color="#1a2c3f" className="tide" />
    <Wave y={780} height={32} color="#101d2c" className="tide2" />
    <path className="pulse" d="M1130 620H1250L1340 900H1040Z" fill="#dfe9f2" opacity=".16" />
  </>
);

/** The two mountains that were not brought down. */
const TwoMountains = () => (
  <>
    <Land light="dawn" seed={511} hills="none" sun={[1140, 520]}>
      <Mountain x={820} y={740} s={0.72} color="#8f6a6c" shade="#66484f" light="#b48a80" />
      <Mountain x={1500} y={740} s={0.78} color="#8a6468" shade="#5f434c" light="#ae837a" />
    </Land>
    <Track to={1150} y={672} />
    <Rocks seed={512} count={14} y={730} spread={130} color="#a87a60" shade="#6d4c40" />
  </>
);

/** A dark place, and light under the door. */
const LightUnderTheDoor = () => (
  <>
    <Room light="night" seed={521} />
    <Halo x={1180} y={640} r={300} color="#ffcf88" opacity={0.5} className="pulse" />
    <Door x={1180} y={680} s={1.15} light="#ffd694" />
    <Mat x={1200} y={836} s={0.55} color="#4d5670" stripe="#6d7690" />
    <Dust seed={522} color="#ffe0b0" />
  </>
);

export const scenes = {
  '1.0': OneLight,
  '2.0': FullWeight,
  '3.0': Pasture,
  '4.0': OneBrick,
  '5.0': TheFlood,
  '5.4': TheFire,
  '5.5': TheWell,
  '5.6': ShadeInMadyan,
  '5.7': LightUnderTheDoor,
  '5.8': DarkSea,
  '5.9': OneLight,
  '6.0': TwoMountains,
  '7.0': LightUnderTheDoor,
};
