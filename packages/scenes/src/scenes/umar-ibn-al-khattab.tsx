import { each, repeat } from '../helpers.tsx';
import { Clouds, Dunes, Halo, Ridge, Sky } from '../primitives.tsx';

const Wall = ({
  x,
  y,
  width,
  height,
  color,
  mortar,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  mortar: string;
}) => {
  return (
    <>
      <path d={`M${x} ${y}V${y - height}H${x + width}V${y}Z`} fill={color} />
      {repeat(Math.floor(width / 26), (i) => (
        <path d={`M${x + i * 26} ${y - height}v-15h15v15z`} fill={color} />
      ))}
      {repeat(Math.floor((width * height) / 1500), (i) => (
        <path
          d={`M${x + 8 + ((i * 67) % (width - 34))} ${y - 14 - ((i * 41) % (height - 20))}h24`}
          stroke={mortar}
          strokeWidth="3"
        />
      ))}
    </>
  );
};

export const UmarIbnAlKhattab = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#5f7fa0'],
          [0.45, '#e9b58c'],
          [0.75, '#ffe0a6'],
          [1, '#ffe9c0'],
        ]}
      />
      <Halo x={1180} y={470} r={520} color="#fff2c0" opacity={0.95} className="pulse" />
      <circle cx="1180" cy="480" r="58" fill="#fffbe6" />
      <Clouds y={170} color="#fff0dc" opacity={0.5} seed={5} />
      <Ridge seed={21} y={560} height={110} segments={7} fill="#c99a7e" />
      <Ridge seed={33} y={610} height={70} segments={9} fill="#a8755b" />
      <g fill="#b98666">
        <path d="M1010 500V440H1100V500Z" />
        <path d="M1006 440C1006 380 1104 380 1104 440Z" fill="#caa07c" />
        <path d="M1055 392V366M1045 376H1065" stroke="#8a5d43" strokeWidth="5" />
        {each([1290, 1370, 1440], (x, i) => (
          <path d={`M${x} 520V${452 - i * 9}H${x + 56}V520Z`} />
        ))}
      </g>
      <Wall x={700} y={660} width={900} height={128} color="#d9a877" mortar="#a97650" />
      <Wall x={860} y={670} width={110} height={190} color="#e4b685" mortar="#a97650" />
      <Wall x={1390} y={670} width={110} height={180} color="#cf9c6c" mortar="#99683f" />
      <Wall x={1080} y={676} width={200} height={210} color="#efc593" mortar="#b27f55" />
      <path d="M1126 676V570C1126 516 1234 516 1234 570V676Z" fill="#fff0c0" />
      <path
        d="M1126 676V570C1126 516 1234 516 1234 570V676H1246V568C1246 500 1114 500 1114 568V676Z"
        fill="#8f5c3a"
      />
      <path d="M1126 676V558L1096 580V694ZM1234 676V558L1264 580V694Z" fill="#5f3820" />
      <Dunes y={680} top="#c48a58" bottom="#7d4a2e" />
      <path d="M1140 690H1222C1240 760 1130 800 1010 920H1420C1330 800 1300 760 1222 690Z" fill="#e8bb84" />
      <g transform="translate(1490 770)">
        <path d="M-14 0Q-30 -70 -4 -130L24 -126Q14 -60 26 0Z" fill="#4b3222" />
        <g fill="#5c6a3c">
          <circle cx="-40" cy="-150" r="56" />
          <circle cx="36" cy="-176" r="66" />
          <circle cx="70" cy="-120" r="46" />
        </g>
        <g fill="#808d52">
          <circle cx="-52" cy="-166" r="36" />
          <circle cx="22" cy="-200" r="42" />
        </g>
      </g>
      <g transform="translate(905 800)">
        <path d="M-150 20Q0 -8 190 18L170 44Q0 58 -130 46Z" fill="#3f7f8a" />
        <path d="M-150 20Q0 -8 190 18Q0 30 -150 20Z" fill="#9fd0c8" />
        {each([0, 78], (q) => (
          <g transform={`translate(${q - 20} 10)`}>
            <path d="M-44 0C-46 -26 -10 -30 0 -22L6 -64H40L42 -4Q40 6 28 6H-34Q-44 6 -44 0Z" fill="#4c2716" />
            <path d="M6 -64H40L42 -4H26Z" fill="#331709" />
            <path d="M4 -54H40" stroke="#b27b47" strokeWidth="5" />
          </g>
        ))}
        <path d="M130 8Q220 60 330 20" fill="none" stroke="#e9d3a4" strokeWidth="7" />
      </g>
    </>
  );
};
