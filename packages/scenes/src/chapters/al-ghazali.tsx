import { repeat } from '../helpers.tsx';
import { Dust, Halo, Jar } from '../primitives.tsx';
import {
  Bolts,
  Books,
  BookStand,
  Bottle,
  Coins,
  Herbs,
  Ink,
  Lamp,
  Loaves,
  Mat,
  Mortar,
  Page,
  Pen,
  Pool,
  Sack,
  Track,
  Tree,
} from '../props.tsx';
import { Hall, Land, Room } from '../stage.tsx';

const EmptySeat = () => (
  <>
    <Hall light="day" seed={311}>
      <Tree x={1110} y={650} scale={1} dark="#4d6b46" light="#7c9a5d" />
    </Hall>
    {repeat(3, (i) => (
      <Mat x={790 + i * 390} y={826} s={0.46} color="#8f4a3c" stripe="#c98f5c" />
    ))}
    <path d="M980 690H1400L1430 744H950Z" fill="#8a5434" />
    <path d="M950 744H1430V770H950Z" fill="#5a3420" />
    <Page x={1170} y={730} s={0.62} />
    <Books x={1330} y={730} s={0.6} />
    <Dust seed={312} color="#fff0c4" />
  </>
);

/** Bread left at a door by night, with nobody told. */
const GiftAtTheDoor = () => (
  <>
    <Room light="night" seed={321} door={1180} />
    <Loaves x={1190} y={770} s={1.25} />
    <Lamp x={1410} y={790} s={1.1} glow={210} />
  </>
);

const Physician = () => (
  <>
    <Room light="day" seed={331} window={860} />
    <path d="M860 700H1620V744H860Z" fill="#7a4a2a" />
    <path d="M860 744H1620V764H860Z" fill="#4b2c1a" />
    <Books x={1010} y={700} s={0.9} />
    <Mortar x={1200} y={698} s={1} />
    <Bottle x={1330} y={698} s={1} />
    <Bottle x={1410} y={698} s={0.8} />
    <Herbs x={1530} y={696} s={0.9} />
    <Page x={1180} y={836} s={1} />
  </>
);

const ClearWater = () => (
  <>
    <Land light="dawn" seed={341}>
      <Tree x={900} y={690} scale={1.2} dark="#3d5540" light="#66825a" />
      <Tree x={1480} y={690} scale={1.6} dark="#37503c" light="#5f7c55" />
    </Land>
    <Pool x={1180} y={770} s={1.15} color="#5d9aa0" light="#fff0cf" />
  </>
);

const QuietPrayer = () => (
  <>
    <Hall light="dawn" seed={351} />
    <Mat x={1110} y={770} s={0.72} color="#466a68" stripe="#c9a868" />
    <BookStand x={1470} y={790} s={0.85} />
    <Lamp x={820} y={760} s={1} glow={200} />
  </>
);

const RoomOfRetreat = () => (
  <>
    <Room light="lamp" seed={361} window={1040} />
    <Mat x={1220} y={790} s={0.8} color="#8c6844" stripe="#6a4c30" />
    <Page x={1200} y={786} s={0.9} />
    <Ink x={1350} y={796} s={0.9} />
    <Pen x={1290} y={826} s={0.7} r={-6} />
    <Lamp x={1450} y={780} s={1.3} glow={300} />
    <Jar x={900} y={780} scale={1.1} color="#a4623a" shade="#6d3f24" />
  </>
);

/** A merchant's scales at the end of the day. */
const Scales = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy="4" rx="90" ry="14" fill="#000" opacity=".25" />
    <path d="M-60 0Q0 -30 60 0Z" fill="#8d5f2f" />
    <path d="M0 -10V-270" stroke="#a9743a" strokeWidth="12" strokeLinecap="round" />
    <path d="M-140 -248L140 -262" stroke="#c18a4c" strokeWidth="10" strokeLinecap="round" />
    <path
      d="M-140 -248L-186 -120M-140 -248L-94 -120M140 -262L94 -134M140 -262L186 -134"
      stroke="#e0b878"
      strokeWidth="3"
    />
    <path d="M-194 -120H-86Q-104 -84 -140 -84T-194 -120Z" fill="#c9924e" />
    <path d="M86 -134H194Q176 -98 140 -98T86 -134Z" fill="#c9924e" />
  </g>
);

const EndOfTheDay = () => (
  <>
    <Room light="lamp" seed={371} />
    <Halo x={1180} y={560} r={330} color="#ffbf6b" opacity={0.4} />
    <path d="M820 740H1620V790H820Z" fill="#7a4a2a" />
    <path d="M820 790H1620V920H820Z" fill="#4b2c1a" />
    <Scales x={1180} y={742} />
    <Bolts x={1490} y={740} s={0.6} />
    <Sack x={900} y={740} s={0.75} />
    <Coins x={1180} y={800} s={0.5} />
    <Lamp x={1020} y={742} s={0.95} glow={200} />
  </>
);

const RoadToNishapur = () => (
  <>
    <Land light="gold" seed={381} hills="rocky" />
    <Track to={1180} y={668} />
    <Tree x={1450} y={730} scale={1.3} dark="#4a4a2c" light="#7a7340" />
    <Books x={1340} y={806} s={0.8} />
    <Dust seed={382} color="#ffd9a0" />
  </>
);

export const scenes = {
  '1.0': EmptySeat,
  '2.0': GiftAtTheDoor,
  '3.0': Physician,
  '4.0': ClearWater,
  '5.0': QuietPrayer,
  '6.0': RoomOfRetreat,
  '7.0': EndOfTheDay,
  '8.0': RoadToNishapur,
};
