import { repeat } from '../helpers.tsx';
import { Dunes, Halo, Ridge, Sky, Stars, WaterSkin } from '../primitives.tsx';

export const AbuBakrAlSiddiq = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#0d1c33'],
          [0.6, '#2b4a63'],
          [1, '#d08a5a'],
        ]}
      />
      <Stars seed={4} count={150} maxY={480} />
      <Halo x={1130} y={250} r={210} color="#fff0c4" opacity={0.55} />
      <circle cx="1130" cy="250" r="44" fill="#fff4d6" />
      <circle cx="1150" cy="240" r="40" fill="#213c56" />
      <Ridge seed={7} y={590} height={150} segments={9} fill="#3a4a59" />
      <Ridge seed={12} y={650} height={120} segments={12} fill="#2a333f" jagged />
      <g fill="#ffc873">
        {repeat(16, (i) => (
          <rect x={950 + i * 22 + (i % 3) * 5} y={640 + ((i * 7) % 22)} width="5" height="5" />
        ))}
      </g>
      <Dunes y={700} top="#332a2b" bottom="#1d1719" />
      <path
        fillRule="evenodd"
        d="M-20 -20H1620V920H-20ZM800 720C770 560 790 380 880 250C960 140 1130 100 1270 170C1410 240 1470 400 1470 560C1470 640 1450 690 1430 740C1230 700 1000 690 800 720Z"
        fill="#17100e"
      />
      <path
        d="M800 720C770 560 790 380 880 250C960 140 1130 100 1270 170C1410 240 1470 400 1470 560L1520 560C1520 360 1450 190 1290 116C1110 50 920 100 836 216C740 350 716 560 752 734Z"
        fill="#33221b"
      />
      <path d="M880 250C960 140 1130 100 1270 170L1290 116C1110 50 920 100 836 216Z" fill="#5a3a29" />
      <path
        d="M-20 780C300 730 560 760 800 720C1000 690 1230 700 1430 740L1620 770V920H-20Z"
        fill="#241814"
      />
      <path
        d="M800 720C1000 690 1230 700 1430 740L1360 800C1180 770 960 780 860 800Z"
        fill="#6d4a35"
        opacity=".8"
      />
      <WaterSkin x={1010} y={800} scale={1.05} />
      <g transform="translate(1235 792)">
        <ellipse cy="4" rx="86" ry="10" opacity=".35" />
        <path d="M-70 0C-86 -50 -44 -84 -12 -92L14 -92C50 -82 84 -48 68 0Z" fill="#b99466" />
        <path d="M14 -92C50 -82 84 -48 68 0H14C52 -34 40 -70 2 -92Z" fill="#7f5f3e" />
        <path d="M-20 -88H22L30 -118L0 -104L-26 -120Z" fill="#cfae7e" />
        <path
          d="M-26 -92H28M22 -90Q64 -70 78 -30"
          fill="none"
          stroke="#a63d2c"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>
    </>
  );
};
