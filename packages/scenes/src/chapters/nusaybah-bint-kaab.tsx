import { each, repeat } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { Land, Room } from '../stage.tsx';

export const scenes = {
  // Date palms and mud-brick houses in Yathrib.
  '1.0': () => (
    <>
      <Land light="noon" seed={1201} />
      <O.Town x={1230} y={690} s={0.95} />
      <P.Palm x={950} y={770} scale={1.35} dark="#4b6a3c" light="#7d9c55" />
      <P.Palm x={1440} y={780} scale={1.6} dark="#46643a" light="#76954f" />
      <P.Palm x={1550} y={740} scale={1.1} dark="#4b6a3c" light="#7d9c55" />
    </>
  ),
  // The mountain pass of Aqabah at night, with lamps.
  '2.0': () => (
    <>
      <Land light="night" seed={1210} sun={[1190, 230]} hills="none" ground={740}>
        <path d="M720 800L800 520L900 440L960 300L1040 420L1090 600L1150 800Z" fill="#2c3850" />
        <path d="M960 300L1040 420L1090 600L1150 800H1040L1000 560Z" fill="#1d2638" />
        <path d="M1230 800L1290 580L1360 420L1450 260L1540 380L1640 330V800Z" fill="#2c3850" />
        <path d="M1230 800L1290 580L1360 420L1450 260L1400 520L1330 800Z" fill="#3c4b68" />
      </Land>

      <O.Track to={1190} y={742} color="#7f93a8" opacity={0.35} />
      <O.Lamp x={1080} y={824} s={0.8} glow={170} />
      <O.Lamp x={1290} y={840} s={0.9} glow={190} />
      <O.Lamp x={1200} y={776} s={0.5} glow={110} />
    </>
  ),
  // She goes out early in the day with a waterskin. Uhud is behind.
  '3.0': () => (
    <>
      <Land light="dawn" seed={1221} sun={[900, 480]} hills="none" ground={700}>
        <O.Mountain x={1250} y={775} s={0.95} color="#a5776e" shade="#6d4c50" light="#d39c86" />
      </Land>

      <P.WaterSkin x={1180} y={840} scale={1.15} />
      <O.Bandages x={1400} y={840} s={0.7} />
    </>
  ),
  // The waterskin is put down. A shield is picked up.
  '3.3': () => (
    <>
      <Land light="gold" seed={1230} sun={[930, 500]} hills="none" ground={700}>
        <O.Mountain x={1300} y={775} s={0.8} color="#a8593a" shade="#6e3524" light="#d68a56" />
      </Land>

      <P.WaterSkin x={1040} y={850} scale={0.9} />
      <P.Shield x={1250} y={780} r={104} rotate={-8} />
      <P.Sword x={1440} y={850} scale={0.9} rotate={7} bright />
      <P.Dust seed={1231} color="#ffd9a0" />
    </>
  ),
  // Bandages, after the battle.
  '3.6': () => (
    <>
      <Room light="lamp" seed={1241} />
      <O.Mat x={1240} y={810} s={0.95} />
      <O.Bandages x={1220} y={810} s={1.15} />
      <P.Jar x={1460} y={800} scale={1.25} color="#b8683a" shade="#7e4223" />
      <O.Lamp x={1010} y={770} s={0.95} glow={290} />
    </>
  ),
  // The tree at Hudaybiyyah.
  '3.9': () => (
    <>
      <Land light="noon" seed={1251} />
      <O.Tree x={1270} y={790} scale={2.5} dark="#5a7347" light="#87a05f" />
      <P.WaterSkin x={1050} y={840} scale={0.7} />
    </>
  ),
  // Her home, where the Prophet ﷺ was given food.
  '4.0': () => (
    <>
      <Room light="day" seed={1261} door={930} />
      <O.Mat x={1260} y={810} s={0.95} />
      <O.Dates x={1180} y={800} s={0.85} />
      <O.Loaves x={1370} y={816} s={0.8} />
    </>
  ),
  // A verse for the men and the women alike.
  '4.3': () => (
    <>
      <Room light="lamp" seed={1271} window={940} />
      <O.Mat x={1240} y={810} s={0.9} />
      <O.Page x={1230} y={820} s={1.4} />
      <O.Lamp x={1450} y={800} s={1.05} glow={300} />
    </>
  ),
  // News comes to her door.
  '5.0': () => (
    <>
      <Land light="dusk" seed={1280} sun={[860, 530]} hills="none" ground={740} />
      <path d="M960 772V340H1620V772Z" fill="#7d4c4c" />
      <path d="M960 340H1620V366H960Z" fill="#4f2f38" />
      {repeat(22, (i) => (
        <path
          d={`M${980 + ((i * 137) % 590)} ${396 + ((i * 59) % 350)}h36`}
          stroke="#8f5b57"
          strokeWidth="5"
        />
      ))}
      <O.Door x={1230} y={776} s={1.15} light="#ffc777" />
      <P.Jar x={1470} y={800} scale={1.1} color="#8a5038" shade="#582f23" />
    </>
  ),
  // The walled garden of Yamamah, after the battle.
  '5.4': () => (
    <>
      <Land light="dusk" seed={1291} sun={[1230, 540]} hills="soft" />
      {each([1000, 1120, 1370, 1500], (x, i) => (
        <P.Palm x={x} y={690} scale={1 + (i % 2) * 0.3} dark="#3a2f3c" light="#5a4a4e" />
      ))}
      <path d="M760 790V610H1130V790ZM1330 790V610H1620V790Z" fill="#8a5548" />
      <path d="M760 610H1130V632H760ZM1330 610H1620V632H1330Z" fill="#54333e" />
      <path d="M1130 792V590H1160V792ZM1300 792V590H1330V792Z" fill="#54333e" />
      <path d="M1160 792V600L1090 650V840Z" fill="#6b4030" />
      <P.Shield x={1440} y={830} r={52} rotate={60} />
    </>
  ),
  // Fine cloth in the time of Umar.
  '5.8': () => (
    <>
      <Room light="day" seed={1301} window={930} />
      <O.Mat x={1250} y={810} s={0.95} />
      <O.Folded x={1250} y={806} s={1.35} color="#3f8a86" shade="#2b6467" band="#e8c36c" />
    </>
  ),
  // A promise made in the dark and kept in the daylight.
  '5.10': () => (
    <>
      <Land light="dawn" seed={1310} sun={[1190, 510]} hills="none" ground={720}>
        <path d="M720 800L800 540L900 450L960 330L1040 450L1090 620L1140 800Z" fill="#8f6f7a" />
        <path d="M1240 800L1290 600L1360 440L1450 290L1540 400L1640 350V800Z" fill="#6a4f5c" />
      </Land>
      <circle cx="1190" cy="520" r="62" fill="#fffbe6" />

      <O.Track to={1190} y={724} color="#fff0c0" opacity={0.7} />
    </>
  ),
};
