import { useLinearGradient } from '../gradients.tsx';
import { each, repeat } from '../helpers.tsx';
import { Clouds, Dunes, Halo, Palm, Ridge, Rocks, Sky } from '../primitives.tsx';

export const AliIbnAbiTalib = () => {
  const g = useLinearGradient(
    [
      [0, '#f4ead2'],
      [1, '#b59f7d'],
    ],
    'across',
  );
  return (
    <>
      <Sky
        stops={[
          [0, '#3b1f3a'],
          [0.45, '#a6424a'],
          [0.75, '#f29a58'],
          [1, '#ffd08a'],
        ]}
      />
      <Halo x={1010} y={600} r={520} color="#ffdf9a" opacity={0.9} className="pulse" />
      <Clouds y={230} color="#ffcb9a" opacity={0.4} seed={14} />
      <Ridge seed={8} y={610} height={170} segments={8} fill="#9a4a48" />
      <path d="M900 700L960 520L1040 490L1120 420L1260 400L1420 410L1500 500L1620 540V720Z" fill="#5a2a33" />
      <path d="M1260 400L1420 410L1500 500L1620 540V720H1320Z" fill="#3f1c27" />
      <g fill="#7b3f3c">
        <path d="M1090 430V300H1160V336H1240V270H1330V320H1430V430Z" />
        <path d="M1300 430V270H1330V320H1430V430Z" fill="#4f2630" />
        {repeat(12, (i) => (
          <path
            d={`M${1090 + i * 29} ${[300, 300, 300, 336, 336, 270, 270, 270, 320, 320, 320, 320][i]}v-13h15v13z`}
            fill={i > 7 ? '#4f2630' : '#7b3f3c'}
          />
        ))}
        <path d="M1190 430V384C1190 362 1222 362 1222 384V430Z" fill="#2a121b" />
        {each([1112, 1262, 1290, 1360, 1396], (x) => (
          <path d={`M${x} 356h9v20h-9z`} fill="#ffc06a" />
        ))}
      </g>
      <Palm x={1000} y={720} scale={0.9} dark="#2c1420" light="#4c2630" />
      <Palm x={1550} y={730} scale={1.1} dark="#24101b" light="#43212c" />
      <Dunes y={710} top="#7c3a38" bottom="#2f1420" flip />
      <Rocks seed={3} count={26} y={780} spread={110} color="#4a2029" shade="#2a1018" />
      <g transform="translate(905 860)">
        <path d="M-7 0L-3 -600H7L9 0Z" fill="#2b150d" />
        <path d="M-3 -600H2L2 0H-7Z" fill="#8d5a34" />
        <path d="M2 -640L14 -604H-10Z" fill="#e8d6ac" />
        {g.def}
        <g className="wave">
          <path
            d="M6 -590C90 -640 150 -560 250 -596C300 -612 330 -600 352 -586L318 -490L356 -392C290 -424 240 -366 160 -392C90 -414 60 -376 6 -390Z"
            fill={g.url}
          />
          <path
            d="M96 -606C128 -540 110 -470 126 -397M224 -590C250 -520 226 -450 240 -391"
            fill="none"
            stroke="#9c8560"
            strokeWidth="7"
            opacity=".55"
          />
        </g>
        <ellipse cx="4" cy="4" rx="60" ry="12" fill="#1c0b11" />
      </g>
    </>
  );
};
