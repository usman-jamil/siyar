import { repeat } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { FirstMosque, Land, Room } from '../stage.tsx';

export const scenes = {
  // A hard drought around Makkah.
  '1.0': () => (
    <>
      <Land light="gold" seed={801} sun={[1000, 470]} hills="rocky" />
      <circle cx="1000" cy="470" r="76" fill="#fff0c2" />
      <g stroke="#5a2a16" strokeWidth="6" fill="none" opacity=".7">
        {repeat(11, (i) => (
          <path
            d={`M${780 + i * 78} ${740 + ((i * 31) % 60)}l34 22l-12 30l40 24M${814 + i * 78} ${762 + ((i * 31) % 60)}l40 -10`}
          />
        ))}
      </g>
      <O.Bowl x={1230} y={820} s={1.15} food="#4a2614" />
      <P.Jar x={1420} y={820} scale={1.35} color="#a4583a" shade="#6d3622" />
    </>
  ),
  // A house where prayer begins.
  '2.0': () => (
    <>
      <Room light="night" seed={811} window={950} />
      <O.Mat x={1230} y={800} s={0.62} />
      <O.Mat x={1410} y={860} s={0.62} color="#a88a66" stripe="#86694a" />
      <O.Lamp x={1500} y={700} s={0.9} glow={280} />
    </>
  ),
  // The bed and the green cloak, on the night of the Hijrah.
  '3.0': () => (
    <>
      <Room light="night" seed={821} window={960} />
      <O.Bed x={1290} y={800} s={1.05} />
    </>
  ),
  // Every trust goes back to its owner.
  '3.2': () => (
    <>
      <Room light="day" seed={831} door={930} />
      <O.Chest x={1400} y={760} s={0.95} />
      <O.Sack x={1210} y={790} s={0.8} />
      <O.Folded x={1290} y={850} s={0.75} color="#b8573f" shade="#8a3d2c" />
      <P.Jar x={1520} y={850} scale={1.05} color="#5f8f8b" shade="#3b6466" />
    </>
  ),
  // A soldier's armour becomes a wedding gift.
  '3.3': () => (
    <>
      <Room light="day" seed={841} window={930} />
      <O.Mat x={1250} y={810} s={0.95} color="#b8573f" stripe="#e8cfa0" />
      <O.Mail x={1250} y={810} s={1.3} />
    </>
  ),
  // The stone mill.
  '3.4': () => (
    <>
      <Room light="lamp" seed={851} />
      <O.HandMill x={1230} y={800} s={1.15} />
      <O.Sack x={1490} y={800} s={0.9} />
      <O.Lamp x={990} y={760} s={0.95} glow={290} />
    </>
  ),
  // Dust on a cloak, in the mosque.
  '3.5': () => (
    <>
      <FirstMosque light="day" seed={861} />
      <O.Cloak x={1190} y={800} s={1.05} />
      <P.Dust seed={862} color="#fff0c4" />
    </>
  ),
  // Badr.
  '3.6': () => (
    <>
      <Land light="gold" seed={870} sun={[960, 510]} />
      <O.Banner x={1130} y={800} s={0.9} />
      <P.Shield x={1330} y={790} r={84} rotate={-10} />
      <P.Sword x={1450} y={850} scale={0.9} rotate={8} bright />
      <P.Dust seed={871} color="#ffd9a0" />
    </>
  ),
  // The words he would not erase.
  '3.7': () => (
    <>
      <Land light="noon" seed={881} />
      <O.Mat x={1220} y={810} s={1} />
      <O.Page x={1190} y={826} s={1.6} lines={5} />
      <O.Pen x={1400} y={720} s={0.95} r={-28} />
      <O.Ink x={1460} y={830} s={1.1} />
    </>
  ),
  // The evening before Khaybar.
  '4.0': () => (
    <>
      <Land light="dusk" seed={890} sun={[900, 520]} />
      <O.Fort x={1310} y={700} s={0.95} color="#6f4654" shade="#472d3d" lit="#ffc777" />
      <O.Camp x={1060} y={800} s={0.6} color="#7d4c50" shade="#54333e" lit="#ffb85e" />
      <O.Campfire x={1210} y={850} s={0.6} />
    </>
  ),
  // The banner goes forward in the morning.
  '4.2': () => (
    <>
      <Land light="dawn" seed={901} sun={[960, 500]} />
      <O.Fort x={1400} y={690} s={0.8} color="#a87a6a" shade="#72504c" />
      <O.Banner x={910} y={830} s={1.1} />
    </>
  ),
  // The pool called Khumm.
  '4.4': () => (
    <>
      <Land light="noon" seed={910} hills="rocky" />
      <O.Tree x={960} y={730} scale={1.35} dark="#5a7347" light="#87a05f" />
      <O.Tree x={1490} y={740} scale={1.75} dark="#52693f" light="#7c9657" />
      <O.Pool x={1220} y={800} s={1.05} />
    </>
  ),
  // A quiet house in Madinah.
  '5.0': () => (
    <>
      <Room light="lamp" seed={921} window={950} />
      <O.Lamp x={1270} y={790} s={1.2} glow={340} />
      <P.Jar x={1460} y={800} scale={1.35} color="#8a5038" shade="#582f23" />
    </>
  ),
  // Hear both sides: two mats of the same size, facing one another.
  '5.2': () => (
    <>
      <Room light="day" seed={931} door={950} />
      <O.Mat x={1100} y={780} s={0.42} />
      <O.Mat x={1460} y={780} s={0.42} />
      <O.Page x={1280} y={800} s={0.6} />
    </>
  ),
  // A wounded community.
  '5.5': () => (
    <>
      <Land light="storm" seed={941} />
      <O.Camp x={1000} y={730} s={0.42} color="#6d655a" shade="#474038" />
      <O.Camp x={1400} y={740} s={0.42} color="#6d655a" shade="#474038" />
      <path
        d="M1190 690Q1170 760 1200 820T1180 930H1240Q1260 840 1226 780T1216 690Z"
        fill="#2a2521"
        opacity=".6"
      />
    </>
  ),
  // Kufah, and a plain meal.
  '5.6': () => (
    <>
      <Room light="day" seed={951} window={940} />
      <O.Mat x={1240} y={810} s={0.8} />
      <O.Bowl x={1170} y={810} s={0.8} food="#d9c08a" />
      <O.Loaves x={1340} y={820} s={0.6} />
      <O.Folded x={1510} y={740} s={0.6} color="#9a8a6a" shade="#74664a" />
    </>
  ),
  // On the way to the dawn prayer.
  '5.7': () => (
    <>
      <Land light="night" seed={960} sun={[900, 220]} hills="soft" />
      <O.Town x={1130} y={690} s={0.85} color="#4a4a5c" shade="#343446" />
      <P.House x={1280} y={780} width={290} height={210} color="#6a5560" shade="#463a48" lit="#ffc777" />
      <path d="M1360 784H1426L1500 920H1230Z" fill="#ffc777" opacity=".28" />
    </>
  ),
  // Between those two prayers.
  '5.8': () => (
    <>
      <Land light="dawn" seed={971} sun={[1190, 530]} />
      <circle cx="1190" cy="540" r="66" fill="#fffbe6" />
      <O.Track to={1190} y={668} color="#fff0c0" opacity={0.75} />
      <P.Palm x={1470} y={790} scale={1.6} dark="#46573a" light="#748a4e" />
    </>
  ),
};
