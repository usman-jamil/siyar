import type { ReactNode } from 'react';
import { each, repeat } from './helpers.tsx';
import { Flame, Halo } from './primitives.tsx';

/** Things that lie, stand or hang in the pictures inside the stories. Each is drawn upwards from its own foot. */
type Place = { x: number; y: number; s?: number; r?: number };

const At = ({ x, y, s = 1, r = 0, children }: Place & { children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>
);
const Shade = ({ rx, ry = 12 }: { rx: number; ry?: number }) => (
  <ellipse cy="4" rx={rx} ry={ry} opacity=".28" />
);

export const Well = ({ x, y, scale }: { x: number; y: number; scale: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cy="6" rx="150" ry="26" fill="#000" opacity=".25" />
    <path d="M-120 -70V0Q0 46 120 0V-70Z" fill="#7d6a5c" />
    <path d="M40 -52Q96 -58 120 -70V0Q90 22 40 30Z" fill="#57483e" />
    <ellipse cy="-70" rx="120" ry="30" fill="#9b8674" />
    <ellipse cy="-70" rx="88" ry="20" fill="#15191c" />
    {each([-34, -4], (row) =>
      repeat(6, (i) => (
        <path
          d={`M${-104 + i * 40 + (row === -4 ? 16 : 0)} ${row}q14 8 30 8`}
          stroke="#4a3c33"
          strokeWidth="4"
          fill="none"
        />
      )),
    )}
    <path
      d="M-104 -60V-226M104 -60V-226M-122 -218H122"
      stroke="#4b2d1a"
      strokeWidth="13"
      strokeLinecap="round"
    />
    <path d="M10 -216V-108" stroke="#c9a878" strokeWidth="4" />
    <path d="M-12 -110H32L26 -76H-6Z" fill="#7a4526" />
  </g>
);

/** Broad crowns, unlike the palms of Madinah. */
export const Tree = ({
  x,
  y,
  scale,
  dark,
  light,
}: {
  x: number;
  y: number;
  scale: number;
  dark: string;
  light: string;
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-9 0Q-4 -60 -14 -110L4 -84L20 -118Q10 -60 12 0Z" fill="#3b2a20" />
    <g className="sway">
      <path
        d="M-92 -96C-112 -140 -74 -176 -40 -170C-26 -214 40 -214 52 -174C94 -176 112 -128 84 -98C40 -76 -50 -76 -92 -96Z"
        fill={dark}
      />
      <path
        d="M-70 -128C-74 -156 -44 -166 -26 -156C-12 -192 34 -190 40 -160C10 -150 -30 -150 -70 -128Z"
        fill={light}
      />
    </g>
  </g>
);

/** A clay oil lamp with its flame. */
export const Lamp = ({ x, y, s = 1, glow = 230 }: Place & { glow?: number }) => (
  <>
    <Halo x={x} y={y - 40 * s} r={glow} color="#ffbf6b" opacity={0.8} className="pulse" />
    <At x={x} y={y} s={s}>
      <Shade rx={44} ry={8} />
      <path d="M-40 -16Q-34 2 -8 2H14Q34 0 56 -22Q34 -26 20 -24Q-8 -32 -40 -16Z" fill="#a4623a" />
      <path d="M-40 -16Q-8 -6 24 -14T56 -22Q34 0 14 2H-8Q-34 2 -40 -16Z" fill="#74401f" />
    </At>
    <Flame x={x + 50 * s} y={y - 20 * s} scale={0.36 * s} />
  </>
);

export const Mat = ({
  x,
  y,
  s = 1,
  color = '#c49a62',
  stripe = '#a17a48',
}: Place & { color?: string; stripe?: string }) => (
  <At x={x} y={y} s={s}>
    <path d="M-270 -60H270L330 60H-330Z" fill={color} />
    {repeat(7, (i) => (
      <path d={`M${-276 - i * 8} ${-46 + i * 16}H${276 + i * 8}`} stroke={stripe} strokeWidth="4" />
    ))}
  </At>
);

export const Bowl = ({ x, y, s = 1, food = '#6b2f1a' }: Place & { food?: string }) => (
  <At x={x} y={y} s={s}>
    <Shade rx={92} />
    <path d="M-92 -52Q-80 2 -26 4H26Q80 2 92 -52Z" fill="#8d4f2b" />
    <path d="M20 -34Q70 -36 92 -52Q80 2 26 4H4Q30 -8 20 -34Z" fill="#6b381c" />
    <ellipse cy="-52" rx="92" ry="20" fill="#b87443" />
    <ellipse cy="-52" rx="76" ry="14" fill={food} />
  </At>
);

export const Dates = ({ x, y, s = 1 }: Place) => (
  <>
    <Bowl x={x} y={y} s={s} />
    <At x={x} y={y - 54 * s} s={s}>
      {repeat(13, (i) => (
        <ellipse
          cx={-56 + ((i * 37) % 114)}
          cy={-4 - ((i * 5) % 14)}
          rx="15"
          ry="9"
          fill={i % 3 ? '#5d2a18' : '#8a4322'}
        />
      ))}
    </At>
  </>
);

export const Loaves = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    {each(
      [
        [-74, 0],
        [70, 2],
        [-4, -18],
        [6, -40],
      ],
      ([lx, ly]) => (
        <g transform={`translate(${lx} ${ly})`}>
          <ellipse cy="4" rx="66" ry="19" fill="#54301a" opacity=".5" />
          <ellipse rx="64" ry="19" fill="#a8642c" />
          <ellipse cy="-6" rx="61" ry="17" fill="#e0a45a" />
          <path d="M-26 -8h12M4 -12h12M20 -2h10" stroke="#99581f" strokeWidth="4" strokeLinecap="round" />
        </g>
      ),
    )}
  </At>
);

export const Sack = ({
  x,
  y,
  s = 1,
  color = '#b99466',
  shade = '#8a6a44',
}: Place & { color?: string; shade?: string }) => (
  <At x={x} y={y} s={s}>
    <Shade rx={92} />
    <path d="M-78 0C-100 -60 -62 -118 -20 -130H20C62 -118 100 -60 78 0Z" fill={color} />
    <path d="M20 -130C62 -118 100 -60 78 0H22C60 -50 44 -100 4 -128Z" fill={shade} />
    <path d="M-28 -128Q-40 -158 -20 -164L0 -152L22 -166Q40 -156 28 -128Z" fill={color} />
    <path d="M-30 -130H30" stroke="#6b3a20" strokeWidth="9" strokeLinecap="round" />
  </At>
);

/** Cloth in rolls, as a merchant stacks it. */
export const Bolts = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={190} />
    {each(
      [
        [-124, 0, '#a8463a'],
        [-42, 0, '#d9b36c'],
        [40, 0, '#3f7f8a'],
        [122, 0, '#7a4a6a'],
        [-84, -56, '#e4d3b0'],
        [0, -56, '#5b7b4c'],
        [82, -56, '#b8713a'],
        [-42, -112, '#466a94'],
        [42, -112, '#c98a8a'],
      ] as const,
      ([bx, by, color]) => (
        <g transform={`translate(${bx} ${by - 30})`}>
          <circle r="37" fill={color} />
          <path
            d="M0 0m-23 0a23 23 0 1 1 23 23M0 0m-10 0a10 10 0 1 1 10 10"
            fill="none"
            stroke="#000"
            strokeOpacity=".28"
            strokeWidth="6"
          />
        </g>
      ),
    )}
  </At>
);

/** One folded piece of cloth. */
export const Folded = ({
  x,
  y,
  s = 1,
  color = '#d9c3a0',
  shade = '#ab9270',
  band,
}: Place & { color?: string; shade?: string; band?: string }) => (
  <At x={x} y={y} s={s}>
    <Shade rx={128} />
    {repeat(4, (i) => (
      <path
        d={`M-118 ${-i * 18}Q-134 ${-9 - i * 18} -118 ${-18 - i * 18}H112Q126 ${-9 - i * 18} 112 ${-i * 18}Z`}
        fill={i % 2 ? color : shade}
      />
    ))}
    <path d="M-118 -72L-84 -98H142L112 -72Z" fill={color} />
    {band && <path d="M-40 -72L-8 -98H30L-2 -72V0H-40Z" fill={band} opacity=".85" />}
  </At>
);

export const Rope = ({ x, y, s = 1, loose }: Place & { loose?: boolean }) => (
  <At x={x} y={y} s={s}>
    {repeat(3, (i) => (
      <ellipse
        cy={-6 - i * 10}
        rx={62 - i * 5}
        ry={17}
        fill="none"
        stroke={i % 2 ? '#a88552' : '#c9a66d'}
        strokeWidth="12"
      />
    ))}
    {loose && (
      <path
        d="M54 -8Q130 34 190 0T320 10"
        fill="none"
        stroke="#c9a66d"
        strokeWidth="12"
        strokeLinecap="round"
      />
    )}
  </At>
);

/** A wooden riding saddle with its blanket and girth. It is always empty. */
export const Saddle = ({ x, y, s = 1, color = '#a8463a' }: Place & { color?: string }) => (
  <At x={x} y={y} s={s}>
    <Shade rx={140} />
    <path
      d="M-130 0Q-128 -74 -84 -92H84Q128 -74 130 0L92 -6L80 2L40 -6L10 2L-30 -6L-60 2L-96 -6Z"
      fill={color}
    />
    <path d="M-122 -30Q0 -56 122 -30" fill="none" stroke="#f0cf97" strokeWidth="8" strokeDasharray="16 12" />
    <path
      d="M-92 -88Q-104 -150 -78 -168Q-60 -164 -58 -128Q0 -96 54 -128Q56 -170 78 -176Q102 -152 92 -88Q0 -58 -92 -88Z"
      fill="#6b3d22"
    />
    <path d="M-58 -128Q0 -96 54 -128Q60 -108 52 -92Q0 -76 -56 -92Q-62 -110 -58 -128Z" fill="#8f5a34" />
    <path d="M-20 -84V-14M20 -84V-14" stroke="#3a2114" strokeWidth="8" />
  </At>
);

export const Chest = ({ x, y, s = 1, open }: Place & { open?: boolean }) => (
  <At x={x} y={y} s={s}>
    <Shade rx={140} />
    {open && <path d="M-124 -96L-108 -190H140L124 -96Z" fill="#5b3420" />}
    <path d="M-124 0V-96H124V0Z" fill="#8a5630" />
    <path d="M70 0V-96H124V0Z" fill="#633a1f" />
    {open ? (
      <path d="M-124 -96H124L112 -84H-112Z" fill="#1d100a" />
    ) : (
      <path d="M-130 -96Q-124 -136 -96 -138H96Q124 -136 130 -96Z" fill="#a06a3e" />
    )}
    <path d="M-124 -52H124M-70 0V-96M70 0V-96" stroke="#c9974f" strokeWidth="7" />
    <path d="M-14 -66H14V-36H-14Z" fill="#c9974f" />
  </At>
);

export const Coins = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <path d="M-250 20Q-120 -26 30 -20T250 14Q150 54 0 50T-250 20Z" fill="#e8dcc0" />
    <path d="M-250 20Q-120 34 0 32T250 14Q150 54 0 50T-250 20Z" fill="#bfae8a" />
    {repeat(64, (i) => {
      const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2);
      const place = i - (row * (row + 1)) / 2;
      return (
        <ellipse
          cx={(place - row / 2) * 27 + ((i * 7) % 9)}
          cy={-94 + row * 11}
          rx="17"
          ry="9"
          fill={['#f3c94f', '#e0ac35', '#ffdf7d'][i % 3]}
          stroke="#a8741f"
          strokeWidth="2"
        />
      );
    })}
  </At>
);

/** Written lines are only hinted at, because the picture is mirrored in Urdu. */
export const Page = ({
  x,
  y,
  s = 1,
  r = 0,
  lines = 6,
  color = '#efdfb8',
}: Place & { lines?: number; color?: string }) => (
  <At x={x} y={y} s={s} r={r}>
    <path d="M-104 6L-70 -84Q10 -96 96 -82L112 8Q0 -6 -104 6Z" fill="#000" opacity=".22" />
    <path d="M-108 0L-74 -90Q10 -102 92 -88L108 2Q0 -12 -108 0Z" fill={color} />
    <path d="M-108 0L-104 -10Q0 -22 106 -8L108 2Q0 -12 -108 0Z" fill="#c8ae82" />
    {repeat(lines, (i) => (
      <path
        d={`M${-66 - i * 4} ${-76 + i * 11}q70 -8 ${138 + i * 5} 0`}
        fill="none"
        stroke="#6b4a3a"
        strokeWidth="3"
        strokeDasharray={`${34 + i * 5} 7 22 6`}
      />
    ))}
  </At>
);

export const Ink = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={34} ry={7} />
    <path d="M-28 0V-34H28V0Q0 12 -28 0Z" fill="#8a4a35" />
    <ellipse cy="-34" rx="28" ry="9" fill="#150b14" />
  </At>
);

export const Pen = ({ x, y, s = 1, r = 0 }: Place) => (
  <At x={x} y={y} s={s} r={r}>
    <path d="M0 0L14 -8H168V8H14Z" fill="#c18a4c" />
    <path d="M14 0H168V8H14Z" fill="#8d5f2f" />
    <path d="M0 0L14 -8V8Z" fill="#1a0c12" />
  </At>
);

/** The Quran, open on a wooden stand. */
export const BookStand = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={120} />
    <path d="M-96 0L60 -124L82 -112L-66 4Z" fill="#6b3d22" />
    <path d="M96 0L-60 -124L-82 -112L66 4Z" fill="#8f5a34" />
    <path
      d="M-136 -158Q-66 -176 0 -132Q66 -176 136 -158L124 -110Q60 -128 0 -88Q-60 -128 -124 -110Z"
      fill="#7a2f2a"
    />
    <path d="M-128 -168Q-62 -184 0 -140V-98Q-60 -136 -118 -120Z" fill="#f7ecd0" />
    <path d="M128 -168Q62 -184 0 -140V-98Q60 -136 118 -120Z" fill="#e6d5ad" />
    {repeat(3, (i) => (
      <>
        <path
          d={`M${-112 + i * 3} ${-156 + i * 12}Q-60 ${-166 + i * 12} -16 ${-136 + i * 12}`}
          fill="none"
          stroke="#6b4a3a"
          strokeWidth="3"
          strokeDasharray="18 5"
        />
        <path
          d={`M${112 - i * 3} ${-156 + i * 12}Q60 ${-166 + i * 12} 16 ${-136 + i * 12}`}
          fill="none"
          stroke="#6b4a3a"
          strokeWidth="3"
          strokeDasharray="18 5"
        />
      </>
    ))}
  </At>
);

export const Books = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={110} />
    {each(['#7a2f2a', '#3f6a6a', '#8a5a2c', '#4d3f66'] as const, (color, i) => (
      <g transform={`translate(${(i % 2) * 12 - 6} ${-i * 32})`}>
        <path d="M-96 0V-28H96V0Z" fill={color} />
        <path d="M-88 -5V-23H96V-5Z" fill="#efdfb8" />
        <path d="M-96 0V-28H-78V0Z" fill={color} />
        <path d="M-100 -28H98V-32H-100ZM-100 2H98V-3H-100Z" fill={color} />
      </g>
    ))}
  </At>
);

/** Palm stalks, thin white stones and parchment: what the Quran was first collected from. */
export const FirstPages = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    {repeat(6, (i) => (
      <path
        d={`M${-230 + i * 13} ${-6 - i * 9}L${-20 + i * 16} ${-40 - i * 13}`}
        stroke={i % 2 ? '#b98f55' : '#8f6a39'}
        strokeWidth="13"
        strokeLinecap="round"
      />
    ))}
    {each(
      [
        [60, 0, 1],
        [138, -6, 0.86],
        [100, -26, 0.8],
      ] as const,
      ([sx, sy, k]) => (
        <g transform={`translate(${sx} ${sy}) scale(${k})`}>
          <path d="M-52 0L-40 -26L18 -34L54 -12L42 6L-20 12Z" fill="#f4f0e4" />
          <path d="M-52 0L-20 12L42 6L54 -12L46 14L-18 22Z" fill="#b9b2a0" />
          <path d="M-28 -10l50 -10M-20 -1l48 -9" stroke="#6b4a3a" strokeWidth="3" strokeDasharray="14 5" />
        </g>
      ),
    )}
  </At>
);

export const Banner = ({
  x,
  y,
  s = 1,
  color = '#f3ead6',
  shade = '#c9b993',
}: Place & { color?: string; shade?: string }) => (
  <At x={x} y={y} s={s}>
    <Shade rx={34} ry={7} />
    <path d="M-5 0V-420H5V0Z" fill="#3a2114" />
    <path d="M-9 -418L0 -452L9 -418Z" fill="#c9c1b2" />
    <g className="wave">
      <path d="M5 -410Q70 -432 130 -408T250 -414L224 -350L250 -290Q190 -276 130 -292T5 -290Z" fill={color} />
      <path d="M130 -408Q190 -384 250 -414L224 -350L250 -290Q190 -276 130 -292Z" fill={shade} />
    </g>
  </At>
);

export const Lances = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    {each([-26, -13, 0, 13, 26], (a) => (
      <g transform={`rotate(${a})`}>
        <path d="M-4 0V-300H4V0Z" fill="#6b4630" />
        <path d="M-10 -298L0 -344L10 -298Z" fill="#c9c1b2" />
      </g>
    ))}
    <path d="M-34 -132Q0 -116 34 -132" fill="none" stroke="#c9a66d" strokeWidth="10" />
  </At>
);

/** A coat of mail, folded square, so that it is never taken for a person. */
export const Mail = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={140} />
    <path d="M-126 0V-34H126V0Z" fill="#5d636a" />
    <path d="M-126 -36V-70H126V-36Z" fill="#70767d" />
    <path d="M-126 -72L-92 -112H156L126 -72Z" fill="#8d949a" />
    <path d="M126 0V-72L156 -112V-34Z" fill="#474c53" />
    {repeat(5, (row) =>
      repeat(12, (i) => (
        <path
          d={`M${-118 + i * 20 + (row % 2) * 6} ${-12 - row * 13}q6 8 12 0`}
          fill="none"
          stroke="#cfd4d8"
          strokeOpacity=".55"
          strokeWidth="3"
        />
      )),
    )}
    {repeat(3, (row) =>
      repeat(11, (i) => (
        <path
          d={`M${-104 + i * 21 + row * 10} ${-80 - row * 11}q6 6 12 0`}
          fill="none"
          stroke="#e6eaec"
          strokeOpacity=".7"
          strokeWidth="3"
        />
      )),
    )}
    <path d="M-14 -72L20 -112H52L18 -72Z" fill="#b98545" />
    <path d="M-14 0V-72H18V0Z" fill="#8a5f2c" />
  </At>
);

export const Helmet = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={66} />
    <path d="M-60 0Q-62 -78 0 -104Q62 -78 60 0Z" fill="#9aa0a5" />
    <path d="M0 -104Q62 -78 60 0H22Q36 -60 0 -104Z" fill="#6b7177" />
    <path d="M-66 4V-12H66V4Z" fill="#b98545" />
    <path d="M-5 -100L0 -130L5 -100Z" fill="#b98545" />
  </At>
);

export const Bandages = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={150} />
    {each(
      [
        [-70, 0, 1],
        [16, 4, 0.86],
        [-28, -50, 0.8],
      ] as const,
      ([bx, by, k]) => (
        <g transform={`translate(${bx} ${by}) scale(${k})`}>
          <circle cy="-34" r="38" fill="#f7ecd4" />
          <path
            d="M-24 -34a24 24 0 1 1 24 24M-12 -34a12 12 0 1 1 12 12"
            fill="none"
            stroke="#cdb892"
            strokeWidth="5"
          />
        </g>
      ),
    )}
    <path d="M10 4H176L156 -12L96 -14L60 -30Z" fill="#efe1c4" />
  </At>
);

export const Mortar = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={80} />
    <path d="M12 -70L70 -156" stroke="#c9c3ae" strokeWidth="18" strokeLinecap="round" />
    <path d="M-72 -72Q-72 -4 -32 0H32Q72 -4 72 -72Z" fill="#8d8b7c" />
    <path d="M26 -62Q56 -62 72 -72Q72 -4 32 0H8Q36 -20 26 -62Z" fill="#65645a" />
    <ellipse cy="-72" rx="72" ry="16" fill="#a9a797" />
    <ellipse cy="-72" rx="56" ry="11" fill="#54715a" />
  </At>
);

export const Herbs = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    {repeat(9, (i) => (
      <g transform={`rotate(${-34 + i * 8.5})`}>
        <path d="M0 0Q4 -50 0 -104" fill="none" stroke="#55703f" strokeWidth="5" />
        <path
          d="M0 -44q18 -12 26 -30q-22 2 -26 30M0 -66q-18 -12 -26 -30q22 2 26 30M0 -100q-12 -14 0 -34q12 20 0 34"
          fill={i % 2 ? '#7d9a55' : '#5f7f45'}
        />
      </g>
    ))}
    <path d="M-16 -18Q0 -8 16 -18" stroke="#c9a66d" strokeWidth="9" fill="none" />
  </At>
);

/** A stone hand-mill, with flour around it. */
export const HandMill = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <ellipse cy="6" rx="190" ry="34" fill="#efe1c4" opacity=".8" />
    <path d="M-130 -40V-6Q0 40 130 -6V-40Z" fill="#7f7568" />
    <ellipse cy="-40" rx="130" ry="32" fill="#a1978a" />
    <path d="M-112 -84V-48Q0 -8 112 -48V-84Z" fill="#8c8274" />
    <path d="M40 -60Q90 -66 112 -84V-48Q80 -32 40 -28Z" fill="#665d51" />
    <ellipse cy="-84" rx="112" ry="27" fill="#b8ae9f" />
    <ellipse cy="-84" rx="22" ry="7" fill="#3a332b" />
    <path d="M78 -86V-168" stroke="#6b4630" strokeWidth="17" strokeLinecap="round" />
  </At>
);

/** A low bed of palm rope. The cover is folded at its foot and the bed is bare, so that nobody seems to lie in it. */
export const Bed = ({
  x,
  y,
  s = 1,
  cover = '#4f7a55',
  shade = '#355a40',
}: Place & { cover?: string; shade?: string }) => (
  <At x={x} y={y} s={s}>
    <Shade rx={270} ry={18} />
    <path d="M-250 0V-86H-230V0ZM230 0V-86H250V0Z" fill="#4b2d1a" />
    <path d="M-250 -46H250V-28H-250Z" fill="#6b4630" />
    {repeat(16, (i) => (
      <path d={`M${-226 + i * 30} -46l15 18l15 -18`} fill="none" stroke="#c9a66d" strokeWidth="4" />
    ))}
    <path d="M-236 -60H236V-46H-236Z" fill="#cdb68e" />
    {repeat(11, (i) => (
      <path d={`M${-80 + i * 30} -60v14`} stroke="#a88c62" strokeWidth="4" />
    ))}
    <path d="M-222 -60V-104H-112V-60Z" fill={cover} />
    <path d="M-222 -74H-112M-222 -89H-112" stroke={shade} strokeWidth="5" />
    <path d="M-204 -104H-136V-14L-158 -22L-180 -12L-204 -20Z" fill={cover} />
    <path d="M-158 -104H-136V-14L-158 -22Z" fill={shade} />
  </At>
);

/** A cloak spread flat on the ground, with a fringe. Nothing is under it. */
export const Cloak = ({
  x,
  y,
  s = 1,
  color = '#8d7a5c',
  shade = '#66563f',
}: Place & { color?: string; shade?: string }) => (
  <At x={x} y={y} s={s}>
    <path d="M-170 -62L160 -70L236 22L-226 34Z" fill="#000" opacity=".2" />
    <path d="M-172 -70L158 -78L234 12L-228 24Z" fill={color} />
    <path d="M158 -78L234 12L96 16L70 -18Z" fill={shade} />
    <path d="M-160 -52L60 -58M-186 -20L66 -26M-208 6L80 0" stroke={shade} strokeWidth="6" />
    {repeat(16, (i) => (
      <path d={`M${-224 + i * 20} ${24 - i * 0.6}l-5 15`} stroke={color} strokeWidth="5" />
    ))}
  </At>
);

export const Sandals = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    {each([0, 62], (q) => (
      <g transform={`translate(${q} ${q / 12}) rotate(-10)`}>
        <path d="M-18 26C-27 -4 -18 -40 0 -42C18 -40 27 -4 18 26C10 38 -10 38 -18 26Z" fill="#6a3a1f" />
        <path d="M-17 -2L0 -26L17 -2M-14 14Q0 4 14 14" fill="none" stroke="#e3b272" strokeWidth="7" />
      </g>
    ))}
  </At>
);

export const Dagger = ({ x, y, s = 1, r = 0 }: Place) => (
  <At x={x} y={y} s={s} r={r}>
    <path d="M30 -12H170L214 0L170 12H30Z" fill="#d7d2c6" />
    <path d="M30 0H214L170 12H30Z" fill="#9a948a" />
    <path d="M22 -26H34V26H22Z" fill="#c08d43" />
    <path d="M-50 -11H22V11H-50Z" fill="#4a2a19" />
    <circle cx="-54" r="14" fill="#c08d43" />
  </At>
);

export const Bottle = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={50} ry={8} />
    <path
      d="M-14 -138H14V-104Q52 -86 46 -40Q42 0 0 2Q-42 0 -46 -40Q-52 -86 -14 -104Z"
      fill="#8fc3c0"
      opacity=".9"
    />
    <path d="M-44 -52Q0 -66 44 -52Q44 0 0 2Q-44 0 -44 -52Z" fill="#d9a441" />
    <path d="M14 -104Q52 -86 46 -40Q42 0 0 2Q34 -30 14 -104Z" fill="#fff" opacity=".22" />
    <path d="M-18 -152H18V-134H-18Z" fill="#6b3d22" />
  </At>
);

/** An empty cage with its door open. */
export const Cage = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={92} />
    <path d="M-84 0V-116Q-84 -190 0 -190Q84 -190 84 -116V0Z" fill="#ffe9b8" opacity=".12" />
    {repeat(8, (i) => (
      <path
        d={`M${-84 + i * 24} 0V-116Q${-84 + i * 24} -176 0 -190`}
        fill="none"
        stroke="#a9743b"
        strokeWidth="5"
      />
    ))}
    <path d="M-90 0H90M-86 -60H86M-86 -116H86" stroke="#7a4a2a" strokeWidth="8" strokeLinecap="round" />
    <path d="M0 -190V-214" stroke="#7a4a2a" strokeWidth="7" />
    <path d="M36 -4V-58H84V-4Z" fill="#2c1a12" opacity=".55" />
    <path d="M84 -4V-58L126 -70V6Z" fill="none" stroke="#a9743b" strokeWidth="6" />
  </At>
);

/** The first pulpit: three plain wooden steps. */
export const Pulpit = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={150} />
    <path d="M-130 0V-60H-44V-120H42V-180H130V0Z" fill="#8f5a34" />
    <path d="M42 -180H130V0H42Z" fill="#6b3d22" />
    <path d="M-136 -60H-44V-72H-136ZM-50 -120H42V-132H-50ZM36 -180H136V-192H36Z" fill="#c08850" />
    <path d="M122 -190V-292H136V-190Z" fill="#6b3d22" />
  </At>
);

export const Bench = ({ x, y, s = 1 }: Place) => (
  <At x={x} y={y} s={s}>
    <Shade rx={220} />
    <path d="M-170 0L-150 -104H-126L-140 0ZM170 0L150 -104H126L140 0Z" fill="#5b3a22" />
    <path d="M-214 -124H214V-100H-214Z" fill="#9c6a42" />
    <path d="M-120 -124V-146H120V-124Z" fill="#c9995f" />
    <path d="M-90 -138H90" stroke="#8d5f2f" strokeWidth="4" />
    {repeat(6, (i) => (
      <path
        d={`M${-190 + i * 66} ${-6 + (i % 2) * 8}q14 -18 28 -2q-10 -2 -12 8`}
        fill="none"
        stroke="#e0b67a"
        strokeWidth="6"
      />
    ))}
    <path d="M150 -126L190 -160L202 -148L164 -124Z" fill="#6b4630" />
    <path d="M186 -178L224 -140L210 -132L178 -166Z" fill="#9aa0a5" />
  </At>
);

const Battlement = ({ width, y, color }: { width: number; y: number; color: string }) =>
  repeat(Math.floor(width / 30), (i) => <path d={`M${-width / 2 + i * 30} ${y}v-18h17v18z`} fill={color} />);

/** A fortress on a rock. */
export const Fort = ({
  x,
  y,
  s = 1,
  color = '#8a6250',
  shade = '#5d4038',
  lit,
}: Place & { color?: string; shade?: string; lit?: string }) => (
  <At x={x} y={y} s={s}>
    <path d="M-330 0L-240 -130L-180 -190H190L250 -110L340 0Z" fill={shade} />
    <path d="M-330 0L-240 -130L-180 -190H-20L-90 -80L-60 0Z" fill={color} opacity=".55" />
    <path d="M-180 -186V-300H180V-186Z" fill={color} />
    <path d="M90 -186V-300H180V-186Z" fill={shade} />
    <g transform="translate(0 0)">
      <Battlement width={360} y={-298} color={color} />
    </g>
    <path d="M-60 -186V-390H50V-186Z" fill={color} />
    <path d="M10 -186V-390H50V-186Z" fill={shade} />
    <g transform="translate(-5 0)">
      <Battlement width={110} y={-388} color={color} />
    </g>
    {each([-140, -100, 100, 140], (q) => (
      <path d={`M${q} -262h14v26h-14z`} fill={lit ?? '#2a1a18'} />
    ))}
    <path d="M-20 -186V-226Q-6 -246 8 -226V-186Z" fill="#2a1a18" />
  </At>
);

/** The walls and gates of a city. Nothing behind them is drawn, so that no later building slips in. */
export const CityWall = ({
  x,
  y,
  s = 1,
  open,
  color = '#d9a877',
  shade = '#a97650',
}: Place & { open?: boolean; color?: string; shade?: string }) => (
  <At x={x} y={y} s={s}>
    <path d="M-560 0V-150H560V0Z" fill={color} />
    <Battlement width={1120} y={-148} color={color} />
    {repeat(46, (i) => (
      <path d={`M${-546 + ((i * 173) % 1060)} ${-16 - ((i * 41) % 122)}h30`} stroke={shade} strokeWidth="4" />
    ))}
    {each([-360, 330], (q) => (
      <g transform={`translate(${q} 0)`}>
        <path d="M-60 6V-220H60V6Z" fill={color} />
        <path d="M22 6V-220H60V6Z" fill={shade} />
        <Battlement width={120} y={-218} color={color} />
        <path d="M-26 -150h14v30h-14z" fill={shade} />
      </g>
    ))}
    <path d="M-120 10V-240H120V10Z" fill={color} />
    <path d="M70 10V-240H120V10Z" fill={shade} />
    <Battlement width={240} y={-238} color={color} />
    <path d="M-62 10V-110C-62 -170 62 -170 62 -110V10Z" fill={open ? '#fff0c0' : '#4b2d1a'} />
    {!open && <path d="M0 -152V10M-60 -90H60M-60 -40H60" stroke="#7a4a2a" strokeWidth="7" />}
  </At>
);

/** Houses of a town, side by side. */
export const Town = ({
  x,
  y,
  s = 1,
  color = '#c98e5c',
  shade = '#93603b',
  lit,
}: Place & { color?: string; shade?: string; lit?: string }) => (
  <At x={x} y={y} s={s}>
    {each(
      [
        [-330, 0, 150, 110],
        [-60, -26, 130, 150],
        [90, -14, 170, 104],
        [-200, 14, 160, 128],
        [200, 20, 180, 142],
        [0, 30, 150, 104],
      ] as const,
      ([hx, hy, w, h], i) => (
        <g transform={`translate(${hx} ${hy})`}>
          <path d={`M0 0V${-h}H${w}V0Z`} fill={color} />
          <path d={`M${w * 0.68} 0V${-h}H${w}V0Z`} fill={shade} />
          <path d={`M-5 ${-h - 8}H${w + 5}V${-h + 4}H-5Z`} fill={shade} />
          <path d={`M${w * 0.24} 0V${-h * 0.5}H${w * 0.44}V0Z`} fill={lit && i % 2 ? lit : shade} />
          <path d={`M${w * 0.52} ${-h * 0.74}h14v20h-14z`} fill={lit && i % 3 ? lit : shade} />
        </g>
      ),
    )}
  </At>
);

/** A camp of small tents, seen from far away. */
export const Camp = ({
  x,
  y,
  s = 1,
  color = '#8a6a52',
  shade = '#5c4436',
  lit,
}: Place & { color?: string; shade?: string; lit?: string }) => (
  <At x={x} y={y} s={s}>
    {repeat(11, (i) => {
      const cx = -380 + i * 74 + ((i * 29) % 22);
      const cy = ((i * 37) % 60) - 20;
      return (
        <g transform={`translate(${cx} ${cy}) scale(${0.8 + (cy + 20) / 120})`}>
          <path d="M-44 0L-6 -56L44 0Z" fill={color} />
          <path d="M-6 -56L44 0H12Z" fill={shade} />
          <path d="M-12 0L-6 -34L4 0Z" fill={lit ?? '#1d130f'} />
        </g>
      );
    })}
  </At>
);

export const Campfire = ({ x, y, s = 1 }: Place) => (
  <>
    <Halo x={x} y={y - 40 * s} r={260 * s} color="#ff9a45" opacity={0.75} className="pulse" />
    <At x={x} y={y} s={s}>
      <Shade rx={70} />
      <path d="M-52 2L44 -20M52 2L-44 -20" stroke="#4b2f20" strokeWidth="15" strokeLinecap="round" />
    </At>
    <Flame x={x} y={y - 8 * s} scale={0.95 * s} />
    <Flame x={x - 18 * s} y={y - 6 * s} scale={0.6 * s} />
  </>
);

/** A great bare mountain, long like Uhud. */
export const Mountain = ({
  x,
  y,
  s = 1,
  color = '#a0705a',
  shade = '#744c42',
  light = '#c08e70',
}: Place & { color?: string; shade?: string; light?: string }) => (
  <At x={x} y={y} s={s}>
    <path
      d="M-620 0L-500 -120L-420 -150L-300 -260L-220 -250L-90 -350L20 -320L120 -370L240 -270L340 -240L450 -130L560 -90L660 0Z"
      fill={color}
    />
    <path d="M120 -370L240 -270L340 -240L450 -130L560 -90L660 0H200L260 -120L170 -210Z" fill={shade} />
    <path
      d="M-300 -260L-220 -250L-250 -150L-350 -60L-330 -170ZM-90 -350L20 -320L-30 -230L-110 -130L-80 -240Z"
      fill={light}
    />
    <path d="M20 -320L70 -200L30 -90M340 -240L330 -140" fill="none" stroke={shade} strokeWidth="8" />
  </At>
);

/** A sandy track that runs from the reader towards the light. */
export const Track = ({
  to,
  y,
  color = '#f0cd96',
  opacity = 0.6,
}: {
  to: number;
  y: number;
  color?: string;
  opacity?: number;
}) => (
  <path
    d={`M${to - 10} ${y}C${to + 60} ${y + 50} ${to - 190} ${y + 90} ${to - 120} 930H${to + 220}C${to + 60} ${y + 130} ${to + 150} ${y + 60} ${to + 12} ${y}Z`}
    fill={color}
    opacity={opacity}
  />
);

/** Still water with light on it. */
export const Pool = ({
  x,
  y,
  s = 1,
  color = '#4f9296',
  light = '#c9ece2',
}: Place & { color?: string; light?: string }) => (
  <At x={x} y={y} s={s}>
    <path d="M-330 0Q-250 -58 -40 -54T320 -10Q300 52 60 56T-330 0Z" fill="#6b4a33" opacity=".5" />
    <path d="M-312 0Q-236 -46 -36 -44T302 -8Q280 42 56 46T-312 0Z" fill={color} />
    <g className="pulse" stroke={light} strokeWidth="5" strokeLinecap="round">
      <path d="M-190 -10h90M-60 14h130M70 -18h110M-120 26h70M150 12h70" />
    </g>
  </At>
);

export const Rain = ({ color = '#dfe9ea' }: { color?: string }) => (
  <g className="dust" stroke={color} strokeWidth="3" strokeLinecap="round" opacity=".5">
    {repeat(90, (i) => (
      <path d={`M${40 + ((i * 197) % 1580)} ${40 + ((i * 83) % 760)}l-9 34`} />
    ))}
  </g>
);

/** A closed wooden door in a wall. Light may show under it. */
export const Door = ({ x, y, s = 1, light }: Place & { light?: string }) => (
  <At x={x} y={y} s={s}>
    <path d="M-104 0V-290Q-104 -330 -64 -330H64Q104 -330 104 -290V0Z" fill="#2e1c14" />
    <path d="M-86 -6V-284Q-86 -312 -58 -312H58Q86 -312 86 -284V-6Z" fill="#7a4a2a" />
    <path d="M-44 -8V-312M0 -8V-312M44 -8V-312" stroke="#5b3420" strokeWidth="6" />
    <path d="M-86 -240H86M-86 -70H86" stroke="#4a2a19" strokeWidth="15" />
    <circle cx="58" cy="-158" r="11" fill="#c08d43" />
    {light && (
      <>
        <path d="M-86 -9H86V2H-86Z" fill={light} />
        <path className="pulse" d="M-86 2H86L190 110H-190Z" fill={light} opacity=".34" />
      </>
    )}
  </At>
);

/** A merchant's scales. */
export const Scales = ({ x, y }: { x: number; y: number }) => (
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
