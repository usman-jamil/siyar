import { each, repeat } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { Land, Room } from '../stage.tsx';

const Bucket = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="2" rx="38" ry="7" opacity=".3" />
    <path d="M-32 -56H32L25 0H-25Z" fill="#8a4f2a" />
    <path d="M8 -56H32L25 0H8Z" fill="#5d3118" />
    <ellipse cy="-56" rx="32" ry="9" fill="#5fb6b9" />
    <path d="M-32 -56C-30 -104 30 -104 32 -56" fill="none" stroke="#3b1f10" strokeWidth="5" />
  </g>
);

export const scenes = {
  // Cloth, packed for the road north to Syria.
  '1.0': () => (
    <>
      <Land light="gold" seed={601} sun={[930, 500]} />
      <O.Track to={930} y={664} color="#ffd28a" />
      <O.Bolts x={1140} y={800} s={0.9} />
      <O.Saddle x={1460} y={810} s={0.9} color="#3f7f8a" />
      <O.Rope x={1330} y={864} s={0.7} />
    </>
  ),
  // Makkah whispers.
  '2.0': () => (
    <>
      <Land light="night" seed={611} sun={[1420, 210]} hills="rocky" />
      <O.Town x={1130} y={690} s={0.9} color="#4a4a5c" shade="#343446" lit="#e9b566" />
      <O.Town x={1320} y={800} s={1.1} color="#5c505f" shade="#3d3646" lit="#ffc777" />
    </>
  ),
  // Across the sea to Abyssinia.
  '2.4': () => (
    <>
      <P.Sky
        stops={[
          [0, '#3f6f8c'],
          [0.45, '#e6b48c'],
          [0.6, '#ffdca2'],
          [1, '#ffdca2'],
        ]}
      />
      <P.Halo x={960} y={510} r={420} color="#fff0bd" opacity={0.95} className="pulse" />
      <P.Clouds y={170} color="#ffe6cc" opacity={0.5} seed={621} />
      <path d="M740 556C840 500 920 512 1010 500S1120 540 1160 556Z" fill="#8a7a84" />
      <P.Wave y={550} height={5} color="#4c9a94" className="tide" />
      <P.Wave y={620} height={9} color="#33807f" className="tide2" />
      <P.Ship x={1250} y={740} scale={1.15} sail="#fdf1d6" shade="#dcbf90" hull="#6e4126" />
      <P.Wave y={762} height={13} color="#226469" className="tide" />
      <P.Wave y={840} height={14} color="#174c55" className="tide2" />
    </>
  ),
  // The well of Rumah, open to everyone.
  '3.0': () => (
    <>
      <Land light="dawn" seed={630} sun={[960, 500]} />
      <P.Palm x={890} y={740} scale={1.15} dark="#46573a" light="#748a4e" />
      <P.Palm x={1530} y={760} scale={1.6} dark="#3d5035" light="#6a8349" />
      <O.Well x={1220} y={790} scale={1.25} />
      {each([950, 1040, 1420, 1510], (x, i) => (
        <Bucket x={x} y={846 + (i % 2) * 12} />
      ))}
    </>
  ),
  // Ground for a larger mosque.
  '3.4': () => (
    <>
      <Land light="noon" seed={641} />
      <path d="M700 690V500H1130V690Z" fill="#cf9d6a" />
      <path d="M700 500H1130V520H700Z" fill="#5f6d38" />
      <path d="M890 690V590Q890 556 924 556T958 590V690Z" fill="#6b4028" />
      <path d="M1150 720L1500 700L1610 800L1200 830Z" fill="#edcf9c" opacity=".8" />
      <path
        d="M1150 720L1500 700L1610 800L1200 830Z"
        fill="none"
        stroke="#a97650"
        strokeWidth="6"
        strokeDasharray="26 14"
      />
      {each(
        [
          [1150, 720],
          [1500, 700],
          [1200, 830],
        ] as const,
        ([x, y]) => (
          <path d={`M${x} ${y}V${y - 64}`} stroke="#6b4630" strokeWidth="13" strokeLinecap="round" />
        ),
      )}
      {repeat(9, (i) => (
        <path
          d={`M${1330 + (i % 3) * 62 + Math.floor(i / 3) * 14} ${790 - Math.floor(i / 3) * 26}h54v-22h-54z`}
          fill={i % 2 ? '#b9814f' : '#a06b40'}
        />
      ))}
      <P.Palm x={1500} y={700} scale={0.9} dark="#4b6a3c" light="#7d9c55" />
    </>
  ),
  // A thousand gold coins for the army of hardship.
  '3.5': () => (
    <>
      <Room light="day" seed={651} door={930} />
      <O.Coins x={1270} y={790} s={1.25} />
    </>
  ),
  // The tree of the pledge.
  '3.6': () => (
    <>
      <Land light="gold" seed={660} sun={[1010, 510]} />
      <O.Tree x={1290} y={790} scale={2.7} dark="#5a5a2c" light="#8c8640" />
      <P.Rocks seed={661} count={18} y={760} spread={110} color="#7a3f28" shade="#4d2416" />
    </>
  ),
  // The garden with its gate.
  '4.0': () => (
    <>
      <Land light="noon" seed={671} hills="none" />
      {each([960, 1110, 1400, 1540], (x, i) => (
        <P.Palm x={x} y={680} scale={1.1 + (i % 2) * 0.3} dark="#4b6a3c" light="#7d9c55" />
      ))}
      <path d="M780 790V590H1620V790Z" fill="#cf9d6a" />
      <path d="M780 590H1620V612H780Z" fill="#93603b" />
      <path d="M1140 792V600Q1140 520 1230 520T1320 600V792Z" fill="#93603b" />
      <path d="M1162 792V606Q1162 544 1230 544T1298 606V792Z" fill="#8fb072" />
      <path d="M1162 792V716Q1230 690 1298 716V792Z" fill="#dcb27c" />
      <path d="M1162 792V600L1100 640V826Z" fill="#7a4a2a" />
    </>
  ),
  // The mosque he rebuilt: carved stone, and a roof of teak.
  '5.0': () => (
    <>
      <path d="M-20 0H1620V920H-20Z" fill="#cdbfa6" />
      {repeat(56, (i) => (
        <path
          d={`M${(i % 14) * 122 - 40 + (Math.floor(i / 14) % 2) * 60} ${220 + Math.floor(i / 14) * 106}h114v98h-114z`}
          fill="none"
          stroke="#b0a084"
          strokeWidth="4"
        />
      ))}
      <path d="M1090 650V420Q1090 330 1180 330T1270 420V650Z" fill="#ffeec2" />
      <path d="M-20 650H1620V920H-20Z" fill="#a89678" />
      <path className="pulse" d="M1090 650H1270L1470 920H930Z" fill="#fff0bd" opacity=".45" />
      {each([760, 960, 1340, 1530], (x) => (
        <>
          <path d={`M${x} 760V200H${x + 58}V760Z`} fill="#e4d8c0" />
          <path d={`M${x + 38} 760V200H${x + 58}V760Z`} fill="#a89a80" />
          <path d={`M${x - 12} 770V738H${x + 70}V770ZM${x - 12} 226V190H${x + 70}V226Z`} fill="#c7b898" />
          {repeat(5, (i) => (
            <path d={`M${x + 8} ${300 + i * 88}l14 -16l14 16l-14 16z`} fill="#b7a688" />
          ))}
        </>
      ))}
      <path d="M-20 -20H1620V190H-20Z" fill="#5b3420" />
      {repeat(14, (i) => (
        <path d={`M${-20 + i * 122} 90h34v100h-34z`} fill="#7d4a2c" />
      ))}
    </>
  ),
  // "On a shelf in your home."
  '5.3': () => (
    <>
      <Room light="lamp" seed={681} />
      <path d="M960 560H1560V588H960Z" fill="#a06a3e" />
      <path d="M1000 588L1020 640H1040V588ZM1480 588V640H1500L1520 588Z" fill="#6b3d22" />
      <O.Books x={1230} y={558} s={1.2} />
      <O.Lamp x={1430} y={556} s={1} glow={300} />
    </>
  ),
  // Copies for every land.
  '5.5': () => (
    <>
      <Room light="day" seed={691} window={930} />
      <O.Mat x={1240} y={810} s={1.1} />
      <O.Page x={1110} y={790} s={1.05} r={-5} />
      <O.Page x={1360} y={780} s={1.05} r={4} />
      <O.Page x={1230} y={860} s={1.1} />
      <O.Ink x={1490} y={820} s={1} />
      <O.Pen x={1420} y={856} s={0.8} r={-14} />
    </>
  ),
  // The closed house.
  '5.7': () => (
    <>
      <Land light="dusk" seed={700} sun={[860, 520]} hills="none" ground={740} />
      <path d="M980 770V330H1620V770Z" fill="#7d4c4c" />
      <path d="M980 330H1620V356H980Z" fill="#4f2f38" />
      {repeat(22, (i) => (
        <path
          d={`M${1000 + ((i * 137) % 570)} ${390 + ((i * 59) % 350)}h36`}
          stroke="#8f5b57"
          strokeWidth="5"
        />
      ))}
      <O.Door x={1260} y={774} s={1.2} />
      <Bucket x={1080} y={826} />
    </>
  ),
  // The Quran was open in front of him.
  '5.9': () => (
    <>
      <Room light="lamp" seed={711} window={940} />
      <O.Mat x={1240} y={810} s={0.95} />
      <O.BookStand x={1240} y={810} s={1.25} />
      <O.Lamp x={1450} y={800} s={1.1} glow={330} />
    </>
  ),
  // Water that is still flowing.
  '5.10': () => (
    <>
      <Land light="dawn" seed={720} sun={[1230, 470]} />
      <circle cx="1230" cy="480" r="58" fill="#fffbe6" />
      <P.Palm x={940} y={770} scale={1.5} dark="#46573a" light="#748a4e" />
      <P.Palm x={1530} y={780} scale={1.7} dark="#3d5035" light="#6a8349" />
      <O.Well x={1230} y={810} scale={1.05} />
    </>
  ),
};
