import type { ReactNode } from 'react';
import { each, random, repeat, round } from './helpers.tsx';
import { Clouds, Dunes, Halo, Ridge, Sky, Stars } from './primitives.tsx';
import type { Stop } from './gradients.tsx';

type Pair = readonly [string, string];
type LandLight = {
  sky: readonly [string, string, string];
  glow: string;
  hills: Pair;
  ground: Pair;
  cloud: string;
};

const LAND = {
  dawn: {
    sky: ['#3b4f74', '#d79a86', '#ffd9a0'],
    glow: '#fff0c4',
    hills: ['#8f6f7a', '#6a4f5c'],
    ground: ['#b98a62', '#6a4632'],
    cloud: '#ffe3cf',
  },
  noon: {
    sky: ['#6fa9bd', '#d9e4c8', '#f6e6bd'],
    glow: '#fffbe6',
    hills: ['#c5a283', '#a98266'],
    ground: ['#dcb27c', '#9c6a42'],
    cloud: '#ffffff',
  },
  dusk: {
    sky: ['#3a2b4c', '#b4606a', '#f6a96f'],
    glow: '#ffd9a0',
    hills: ['#704459', '#4f3147'],
    ground: ['#8a5548', '#3a2229'],
    cloud: '#f0a99a',
  },
  gold: {
    sky: ['#5a2f2a', '#c4673a', '#ffc46e'],
    glow: '#ffe2a0',
    hills: ['#a3512c', '#74351f'],
    ground: ['#b8622f', '#45200f'],
    cloud: '#f7b271',
  },
  night: {
    sky: ['#0e1a30', '#263c58', '#5a6b80'],
    glow: '#dfe9f2',
    hills: ['#2f4058', '#212d40'],
    ground: ['#3d4452', '#171a24'],
    cloud: '#7f93a8',
  },
  storm: {
    sky: ['#3a4650', '#76848a', '#b5b5a6'],
    glow: '#e4e2d0',
    hills: ['#5f6b70', '#475156'],
    ground: ['#83755f', '#3a332d'],
    cloud: '#2f3940',
  },
} satisfies Record<string, LandLight>;

/** The open country: sky, light, hills and ground. The same seed always gives the same hills. */
export const Land = ({
  light,
  seed,
  sun = [1130, 500],
  hills = 'soft',
  ground = 660,
  children,
}: {
  light: keyof typeof LAND;
  seed: number;
  /** Where the light comes from. */
  sun?: readonly [number, number];
  hills?: 'soft' | 'rocky' | 'none';
  /** Height of the ground. A larger number is lower. */
  ground?: number;
  /** What stands on the ground's far edge. The ground covers its foot. */
  children?: ReactNode;
}) => {
  const p: LandLight = LAND[light];
  const stops: Stop[] = [
    [0, p.sky[0]],
    [0.5, p.sky[1]],
    [0.74, p.sky[2]],
    [1, p.sky[2]],
  ];
  const night = light === 'night';
  return (
    <>
      <Sky stops={stops} />
      {night && <Stars seed={seed} count={130} maxY={470} />}
      <Halo
        x={sun[0]}
        y={sun[1]}
        r={night ? 260 : 430}
        color={p.glow}
        opacity={night ? 0.5 : 0.9}
        className="pulse"
      />
      {night && <circle cx={sun[0]} cy={sun[1]} r="38" fill="#f6f1dc" />}
      <Clouds y={night ? 330 : 170} color={p.cloud} opacity={night ? 0.16 : 0.42} seed={seed + 1} />
      {light === 'storm' && <Clouds y={70} color="#2b343a" opacity={0.6} seed={seed + 5} />}
      {hills !== 'none' && (
        <>
          <Ridge
            seed={seed + 2}
            y={ground - 50}
            height={hills === 'rocky' ? 210 : 120}
            segments={hills === 'rocky' ? 9 : 7}
            fill={p.hills[0]}
            jagged={hills === 'rocky'}
          />
          <Ridge
            seed={seed + 3}
            y={ground - 8}
            height={hills === 'rocky' ? 110 : 62}
            segments={11}
            fill={p.hills[1]}
            jagged
          />
        </>
      )}
      {children}
      <Dunes y={ground} top={p.ground[0]} bottom={p.ground[1]} flip={seed % 2 === 0} />
    </>
  );
};

const ROOM = {
  day: {
    wall: '#b98a5e',
    line: '#a2764b',
    beam: '#4a2f20',
    end: '#6b4630',
    floor: '#8a5c3c',
    out: '#fbe7b2',
    frame: '#5e3c28',
  },
  lamp: {
    wall: '#7a4f38',
    line: '#8b5d43',
    beam: '#2e1c14',
    end: '#452b1d',
    floor: '#553424',
    out: '#2a3350',
    frame: '#3c2418',
  },
  night: {
    wall: '#40394a',
    line: '#4d4557',
    beam: '#1d1823',
    end: '#2b2431',
    floor: '#2b2532',
    out: '#7f97b3',
    frame: '#241d2a',
  },
} as const;

/** A mud-brick room under palm beams. Light falls through its door or window. */
export const Room = ({
  light,
  seed,
  door,
  window,
  children,
}: {
  light: keyof typeof ROOM;
  seed: number;
  /** Middle of an open door. */
  door?: number;
  /** Middle of a window. */
  window?: number;
  children?: ReactNode;
}) => {
  const p = ROOM[light];
  const r = random(seed);
  const beam = light === 'lamp' ? 0.12 : 0.4;
  return (
    <>
      <path d="M-20 0H1620V920H-20Z" fill={p.wall} />
      {repeat(56, () => (
        <path
          d={`M${round(r() * 1560)} ${round(120 + r() * 500)}h${round(26 + r() * 44)}`}
          stroke={p.line}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <path d="M-20 0H1620V70H-20Z" fill={p.beam} />
      {repeat(12, (i) => (
        <path d={`M${-10 + i * 140} 56h64v36h-64z`} fill={p.end} />
      ))}
      <path d="M-20 640H1620V920H-20Z" fill={p.floor} />
      <path d="M-20 640H1620V652H-20Z" fill="#000" opacity=".18" />
      {door !== undefined && (
        <g transform={`translate(${door} 0)`}>
          <path d="M-134 640V300Q-134 236 -70 236H70Q134 236 134 300V640Z" fill={p.frame} />
          <path d="M-110 640V306Q-110 260 -64 260H64Q110 260 110 306V640Z" fill={p.out} />
          <path className="pulse" d="M-110 640H110L330 920H-200Z" fill={p.out} opacity={beam} />
        </g>
      )}
      {window !== undefined && (
        <g transform={`translate(${window} 0)`}>
          <path d="M-76 226H76V404H-76Z" fill={p.frame} />
          <path d="M-60 242H60V390H-60Z" fill={p.out} />
          <path d="M-20 242V390M20 242V390" stroke={p.frame} strokeWidth="8" />
          <path className="pulse" d="M-60 390L-330 860H-60L60 390Z" fill={p.out} opacity={beam * 0.55} />
        </g>
      )}
      {children}
    </>
  );
};

/** The Prophet's mosque as it was first built: mud brick, palm trunks and a roof of palm leaves. It is always empty. */
export const FirstMosque = ({ light, seed }: { light: 'day' | 'dawn' | 'night'; seed: number }) => {
  const p = {
    day: {
      wall: '#c69764',
      line: '#a27445',
      out: '#ffeec2',
      floor: '#b5834f',
      trunk: '#8a5a36',
      dark: '#4a2a18',
      leaf: '#5f6d38',
      beam: '#fff0bd',
    },
    dawn: {
      wall: '#a3757a',
      line: '#8d6269',
      out: '#ffd3a4',
      floor: '#8a6258',
      trunk: '#6a4538',
      dark: '#3a231f',
      leaf: '#46513a',
      beam: '#ffd9ae',
    },
    night: {
      wall: '#4a4356',
      line: '#3c3648',
      out: '#22304c',
      floor: '#35303f',
      trunk: '#4c3830',
      dark: '#241a1c',
      leaf: '#2c382f',
      beam: '#ffc777',
    },
  }[light];
  const r = random(seed);
  return (
    <>
      <path d="M-20 0H1620V920H-20Z" fill={p.wall} />
      {repeat(48, () => (
        <path d={`M${round(r() * 1560)} ${round(270 + r() * 350)}h56`} stroke={p.line} strokeWidth="4" />
      ))}
      <path d="M1080 640V430C1080 350 1220 350 1220 430V640Z" fill={p.out} />
      <path d="M-20 640H1620V920H-20Z" fill={p.floor} />
      <path className="pulse" d="M1080 640H1220L1420 920H930Z" fill={p.beam} opacity=".32" />
      {each([700, 890, 1290, 1480], (x, i) => (
        <g>
          <path d={`M${x} ${i % 3 ? 690 : 740}V180H${x + 42}V${i % 3 ? 690 : 740}Z`} fill={p.trunk} />
          <path d={`M${x + 26} ${i % 3 ? 690 : 740}V180H${x + 42}V${i % 3 ? 690 : 740}Z`} fill={p.dark} />
          {repeat(14, (n) => (
            <path
              d={`M${x} ${220 + n * 34}q20 12 42 -4`}
              fill="none"
              stroke={p.dark}
              strokeWidth="4"
              opacity=".6"
            />
          ))}
        </g>
      ))}
      <path d="M-20 -20H1620V190H-20Z" fill={p.dark} />
      {repeat(64, (i) => (
        <path
          d={`M${i * 26 - 20} 170q${10 + (i % 5) * 4} ${30 + ((i * 13) % 34)} ${i % 2 ? 26 : -8} ${62 + ((i * 17) % 40)}q-22 -34 -30 -${54 + (i % 3) * 9}z`}
          fill={p.leaf}
          opacity={i % 3 ? 1 : 0.75}
        />
      ))}
    </>
  );
};

const HALL = {
  day: {
    wall: '#c79a68',
    line: '#ad7f50',
    trim: '#8c5f3a',
    deep: '#6f472c',
    floor: '#b58553',
    out: ['#8fbcc0', '#f8e6b8'],
    beam: '#fff0c0',
  },
  dusk: {
    wall: '#7d5348',
    line: '#6a443c',
    trim: '#573530',
    deep: '#3a2325',
    floor: '#60403a',
    out: ['#4a3a5c', '#f0a070'],
    beam: '#ffc48c',
  },
  dawn: {
    wall: '#a98078',
    line: '#93695f',
    trim: '#78524c',
    deep: '#573a3a',
    floor: '#916a5d',
    out: ['#7f93b0', '#ffdca8'],
    beam: '#ffe2b4',
  },
} as const;

/** A teaching hall of baked brick with pointed arches, open to a courtyard. It is always empty. */
export const Hall = ({
  light,
  seed,
  children,
}: {
  light: keyof typeof HALL;
  seed: number;
  /** What stands in the courtyard, behind the arches. */
  children?: ReactNode;
}) => {
  const p = HALL[light];
  const r = random(seed);
  const arch = (x: number, half: number, top: number) =>
    `M${x - half} 640V${top + half}Q${x - half} ${top + half * 0.35} ${x} ${top}Q${x + half} ${top + half * 0.35} ${x + half} ${top + half}V640Z`;
  const arches = [
    [520, 120, 270],
    [840, 120, 270],
    [1180, 160, 190],
    [1520, 120, 270],
  ] as const;
  const holes = arches.map(([x, half, top]) => arch(x, half, top)).join('');
  return (
    <>
      <Sky
        stops={[
          [0, p.out[0]],
          [0.62, p.out[1]],
          [1, p.out[1]],
        ]}
      />
      <Halo x={1180} y={470} r={300} color={p.beam} opacity={0.8} className="pulse" />
      {children}
      <path d={`M-20 0H1620V660H-20Z${holes}`} fill={p.wall} fillRule="evenodd" />
      {repeat(70, () => {
        const x = round(r() * 1560);
        const y = round(90 + r() * 90);
        return <path d={`M${x} ${y}h${round(20 + r() * 26)}`} stroke={p.line} strokeWidth="5" />;
      })}
      {repeat(12, (i) => (
        <path d={`M${20 + (i % 3) * 110} ${240 + i * 32}h54`} stroke={p.line} strokeWidth="5" />
      ))}
      {each(arches, ([x, half, top]) => (
        <>
          <path d={arch(x, half + 9, top - 12)} fill="none" stroke={p.trim} strokeWidth="18" />
          <path
            d={`M${x + half - 24} 640V${top + half + 30}Q${x + half - 20} ${top + half * 0.6} ${x + 10} ${top + 14}Q${x + half} ${top + half * 0.35} ${x + half} ${top + half}V640Z`}
            fill={p.deep}
            opacity=".55"
          />
        </>
      ))}
      <path d="M-20 0H1620V64H-20Z" fill={p.deep} />
      {repeat(27, (i) => (
        <path d={`M${i * 62 - 20} 64h40l-20 26z`} fill={p.trim} />
      ))}
      <path d="M-20 640H1620V920H-20Z" fill={p.floor} />
      <path d="M-20 640H1620V654H-20Z" fill="#000" opacity=".2" />
      <path className="pulse" d="M1020 640H1340L1500 920H820Z" fill={p.beam} opacity=".34" />
    </>
  );
};
