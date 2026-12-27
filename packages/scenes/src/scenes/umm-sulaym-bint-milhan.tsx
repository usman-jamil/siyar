import { each, repeat } from '../helpers.tsx';
import { Clouds, Dunes, Flame, Halo, Jar, Palm, Ridge, Sky } from '../primitives.tsx';

const Loaf = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="5" rx="62" ry="17" fill="#54301a" opacity=".5" />
      <ellipse rx="60" ry="18" fill="#a8642c" />
      <ellipse cy="-6" rx="58" ry="17" fill="#e0a45a" />
      {repeat(7, (i) => (
        <ellipse cx={-36 + i * 12} cy={-8 + (i % 3) * 4} rx="4" ry="2" fill="#99581f" />
      ))}
    </g>
  );
};

export const UmmSulaymBintMilhan = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#8bb7b4'],
          [0.6, '#f6d9a6'],
          [1, '#f9e3bb'],
        ]}
      />
      <Halo x={700} y={420} r={420} color="#fff6d6" opacity={0.9} />
      <Clouds y={160} color="#fffaf0" opacity={0.5} seed={21} />
      <Ridge seed={6} y={600} height={80} segments={8} fill="#b5a57f" />
      <Palm x={770} y={690} scale={1.35} dark="#3b5535" light="#648247" />
      <Palm x={690} y={700} scale={0.95} dark="#466340" light="#7a9654" />
      <path d="M880 760V170H1620V760Z" fill="#d79a62" />
      <path d="M880 170H1620V196H880Z" fill="#a8693d" />
      {repeat(9, (i) => (
        <path d={`M${900 + i * 84} 206h26v18h-26z`} fill="#6e3f22" />
      ))}
      {repeat(44, (i) => (
        <path
          d={`M${892 + ((i * 137) % 690)} ${262 + ((i * 59) % 470)}h${28 + (i % 4) * 12}`}
          stroke="#bf804a"
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <path d="M1060 770V390C1060 290 1300 290 1300 390V770Z" fill="#7b4325" />
      <path d="M1080 770V398C1080 314 1280 314 1280 398V770Z" fill="#3a1d14" />
      <Halo x={1180} y={560} r={190} color="#ffb765" opacity={0.85} className="pulse" />
      <path d="M1080 770V398C1100 340 1140 330 1140 330V800Z" fill="#94542e" />
      <path d="M1098 440V730M1120 400V760" stroke="#5e3018" strokeWidth="5" />
      <g transform="translate(1210 520)">
        <path d="M0 -150V-20" stroke="#1f0e08" strokeWidth="4" />
        <path d="M-20 0Q0 -34 20 0L12 14H-12Z" fill="#c07a3b" />
      </g>
      <Flame x={1210} y={522} scale={0.4} />
      <path d="M1400 470h104v110h-104z" fill="#4a2616" />
      <path d="M1426 470v110M1452 470v110M1478 470v110M1400 524h104" stroke="#b57442" strokeWidth="8" />
      <Dunes y={750} top="#cf9a62" bottom="#8a5630" />
      <path d="M960 760H1400L1440 800H930Z" fill="#a66c41" />
      <g transform="translate(1170 838)">
        <path d="M-230 -8Q-110 -40 40 -34T246 -6Q200 40 20 44T-230 -8Z" fill="#b8473c" />
        <path
          d="M-196 -6Q-90 -30 40 -25T208 -4Q160 26 10 30T-196 -6Z"
          fill="none"
          stroke="#f1d49b"
          strokeWidth="6"
          strokeDasharray="15 11"
        />
        <Loaf x={-70} y={6} />
        <Loaf x={66} y={8} />
        <Loaf x={-6} y={-16} scale={0.95} />
        <Loaf x={2} y={-38} scale={0.85} />
      </g>
      <Jar x={1492} y={830} scale={1.35} color="#4f8f8b" shade="#2b5c5e" />
      <g transform="translate(905 846)">
        {each(
          [
            [0, 1.1],
            [62, 1.1],
            [132, 0.66],
            [172, 0.66],
          ],
          ([x, s]) => (
            <g transform={`translate(${x} ${s < 1 ? 14 : 0}) scale(${s}) rotate(-12)`}>
              <path d="M-20 24C-28 -6 -18 -40 0 -42C18 -40 26 -6 20 24C12 36 -12 36 -20 24Z" fill="#6a3a1f" />
              <path d="M-18 -4L0 -26L18 -4" fill="none" stroke="#e3b272" strokeWidth="7" />
            </g>
          ),
        )}
      </g>
    </>
  );
};
