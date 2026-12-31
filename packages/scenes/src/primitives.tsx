import { useGlow, useLinearGradient, type Stop } from './gradients.tsx';
import { each, random, repeat, round } from './helpers.tsx';

export const Backdrop = ({ fill }: { fill: string }) => (
  <rect x={-20} width={1640} height={900} fill={fill} />
);

export const Sky = ({ stops }: { stops: Stop[] }) => {
  const g = useLinearGradient(stops);
  return (
    <>
      {g.def}
      <Backdrop fill={g.url} />
    </>
  );
};

/** A finished picture file, 16:9, in place of a drawing. */
export const Picture = ({ src }: { src: string }) => <image href={src} width="1600" height="900" />;
/** One picture of a story, as a component. */
export const picture = (src: string) => () => <Picture src={src} />;

/** `tile` asks for the small file of a cover, for the cards of the home page. */
export type CoverProps = { tile?: boolean };

export const Halo = ({
  x,
  y,
  r,
  color,
  opacity,
  className,
}: {
  x: number;
  y: number;
  r: number;
  color: string;
  opacity: number;
  className?: string;
}) => {
  const g = useGlow(color, opacity);
  return (
    <>
      {g.def}
      <circle className={className} cx={x} cy={y} r={r} fill={g.url} />
    </>
  );
};

export const Stars = ({ seed, count, maxY = 420 }: { seed: number; count: number; maxY?: number }) => {
  const r = random(seed);
  return (
    <g fill="#fff6e0">
      {repeat(count, () => (
        <circle
          cx={round(r() * 1600)}
          cy={round(r() * maxY)}
          r={round(0.7 + r() * 1.9)}
          opacity={round(0.25 + r() * 0.7)}
        />
      ))}
    </g>
  );
};

export const Ridge = ({
  seed,
  y,
  height,
  segments,
  fill,
  jagged,
}: {
  seed: number;
  y: number;
  height: number;
  segments: number;
  fill: string;
  jagged?: boolean;
}) => {
  const r = random(seed);
  let d = '';
  let last: { x: number; y: number } | undefined;
  for (let i = 0; i <= segments; i++) {
    const next = { x: -20 + (1640 * i) / segments, y: y - r() * height };
    if (last) {
      const middle = (last.x + next.x) / 2;
      d += jagged
        ? `L${round(middle)} ${round((last.y + next.y) / 2 - height * 0.12 * r())}L${round(next.x)} ${round(next.y)}`
        : `C${round(middle)} ${round(last.y)} ${round(middle)} ${round(next.y)} ${round(next.x)} ${round(next.y)}`;
    } else d = `M-20 920L${round(next.x)} ${round(next.y)}`;
    last = next;
  }
  return <path d={`${d}L1620 920Z`} fill={fill} />;
};

export const Dunes = ({
  y,
  top,
  bottom,
  flip,
}: {
  y: number;
  top: string;
  bottom: string;
  flip?: boolean;
}) => {
  const g = useLinearGradient([
    [0, top],
    [1, bottom],
  ]);
  return (
    <>
      {g.def}
      {flip ? (
        <path
          d={`M-20 ${y + 40}C300 ${y - 50} 620 ${y + 70} 960 ${y + 10}S1420 ${y - 40} 1620 ${y + 30}V920H-20Z`}
          fill={g.url}
        />
      ) : (
        <path
          d={`M-20 ${y}C260 ${y + 60} 520 ${y - 50} 860 ${y + 20}S1380 ${y + 60} 1620 ${y - 20}V920H-20Z`}
          fill={g.url}
        />
      )}
    </>
  );
};

export const Palm = ({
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
}) => {
  const frond = (angle: number, length: number) => {
    const t = (angle * Math.PI) / 180,
      ex = Math.cos(t) * length,
      ey = Math.sin(t) * length + length * 0.42;
    return (
      <path
        d={`M0 0Q${round(ex * 0.5)} ${round(ey - length * 0.62)} ${round(ex)} ${round(ey)}Q${round(ex * 0.42)} ${round(ey - length * 0.36)} 0 9Z`}
      />
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-9 0Q-2 -120 10 -238L22 -238Q14 -110 13 0Z" fill={dark} />
      {repeat(9, (i) => (
        <path
          d={`M${round(-6 + i * 1.8)} ${-22 - i * 24}l19 -5`}
          stroke={light}
          strokeOpacity=".35"
          strokeWidth="3"
        />
      ))}
      <g transform="translate(16 -240)">
        <g className="sway">
          <g fill={dark}>{each([-172, -150, -120, -60, -30, -8], (angle) => frond(angle, 120))}</g>
          <g fill={light}>{each([-160, -135, -92, -45, -18], (angle) => frond(angle, 100))}</g>
          <g fill="#a4552a">
            <circle cx="-10" cy="14" r="8" />
            <circle cx="4" cy="20" r="9" />
            <circle cx="15" cy="12" r="8" />
          </g>
        </g>
      </g>
    </g>
  );
};

export const Jar = ({
  x,
  y,
  scale,
  color,
  shade,
}: {
  x: number;
  y: number;
  scale: number;
  color: string;
  shade: string;
}) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-14 -96H14L11 -80C40 -66 44 -26 18 0H-18C-44 -26 -40 -66 -11 -80Z" fill={color} />
      <path d="M4 -96H14L11 -80C40 -66 44 -26 18 0H2C28 -30 24 -64 2 -80Z" fill={shade} />
      <path d="M-33 -46Q0 -36 34 -46" fill="none" stroke={shade} strokeWidth="4" />
      <path d="M-18 -96H18" stroke={color} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
};

export const WaterSkin = ({
  x,
  y,
  scale,
  rotate = 0,
}: {
  x: number;
  y: number;
  scale: number;
  rotate?: number;
}) => {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="4" cy="4" rx="98" ry="10" fill="#000" opacity=".28" />
      <path
        d="M-92 -8C-88 -62 -30 -78 26 -66C54 -60 66 -44 94 -56L100 -40C76 -26 84 0 40 2C-10 6 -70 10 -92 -8Z"
        fill="#7a4526"
      />
      <path
        d="M-92 -8C-70 10 -10 6 40 2C84 0 76 -26 100 -40L98 -46C70 -30 60 -20 20 -16C-30 -12 -70 -14 -92 -8Z"
        fill="#4e2915"
      />
      <path d="M-60 -48Q-10 -72 34 -56" fill="none" stroke="#b77a48" strokeWidth="4" strokeLinecap="round" />
      <path d="M80 -52l8 24M-70 -46Q0 -128 74 -58" fill="none" stroke="#2f180c" strokeWidth="5" />
    </g>
  );
};

export const Sword = ({
  x,
  y,
  scale,
  rotate,
  cut = 1,
  bright,
}: {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  cut?: number;
  bright?: boolean;
}) => {
  const L = 250 * cut;
  const w = bright ? 15 : 11;
  const a = bright ? '#fff1cf' : '#c9c1b2';
  const b = bright ? '#b99a68' : '#6e665e';
  const tip = `L${w} ${-120 - L + 22}L${round(w * 0.2)} ${-120 - L + 6}L${round(-w * 0.4)} ${-120 - L + 26}L${-w} ${-120 - L}`;
  return (
    <>
      {cut < 1 ? (
        <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
          <path d={`M${-w} -62V${-120 - L}${tip}L${w} ${-120 - L + 22}V-62Z`} fill={a} />
          <path d={`M1 -62V${-120 - L + 14}L${w} ${-120 - L + 22}V-62Z`} fill={b} />
          <path d="M-34 -62H34V-50H-34Z" fill="#8a6536" />
          <path d="M-7 -50H7V-6H-7Z" fill="#3b2417" />
          <circle cy="0" r="11" fill="#8a6536" />
        </g>
      ) : (
        <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
          <path d={`M${-w} -310H${w}V0H${-w}Z`} fill={a} />
          <path d={`M1 -310H${w}V0H1Z`} fill={b} />
          <path d="M-1 -300V-10" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
          <path d="M-46 -324H46V-308H-46Z" fill="#c08d43" />
          <path d="M-46 -324H46V-318H-46Z" fill="#f0cd86" />
          <path d="M-9 -390H9V-324H-9Z" fill="#4a2a19" />
          {repeat(5, (i) => (
            <path d={`M-9 ${-380 + i * 12}l18 6`} stroke="#a5713a" strokeWidth="3" />
          ))}
          <circle cy="-400" r="15" fill="#c08d43" />
          <circle cx="-4" cy="-404" r="5" fill="#f6dfaa" />
        </g>
      )}
    </>
  );
};

export const Shield = ({ x, y, r, rotate = 0 }: { x: number; y: number; r: number; rotate?: number }) => {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <ellipse cy={r * 0.98} rx={r} ry={r * 0.12} fill="#000" opacity=".3" />
      <circle r={r} fill="#5b3018" />
      <path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.4} ${r * 1.4} 0 0 0 0 ${-r}Z`} fill="#3b1d0e" />
      <circle r={r * 0.88} fill="none" stroke="#a9743b" strokeWidth={r * 0.05} />
      <circle r={r * 0.58} fill="none" stroke="#a9743b" strokeOpacity=".6" strokeWidth={r * 0.03} />
      {repeat(16, (i) => (
        <circle
          cx={round(Math.cos((i * Math.PI) / 8) * r * 0.74)}
          cy={round(Math.sin((i * Math.PI) / 8) * r * 0.74)}
          r={r * 0.035}
          fill="#e2b872"
        />
      ))}
      <circle r={r * 0.22} fill="#b98545" />
      <circle cx={-r * 0.06} cy={-r * 0.06} r={r * 0.1} fill="#f3d79b" />
    </g>
  );
};

export const House = ({
  x,
  y,
  width,
  height,
  color,
  shade,
  lit,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  shade: string;
  lit?: string;
}) => {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0V${-height}H${width}V0Z`} fill={color} />
      <path d={`M${width * 0.7} 0V${-height}H${width}V0Z`} fill={shade} />
      {repeat(Math.floor(width / 34), (i) => (
        <path d={`M${12 + i * 34} ${-height + 12}h14v7h-14z`} fill={shade} />
      ))}
      <path d={`M${width * 0.28} 0V${-height * 0.55}H${width * 0.5}V0Z`} fill={lit || shade} />
      <path
        d={`M${width * 0.8} ${-height * 0.62}h${width * 0.09}v${height * 0.16}h${-width * 0.09}z`}
        fill={lit || color}
      />
      <path d={`M-5 ${-height - 7}H${width + 5}V${-height + 4}H-5Z`} fill={shade} />
    </g>
  );
};

export const Tent = ({
  x,
  y,
  scale,
  color,
  shade,
  stripe,
  lit,
}: {
  x: number;
  y: number;
  scale: number;
  color: string;
  shade: string;
  stripe: string;
  lit?: string;
}) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-230 0L-150 -120L-20 -196L130 -126L230 0Z" fill={color} />
      <path d="M-20 -196L130 -126L230 0H70Z" fill={shade} />
      <path d="M-62 0L-20 -160L44 0Z" fill={lit || '#1a0f0a'} />
      {each([-190, -118], (q) => (
        <path d={`M${q} 0L-20 -196`} stroke={stripe} strokeWidth="9" strokeOpacity=".75" />
      ))}
      {each([110, 170], (q) => (
        <path d={`M${q} 0L-20 -196`} stroke={stripe} strokeWidth="8" strokeOpacity=".5" />
      ))}
      <path d="M-20 -214V-190M-230 0L-290 14M230 0L290 14" stroke="#2b1a10" strokeWidth="5" />
    </g>
  );
};

export const Flame = ({ x, y, scale }: { x: number; y: number; scale: number }) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="flick">
        <path d="M0 0C-34 -10 -36 -52 -8 -78C-8 -58 4 -56 6 -96C40 -66 40 -12 0 0Z" fill="#ef7a2b" />
        <path d="M0 -2C-20 -10 -18 -36 -2 -50C0 -38 8 -38 10 -58C28 -38 22 -8 0 -2Z" fill="#ffd36b" />
      </g>
    </g>
  );
};

export const Ship = ({
  x,
  y,
  scale,
  sail,
  shade,
  hull,
}: {
  x: number;
  y: number;
  scale: number;
  sail: string;
  shade: string;
  hull: string;
}) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="bob">
        <path d="M-8 -20V-330H4V-20Z" fill="#3a2114" />
        <path d="M-150 -300Q0 -326 150 -300L142 -290Q0 -314 -142 -290Z" fill="#3a2114" />
        <path
          d="M-138 -292Q0 -314 138 -292Q176 -180 126 -84Q0 -56 -126 -84Q-92 -190 -138 -292Z"
          fill={sail}
        />
        <path d="M40 -304Q90 -300 138 -292Q176 -180 126 -84Q90 -72 40 -68Q96 -180 40 -304Z" fill={shade} />
        {each([-70, 0, 70], (q) => (
          <path d={`M${q} -302Q${q + 24} -190 ${q * 0.9} -72`} fill="none" stroke={shade} strokeWidth="3" />
        ))}
        <path
          d="M-220 -64Q-190 -34 -120 -28H130Q196 -36 226 -92Q222 14 128 32H-116Q-206 22 -220 -64Z"
          fill={hull}
        />
        <path d="M-206 -28Q0 10 222 -44" fill="none" stroke="#c98d4d" strokeWidth="7" />
        <path d="M-196 -6Q0 32 206 -16" fill="none" stroke="#1c0f09" strokeOpacity=".6" strokeWidth="4" />
        {repeat(9, (i) => (
          <>
            <path d={`M${-130 + i * 33} -4l-30 64`} stroke="#7d4f2c" strokeWidth="5" />
            <circle cx={-130 + i * 33} cy="-6" r="6" fill="#1c0f09" />
          </>
        ))}
        <path d="M-216 -62L-2 -330L222 -88" fill="none" stroke="#2b1810" strokeWidth="2.5" />
      </g>
    </g>
  );
};

/** A strip of sea. Give it the class "tide" or "tide2", and stack several. */
export const Wave = ({
  y,
  height,
  color,
  className,
}: {
  y: number;
  height: number;
  color: string;
  className: string;
}) => {
  return (
    <path
      className={className}
      d={`M-60 ${y}${`q30 ${-height} 60 0t60 0`.repeat(14)}V920H-60Z`}
      fill={color}
    />
  );
};

export const Rocks = ({
  seed,
  count,
  y,
  spread,
  color,
  shade,
}: {
  seed: number;
  count: number;
  y: number;
  spread: number;
  color: string;
  shade: string;
}) => {
  const r = random(seed);
  return (
    <>
      {repeat(count, () => {
        const x = r() * 1600,
          q = y + r() * spread,
          s = 10 + r() * 34;
        return (
          <>
            <path
              d={`M${round(x - s)} ${round(q)}l${round(s * 0.4)} ${round(-s * 0.7)}l${round(s * 0.8)} ${round(-s * 0.1)}l${round(s * 0.7)} ${round(s * 0.8)}z`}
              fill={color}
            />
            <path
              d={`M${round(x + s * 0.2)} ${round(q - s * 0.8)}l${round(s * 0.7)} ${round(s * 0.8)}h${round(-s * 0.9)}z`}
              fill={shade}
            />
          </>
        );
      })}
    </>
  );
};

export const Clouds = ({
  y,
  color,
  opacity,
  seed,
}: {
  y: number;
  color: string;
  opacity: number;
  seed: number;
}) => {
  const r = random(seed);
  return (
    <g className="drift" fill={color} opacity={opacity}>
      {repeat(5, (i) => (
        <ellipse
          cx={round(i * 380 + r() * 200)}
          cy={round(y + r() * 70)}
          rx={round(170 + r() * 180)}
          ry={round(9 + r() * 13)}
        />
      ))}
    </g>
  );
};

export const Dust = ({ seed, color }: { seed: number; color: string }) => {
  const r = random(seed);
  return (
    <g className="dust" fill={color}>
      {repeat(34, () => (
        <circle
          cx={round(r() * 1600)}
          cy={round(380 + r() * 480)}
          r={round(1 + r() * 2.8)}
          opacity={round(0.2 + r() * 0.5)}
        />
      ))}
    </g>
  );
};
