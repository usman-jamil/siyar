import { useLinearGradient } from '../gradients.tsx';
import { repeat, round } from '../helpers.tsx';
import { Jar, Sky } from '../primitives.tsx';

const Pillar = ({ x, y, width, height }: { x: number; y: number; width: number; height: number }) => {
  return (
    <>
      <path d={`M${x} ${y}V${y - height}H${x + width}V${y}Z`} fill="#8a5a36" />
      <path d={`M${x + width * 0.6} ${y}V${y - height}H${x + width}V${y}Z`} fill="#4a2a18" />
      {repeat(Math.floor(height / 34), (i) => (
        <path
          d={`M${x} ${y - 14 - i * 34}q${width / 2} 14 ${width} -4`}
          fill="none"
          stroke="#3b2012"
          strokeWidth="5"
          opacity=".7"
        />
      ))}
    </>
  );
};

const LightBeam = ({ x, width, lean }: { x: number; width: number; lean: number }) => {
  const g = useLinearGradient([
    [0, '#fff0bd', 0.75],
    [1, '#fff0bd', 0],
  ]);
  return (
    <>
      {g.def}
      <path
        className="pulse"
        d={`M${x} 150H${x + width}L${x + width + lean + 90} 860H${x + lean - 40}Z`}
        fill={g.url}
      />
    </>
  );
};

export const AsmaBintYazid = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#4a2f22'],
          [1, '#8d6040'],
        ]}
      />
      <path d="M740 640V250H1620V640Z" fill="#c69764" />
      <path d="M740 640V250H1620V300H740Z" fill="#7b5233" />
      {repeat(40, (i) => (
        <path
          d={`M${750 + (i % 10) * 88 + (Math.floor(i / 10) % 2) * 40} ${350 + Math.floor(i / 10) * 72}h62`}
          stroke="#a27445"
          strokeWidth="4"
        />
      ))}
      <path d="M1110 640V420C1110 350 1230 350 1230 420V640Z" fill="#ffeec2" />
      <path d="M1110 640V612Q1175 594 1230 606V640Z" fill="#6f9a72" />
      <path d="M-20 640H1620V920H-20Z" fill="#b5834f" />
      <path d="M-20 760H1620V920H-20Z" fill="#8c5f38" />
      <g>
        <ellipse cx="1170" cy="770" rx="330" ry="66" fill="#6e3f2a" />
        <ellipse cx="1170" cy="764" rx="322" ry="60" fill="#c96b45" />
        <ellipse cx="1170" cy="764" rx="270" ry="47" fill="none" stroke="#f0cf97" strokeWidth="7" />
        <ellipse
          cx="1170"
          cy="764"
          rx="214"
          ry="35"
          fill="none"
          stroke="#7c3a2a"
          strokeWidth="7"
          strokeDasharray="20 13"
        />
        <ellipse cx="1170" cy="764" rx="120" ry="18" fill="#e8b478" />
      </g>
      {repeat(9, (i) => {
        const a = Math.PI * (1.06 + i * 0.11);
        return (
          <ellipse
            cx={round(1170 + Math.cos(a) * 440)}
            cy={round(752 + Math.sin(a) * 76)}
            rx="50"
            ry="13"
            fill={i % 2 ? '#dcc08e' : '#c2a06b'}
          />
        );
      })}
      <Pillar x={800} y={730} width={44} height={520} />
      <Pillar x={985} y={690} width={32} height={440} />
      <Pillar x={1330} y={690} width={32} height={440} />
      <Pillar x={1500} y={740} width={50} height={540} />
      <LightBeam x={860} width={60} lean={160} />
      <LightBeam x={1050} width={70} lean={190} />
      <LightBeam x={1240} width={50} lean={170} />
      <path d="M-20 -20H1620V190H-20Z" fill="#2c1a12" />
      {repeat(9, (i) => (
        <path d={`M${-20 + i * 205} 60h26l60 130h-26z`} fill="#5d3a22" />
      ))}
      {repeat(64, (i) => (
        <path
          d={`M${i * 26 - 20} 170q${10 + (i % 5) * 4} ${30 + ((i * 13) % 34)} ${i % 2 ? 26 : -8} ${62 + ((i * 17) % 40)}q-22 -34 -30 -${54 + (i % 3) * 9}z`}
          fill={['#53602f', '#3f4a25', '#6f7a3c'][i % 3]}
        />
      ))}
      <g transform="translate(1448 836)">
        <Jar x={0} y={0} scale={1.15} color="#c9793f" shade="#87421f" />
      </g>
    </>
  );
};
