import { each, repeat } from '../helpers.tsx';
import { Clouds, Dunes, Halo, House, Palm, Ridge, Sky } from '../primitives.tsx';

const Bucket = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="2" rx="38" ry="7" opacity=".3" />
      <path d="M-32 -56H32L25 0H-25Z" fill="#8a4f2a" />
      <path d="M8 -56H32L25 0H8Z" fill="#5d3118" />
      <ellipse cy="-56" rx="32" ry="9" fill="#5fb6b9" />
      <ellipse cx="-6" cy="-57" rx="14" ry="3" fill="#d3f3ec" />
      <path d="M-32 -56C-30 -104 30 -104 32 -56" fill="none" stroke="#3b1f10" strokeWidth="5" />
      <path d="M-29 -34H29" stroke="#c98a52" strokeWidth="5" />
    </g>
  );
};

export const UthmanIbnAffan = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#174a5b'],
          [0.5, '#4f9a94'],
          [0.8, '#f2cf8e'],
          [1, '#f7dca3'],
        ]}
      />
      <Halo x={1240} y={520} r={420} color="#ffe6a3" opacity={0.8} className="pulse" />
      <circle cx="1240" cy="540" r="66" fill="#fff3cb" />
      <Clouds y={210} color="#e7f4e4" opacity={0.4} seed={9} />
      <Ridge seed={5} y={620} height={90} segments={8} fill="#568b83" />
      <House x={930} y={660} width={170} height={90} color="#a8885f" shade="#7b5f41" />
      <House x={1370} y={664} width={210} height={110} color="#b4926a" shade="#806245" />
      <Palm x={860} y={700} scale={1.15} dark="#1d3f3b" light="#33705c" />
      <Palm x={1490} y={720} scale={1.55} dark="#17352f" light="#2d6551" />
      <Palm x={1395} y={690} scale={0.95} dark="#24493f" light="#3b7a63" />
      <Dunes y={690} top="#b98d58" bottom="#6a4427" />
      <g transform="translate(1160 800)">
        <ellipse cy="14" rx="230" ry="34" fill="#3d2616" opacity=".5" />
        <path d="M-170 0V-104H170V0Q0 60 -170 0Z" fill="#cdb08a" />
        <path d="M60 -90V22Q130 14 170 0V-104Z" fill="#8f7352" />
        {repeat(18, (i) => (
          <path
            d={`M${-160 + (i % 6) * 54 + (Math.floor(i / 6) % 2) * 24} ${-68 + Math.floor(i / 6) * 32}h40v24h-40z`}
            fill="none"
            stroke="#7d6245"
            strokeWidth="3"
          />
        ))}
        <ellipse cy="-104" rx="170" ry="36" fill="#e7cfa7" />
        <ellipse cy="-102" rx="134" ry="25" fill="#12343b" />
        <ellipse cx="14" cy="-92" rx="100" ry="13" fill="#2f8289" />
        <ellipse className="pulse" cx="30" cy="-92" rx="44" ry="4" fill="#d6f5ea" />
        <path d="M-150 -90V-330H-128V-90ZM128 -90V-330H150V-90Z" fill="#5a351d" />
        <path d="M-176 -338H176V-316H-176Z" fill="#7a4a2a" />
        <circle cy="-302" r="27" fill="#3b2010" />
        <circle cy="-302" r="12" fill="#a86f3f" />
        <path d="M-22 -302V-170" stroke="#ead3a3" strokeWidth="5" />
        <g className="sway">
          <Bucket x={-22} y={-108} scale={0.9} />
        </g>
      </g>
      {each([860, 945, 1390, 1476], (x, i) => (
        <Bucket x={x} y={850 + (i % 2) * 14} scale={1.05} />
      ))}
    </>
  );
};
