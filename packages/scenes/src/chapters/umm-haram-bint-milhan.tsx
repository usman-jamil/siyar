import { each, repeat } from '../helpers.tsx';
import { Tree, Well } from '../props.tsx';
import {
  Clouds,
  Dunes,
  Dust,
  Flame,
  Halo,
  House,
  Jar,
  Palm,
  Ridge,
  Rocks,
  Ship,
  Sky,
  Stars,
  WaterSkin,
  Wave,
} from '../primitives.tsx';

const Oasis = () => (
  <>
    <Sky
      stops={[
        [0, '#5b7f94'],
        [0.5, '#f0c48c'],
        [0.68, '#ffdfa6'],
        [1, '#ffdfa6'],
      ]}
    />
    <Halo x={1010} y={470} r={420} color="#fff0c4" opacity={0.95} className="pulse" />
    <Clouds y={150} color="#fff3dc" opacity={0.45} seed={31} />
    <Ridge seed={14} y={560} height={130} segments={9} fill="#a98672" />
    <Ridge seed={23} y={600} height={60} segments={12} fill="#7d6459" jagged />
    <Palm x={860} y={640} scale={0.8} dark="#4b5f3c" light="#74894e" />
    <Palm x={950} y={650} scale={1.02} dark="#40573a" light="#6c8a49" />
    <House x={1010} y={650} width={170} height={112} color="#c98e5c" shade="#93603b" />
    <House x={1390} y={660} width={200} height={136} color="#d29a66" shade="#99663f" />
    <Palm x={1360} y={690} scale={1.45} dark="#354c30" light="#5f8043" />
    <Palm x={1540} y={700} scale={1.15} dark="#3c5535" light="#6a8a49" />
    <Dunes y={640} top="#c08f60" bottom="#6b4630" />
    <Rocks seed={41} count={46} y={700} spread={190} color="#3b3231" shade="#231c1d" />
    <Well x={1160} y={790} scale={1.05} />
    <Jar x={1335} y={820} scale={1.05} color="#b8683a" shade="#7e4223" />
  </>
);

const HouseAtDawn = () => (
  <>
    <Sky
      stops={[
        [0, '#182238'],
        [0.45, '#4f5778'],
        [0.66, '#e39a72'],
        [1, '#f3b987'],
      ]}
    />
    <Stars seed={52} count={70} maxY={300} />
    <Halo x={760} y={620} r={420} color="#ffd59a" opacity={0.8} className="pulse" />
    <Ridge seed={33} y={620} height={120} segments={8} fill="#4a3f52" />
    <Palm x={830} y={720} scale={1.5} dark="#1d2b2b" light="#33463b" />
    <House x={960} y={730} width={470} height={300} color="#7d5647" shade="#523730" lit="#ffc777" />
    <Halo x={1143} y={650} r={240} color="#ffbf6b" opacity={0.75} className="pulse" />
    <Palm x={1500} y={750} scale={1.75} dark="#1a2627" light="#2f4238" />
    <Dunes y={728} top="#70504a" bottom="#2f2126" />
    <path d="M1092 742H1195L1290 920H1010Z" fill="#ffc777" opacity=".26" />
    <Jar x={1300} y={790} scale={1.15} color="#8a5038" shade="#582f23" />
    <Jar x={1376} y={800} scale={0.85} color="#74503f" shade="#472e25" />
  </>
);

const NoonRoom = () => (
  <>
    <Sky
      stops={[
        [0, '#8a5f43'],
        [0.7, '#a87750'],
        [1, '#a87750'],
      ]}
    />
    {repeat(60, (i) => (
      <path
        d={`M${20 + ((i * 211) % 1560)} ${120 + ((i * 83) % 520)}h${26 + (i % 5) * 12}`}
        stroke="#93663f"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    {/* Palm trunks under the roof. */}
    <path d="M-20 0H1620V70H-20Z" fill="#4a2f20" />
    {repeat(12, (i) => (
      <path d={`M${-10 + i * 140} 56h64v36h-64z`} fill="#6b4630" />
    ))}
    <path d="M900 640V300Q900 236 964 236H1106Q1170 236 1170 300V640Z" fill="#5e3c28" />
    <path d="M924 640V306Q924 260 970 260H1100Q1146 260 1146 306V640Z" fill="#fbe7b2" />
    <path d="M924 560Q1010 526 1146 552V640H924Z" fill="#dcae72" />
    <g transform="translate(1034 566) scale(.4)">
      <Palm x={0} y={0} scale={1.5} dark="#5c7a45" light="#8aa75d" />
    </g>
    <path d="M-20 640H1620V920H-20Z" fill="#7b5237" />
    <path d="M924 640H1146L1400 920H820Z" fill="#ffe6a8" opacity=".42" className="pulse" />
    <path d="M1010 716H1590L1640 860H940Z" fill="#c49a62" />
    {repeat(9, (i) => (
      <path d={`M${1000 - i * 7} ${732 + i * 15}H${1594 + i * 5}`} stroke="#a17a48" strokeWidth="4" />
    ))}
    <g transform="translate(1290 782)">
      <ellipse cy="16" rx="142" ry="26" fill="#000" opacity=".25" />
      <path d="M-136 -12Q0 74 136 -12Z" fill="#8d4f2b" />
      <ellipse cy="-12" rx="136" ry="28" fill="#b87443" />
      <ellipse cy="-12" rx="116" ry="20" fill="#6f3b20" />
      {repeat(17, (i) => (
        <ellipse
          cx={-88 + ((i * 53) % 178)}
          cy={-24 + ((i * 7) % 18)}
          rx="17"
          ry="10"
          fill={i % 3 ? '#5d2a18' : '#8a4322'}
        />
      ))}
    </g>
    <Jar x={1492} y={800} scale={1.5} color="#c27a48" shade="#824a29" />
    <g transform="translate(1400 330)">
      <path d="M0 -76V-26M-4 -78H40" stroke="#3a2114" strokeWidth="8" strokeLinecap="round" />
      <WaterSkin x={6} y={60} scale={0.85} rotate={78} />
    </g>
    <Dust seed={61} color="#fff0c4" />
  </>
);

const FarWell = () => (
  <>
    <Sky
      stops={[
        [0, '#2b2c3f'],
        [0.5, '#7d5a62'],
        [0.7, '#c98464'],
        [1, '#c98464'],
      ]}
    />
    <Halo x={1420} y={560} r={360} color="#f7b98a" opacity={0.6} />
    <Clouds y={210} color="#c79a94" opacity={0.35} seed={71} />
    <Ridge seed={72} y={610} height={170} segments={7} fill="#4c3944" />
    <Ridge seed={73} y={650} height={80} segments={10} fill="#382a34" jagged />
    <Dunes y={680} top="#6f4d45" bottom="#2c1e22" />
    <Rocks seed={74} count={30} y={740} spread={150} color="#4a363a" shade="#2a1d22" />
    <Well x={1170} y={800} scale={1.15} />
    {/* Firewood that was gathered by day. */}
    <g transform="translate(1400 836)">
      {repeat(8, (i) => (
        <path
          d={`M${-84 + (i % 3) * 10} ${-6 - Math.floor(i / 2) * 12}L${86 - (i % 2) * 14} ${-16 - Math.floor(i / 2) * 12 + (i % 3) * 7}`}
          stroke={i % 2 ? '#6b4630' : '#4b2f20'}
          strokeWidth="13"
          strokeLinecap="round"
        />
      ))}
      <path d="M-24 6Q-8 -34 4 -58M30 2Q36 -30 34 -58" stroke="#b08a5b" strokeWidth="5" fill="none" />
    </g>
    <Dust seed={75} color="#e8b590" />
  </>
);

const SeaOfTheDream = () => (
  <>
    <Sky
      stops={[
        [0, '#10243f'],
        [0.36, '#2d6680'],
        [0.56, '#f3d08a'],
        [1, '#f3d08a'],
      ]}
    />
    <Stars seed={81} count={120} maxY={330} />
    <Halo x={1180} y={500} r={560} color="#fff0b8" opacity={1} className="pulse" />
    <Clouds y={400} color="#ffe7ae" opacity={0.5} seed={82} />
    <Wave y={520} height={5} color="#4fa392" className="tide" />
    {each([880, 1010, 1150, 1290, 1420, 1540], (x, i) => (
      <Ship
        x={x}
        y={545 + (i % 2) * 14}
        scale={0.2 + (i % 3) * 0.05}
        sail="#fff3cf"
        shade="#e3bd7c"
        hull="#7a4c2b"
      />
    ))}
    <Wave y={566} height={7} color="#348a80" className="tide2" />
    <path d="M1090 560H1270L1420 920H940Z" fill="#fff0b0" opacity=".34" />
    <Wave y={650} height={10} color="#24706f" className="tide" />
    <Wave y={750} height={14} color="#18545b" className="tide2" />
    <g stroke="#fff0b8" strokeWidth="4" strokeLinecap="round" opacity=".55">
      {repeat(26, (i) => (
        <path d={`M${900 + ((i * 131) % 560)} ${600 + ((i * 47) % 280)}h${26 + (i % 4) * 16}`} />
      ))}
    </g>
  </>
);

const HouseByTheShore = () => (
  <>
    <Sky
      stops={[
        [0, '#6fa3b8'],
        [0.5, '#cfe0cf'],
        [0.62, '#f8e8c0'],
        [1, '#f8e8c0'],
      ]}
    />
    <Clouds y={140} color="#ffffff" opacity={0.6} seed={91} />
    <Clouds y={290} color="#fff7e2" opacity={0.6} seed={92} />
    <Wave y={510} height={5} color="#5aa6a4" className="tide" />
    <Wave y={580} height={8} color="#3d8b8e" className="tide2" />
    <Wave y={660} height={11} color="#2c7177" className="tide" />
    <path d="M620 920C760 800 900 726 1090 690S1460 660 1620 640V920Z" fill="#e2c08a" />
    <path
      d="M590 920C740 806 890 738 1080 702"
      fill="none"
      stroke="#f7f3e0"
      strokeWidth="12"
      className="pulse"
    />
    <Tree x={1540} y={690} scale={1.5} dark="#4d6b46" light="#7c9a5d" />
    <g transform="translate(1100 730)">
      <path d="M0 0V-240H380V0Z" fill="#d8c3a0" />
      <path d="M270 0V-240H380V0Z" fill="#ab9270" />
      {repeat(26, (i) => (
        <path
          d={`M${12 + ((i * 97) % 330)} ${-216 + ((i * 41) % 200)}h${26 + (i % 3) * 14}`}
          stroke="#b9a27e"
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <path d="M-8 -252H388V-232H-8Z" fill="#8f7857" />
      <path d="M54 0V-140H146V0Z" fill="#46362c" />
      <path d="M146 0V-140L176 -128V10Z" fill="#7b5133" />
      <path d="M196 -160h40v46h-40z" fill="#5a473a" />
    </g>
    <Jar x={1066} y={760} scale={0.95} color="#b8683a" shade="#7e4223" />
    <path
      d="M640 900C760 830 900 790 1130 764H1260C1100 806 960 860 900 920H640Z"
      fill="#cda673"
      opacity=".6"
    />
  </>
);

const FleetReady = () => (
  <>
    <Sky
      stops={[
        [0, '#3f6f8c'],
        [0.45, '#f2b98a'],
        [0.6, '#ffdca2'],
        [1, '#ffdca2'],
      ]}
    />
    <Halo x={860} y={500} r={420} color="#fff0bd" opacity={0.95} className="pulse" />
    <Clouds y={170} color="#ffe6cc" opacity={0.5} seed={101} />
    <Wave y={530} height={5} color="#4c9a94" className="tide" />
    <Ship x={780} y={556} scale={0.26} sail="#f6e6c4" shade="#d3b88d" hull="#5d3a24" />
    <Ship x={960} y={566} scale={0.34} sail="#f6e6c4" shade="#d3b88d" hull="#5d3a24" />
    <Wave y={590} height={8} color="#33807f" className="tide2" />
    <Ship x={1240} y={716} scale={1.05} sail="#fdf1d6" shade="#dcbf90" hull="#6e4126" />
    <Wave y={738} height={12} color="#226469" className="tide" />
    {/* An empty landing stage, and what was carried on board. */}
    <path d="M980 806H1620V842H940Z" fill="#8a5c38" />
    {repeat(12, (i) => (
      <path d={`M${990 + i * 54} 806l-14 36`} stroke="#5b3a22" strokeWidth="5" />
    ))}
    {each([980, 1130, 1290, 1450, 1590], (x) => (
      <path d={`M${x} 838V920`} stroke="#4b2d1a" strokeWidth="20" />
    ))}
    <Jar x={1420} y={812} scale={0.95} color="#b8683a" shade="#7e4223" />
    <Jar x={1492} y={814} scale={1.1} color="#a4583a" shade="#6d3622" />
    <WaterSkin x={1110} y={808} scale={0.62} />
    <Wave y={880} height={9} color="#174c55" className="tide2" />
  </>
);

const SaltLake = () => (
  <>
    <Sky
      stops={[
        [0, '#3a3f63'],
        [0.42, '#b9788a'],
        [0.6, '#f9c79a'],
        [1, '#f9c79a'],
      ]}
    />
    <Halo x={900} y={560} r={420} color="#ffe6bd" opacity={0.9} className="pulse" />
    <Clouds y={190} color="#f1b9ae" opacity={0.45} seed={111} />
    <Ridge seed={112} y={590} height={70} segments={7} fill="#7b5a75" />
    <path d="M-20 596H1620V920H-20Z" fill="#d99b96" />
    <path d="M-20 596H1620V680Q800 640 -20 690Z" fill="#f3c3a4" />
    <g stroke="#fff1e2" strokeWidth="5" strokeLinecap="round" opacity=".7" className="pulse">
      {repeat(30, (i) => (
        <path d={`M${40 + ((i * 197) % 1100)} ${640 + ((i * 43) % 230)}h${40 + (i % 5) * 22}`} />
      ))}
    </g>
    <path d="M1000 920C1010 800 1120 690 1290 650S1540 612 1620 606V920Z" fill="#5d5648" />
    <path d="M986 920C1000 796 1112 684 1288 644" fill="none" stroke="#fff4e6" strokeWidth="12" />
    <Tree x={1200} y={730} scale={1.05} dark="#37453a" light="#566a4a" />
    <Tree x={1330} y={700} scale={1.4} dark="#303f36" light="#4f6446" />
    <Tree x={1520} y={730} scale={1.75} dark="#2a3831" light="#475c42" />
    <path d="M1240 920Q1290 820 1420 760L1460 766Q1350 836 1330 920Z" fill="#a08d72" opacity=".7" />
  </>
);

const RisenSails = () => (
  <>
    <Sky
      stops={[
        [0, '#4d8ba0'],
        [0.5, '#c4dcc0'],
        [0.64, '#ffe9b4'],
        [1, '#ffe9b4'],
      ]}
    />
    <Halo x={1250} y={540} r={480} color="#fff7d2" opacity={1} className="pulse" />
    <circle cx="1250" cy="530" r="66" fill="#fffbe4" />
    <Clouds y={160} color="#ffffff" opacity={0.5} seed={121} />
    <Wave y={560} height={6} color="#4a9b92" className="tide" />
    <Ship x={1250} y={580} scale={0.3} sail="#fdf1d6" shade="#dcbf90" hull="#6e4126" />
    <Wave y={596} height={7} color="#337f7e" className="tide2" />
    <path d="M1200 590H1300L1370 760H1120Z" fill="#fff4c4" opacity=".4" />
    <Wave y={670} height={10} color="#266c70" className="tide" />
    {/* The house again, with a lamp left burning in its window. */}
    <path d="M860 920C960 830 1140 800 1620 770V920Z" fill="#c9a877" />
    <path d="M1380 920V640H1620V920Z" fill="#8c755c" />
    <path d="M1368 626H1620V650H1368Z" fill="#5e4d3c" />
    <path d="M1440 716h84v96h-84z" fill="#3a2a20" />
    <Halo x={1482} y={770} r={110} color="#ffc777" opacity={0.7} className="pulse" />
    <path d="M1460 800Q1482 778 1504 800L1496 812H1468Z" fill="#c07a3b" />
    <Flame x={1482} y={796} scale={0.36} />
  </>
);

export const scenes = {
  '1.0': Oasis,
  '2.0': HouseAtDawn,
  '3.0': NoonRoom,
  '3.3': FarWell,
  '4.0': SeaOfTheDream,
  '5.0': HouseByTheShore,
  '5.4': FleetReady,
  '5.10': SaltLake,
  '5.12': RisenSails,
};
