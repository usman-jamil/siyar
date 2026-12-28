import { repeat } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { FirstMosque, Land, Room } from '../stage.tsx';

export const scenes = {
  // Yathrib, a town worn out by war.
  '1.0': () => (
    <>
      <Land light="dusk" seed={1401} sun={[920, 520]} />
      <O.Town x={1230} y={700} s={0.95} color="#7d4c50" shade="#54333e" />
      <P.Palm x={980} y={780} scale={1.3} dark="#2d2733" light="#4c3d44" />
      <P.Shield x={1200} y={830} r={52} rotate={24} />
    </>
  ),
  // A whole street hears the Quran.
  '2.0': () => (
    <>
      <Land light="dawn" seed={1410} sun={[1190, 500]} />
      <P.House x={800} y={790} width={300} height={260} color="#c98e5c" shade="#93603b" lit="#ffe0a0" />
      <P.House x={1300} y={790} width={320} height={280} color="#c08654" shade="#8a5836" lit="#ffe0a0" />
      <P.House x={1090} y={700} width={150} height={110} color="#b98262" shade="#855a44" lit="#ffe0a0" />
      <O.Track to={1190} y={704} color="#ffe6b8" opacity={0.55} />
    </>
  ),
  // The first mosque, empty, with light between the palm trunks.
  '3.0': () => (
    <>
      <FirstMosque light="day" seed={1421} />
      <O.Mat x={1160} y={820} s={0.62} />
      <P.Dust seed={1422} color="#fff0c4" />
    </>
  ),
  // "Do not combine hunger and lying."
  '3.3': () => (
    <>
      <Room light="day" seed={1431} door={930} />
      <O.Mat x={1260} y={810} s={1} />
      <O.Bowl x={1260} y={806} s={1.35} food="#efe3c4" />
    </>
  ),
  // A small grave among palms.
  '3.4': () => (
    <>
      <Land light="dusk" seed={1440} sun={[930, 530]} />
      <P.Palm x={1010} y={760} scale={1.4} dark="#2d2733" light="#4c3d44" />
      <P.Palm x={1480} y={780} scale={1.65} dark="#2a2430" light="#483a42" />
      <path d="M1150 834Q1190 806 1250 806T1350 834Q1250 850 1150 834Z" fill="#8f5c50" />
      <path d="M1250 806Q1310 806 1350 834Q1300 844 1260 843Q1290 824 1250 806Z" fill="#6e4540" />
      {repeat(13, (i) => (
        <ellipse
          cx={1146 + i * 17}
          cy={838 + Math.round(10 * Math.sin((i / 12) * Math.PI))}
          rx={10 + (i % 3) * 2}
          ry="7"
          fill={i % 2 ? '#b08a80' : '#8d6a68'}
        />
      ))}
    </>
  ),
  // His armour, pawned for food.
  '3.6': () => (
    <>
      <Room light="lamp" seed={1451} window={940} />
      <O.Mail x={1200} y={800} s={1.1} />
      <O.Sack x={1440} y={806} s={0.95} />
      <O.Lamp x={1010} y={770} s={0.85} glow={260} />
    </>
  ),
  // She came and stood before them, and asked.
  '4.0': () => (
    <>
      <FirstMosque light="dawn" seed={1461} />
      <O.Pulpit x={1400} y={790} s={0.75} />
      <O.Mat x={1130} y={820} s={0.55} />
    </>
  ),
  // Eighty-one hadith.
  '5.0': () => (
    <>
      <Room light="day" seed={1471} window={930} />
      <O.Mat x={1250} y={810} s={1.05} />
      <O.Page x={1160} y={820} s={1.2} />
      <O.Page x={1370} y={796} s={0.95} r={5} />
      <O.Ink x={1500} y={830} s={1} />
    </>
  ),
  // The plateau of Yarmuk. One tent has lost its pole.
  '5.4': () => (
    <>
      <Land light="gold" seed={1480} sun={[900, 500]} />
      <P.Tent x={1450} y={750} scale={0.85} color="#a8764a" shade="#6e472c" stripe="#8a3d2c" />
      <path
        d="M930 838L1010 800L1090 812L1170 786L1240 806L1310 790L1380 838L1290 832L1200 846L1090 834L1010 846Z"
        fill="#b98a5e"
      />
      <path d="M1170 786L1240 806L1310 790L1380 838L1290 832L1200 846L1220 818Z" fill="#7d5434" />
      <path
        d="M1010 800L990 842M1090 812L1080 834M1240 806L1250 838M1310 790L1330 834"
        stroke="#8a3d2c"
        strokeWidth="9"
      />
      <path d="M930 838L880 858M1380 838L1420 852" stroke="#e0b67a" strokeWidth="4" />
      <path d="M1040 880L1340 862" stroke="#5b3a22" strokeWidth="15" strokeLinecap="round" />
    </>
  ),
  // Books and a lamp in Damascus.
  '5.5': () => (
    <>
      <Room light="lamp" seed={1491} window={930} />
      <path d="M1010 720H1530V750H1010Z" fill="#a06a3e" />
      <path d="M1040 750H1068V850H1040ZM1472 750H1500V850H1472Z" fill="#6b3d22" />
      <O.Books x={1160} y={718} s={0.95} />
      <O.Lamp x={1410} y={716} s={1.15} glow={330} />
    </>
  ),
  // One question, and an open door.
  '5.6': () => (
    <>
      <Room light="day" seed={1501} door={1230} />
      <P.Jar x={1460} y={790} scale={1.2} color="#b8683a" shade="#7e4223" />
    </>
  ),
};
