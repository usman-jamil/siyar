import { repeat } from '../helpers.tsx';
import { Dunes, Flame, Halo, Ridge, Sky, Stars, Tent } from '../primitives.tsx';

export const AlKhansa = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#160f2c'],
          [0.5, '#45285a'],
          [0.82, '#b8576a'],
          [1, '#e98a6a'],
        ]}
      />
      <Stars seed={9} count={190} maxY={520} />
      <Halo x={1190} y={210} r={400} color="#ff9a45" opacity={0.8} className="pulse" />
      <Ridge seed={14} y={640} height={130} segments={7} fill="#5b3259" />
      <path
        d="M760 720L900 560L960 550L1060 390L1110 372L1190 250L1262 330L1300 420L1390 470L1470 600L1620 690V760H760Z"
        fill="#3d2347"
      />
      <path
        d="M1190 250L1262 330L1300 420L1390 470L1470 600L1620 690V760H1220L1270 560L1200 420Z"
        fill="#241433"
      />
      <path d="M1190 250L1110 372L1150 400L1182 330L1210 380L1262 330Z" fill="#8a4256" />
      <path d="M1060 390L1110 372L1150 400L1090 500Z" fill="#6d3850" />
      <path d="M1162 262h58l-8 14h-42z" fill="#1b0d18" />
      <Flame x={1191} y={262} scale={1.15} />
      <Flame x={1176} y={262} scale={0.6} />
      <Flame x={1208} y={262} scale={0.65} />
      <Dunes y={730} top="#3a1f3b" bottom="#150b1c" />
      <Tent x={880} y={770} scale={0.56} color="#6b3a43" shade="#43222f" stripe="#a3625a" lit="#ffb85e" />
      <Tent x={1420} y={782} scale={0.68} color="#74404a" shade="#482533" stripe="#ab6a60" lit="#ffb85e" />
      <Tent x={1130} y={760} scale={0.42} color="#5e333f" shade="#3b1e2c" stripe="#925650" />
      <g transform="translate(1180 850)">
        <path d="M-240 26Q0 -14 250 22L232 60H-222Z" fill="#241124" />
        <path d="M-118 6L-20 -34L96 -8L-4 34Z" fill="#f1dfba" />
        <path d="M-20 -34L96 -8L90 2L-14 -22Z" fill="#c8ae82" />
        {repeat(5, (i) => (
          <path
            d={`M${-82 + i * 9} ${4 + i * 5}l${62 - i * 3} -${23 - i}`}
            stroke="#6b4a3a"
            strokeWidth="3"
          />
        ))}
        <path d="M40 14L150 -104" stroke="#c18a4c" strokeWidth="8" strokeLinecap="round" />
        <path d="M40 14l16 -8 -8 -7z" fill="#1a0c12" />
        <g transform="translate(150 14)">
          <path d="M-26 0V-32H26V0Q0 12 -26 0Z" fill="#8a4a35" />
          <ellipse cy="-32" rx="26" ry="8" fill="#150b14" />
        </g>
      </g>
    </>
  );
};
