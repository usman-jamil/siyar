import { each } from '../helpers.tsx';
import { Clouds, Dunes, Halo, Ridge, Rocks, Shield, Sky, Sword, WaterSkin } from '../primitives.tsx';

const Arrow = ({ x, y, rotate }: { x: number; y: number; rotate: number }) => {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d="M0 0V-118" stroke="#2b1512" strokeWidth="5" />
      <path d="M0 -118l-11 -22v34zM0 -118l11 -22v34z" fill="#efe0c4" />
    </g>
  );
};

export const NusaybahBintKaab = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#4d7c93'],
          [0.5, '#c8c3a8'],
          [1, '#f4d6a4'],
        ]}
      />
      <Halo x={700} y={260} r={380} color="#fff3cf" opacity={0.7} />
      <Clouds y={180} color="#ffffff" opacity={0.45} seed={2} />
      <Ridge seed={41} y={560} height={90} segments={7} fill="#b88f82" />
      <path
        d="M640 700L760 560L850 540L930 420L1010 400L1090 290L1170 320L1250 220L1340 290L1410 270L1500 390L1620 440V720Z"
        fill="#b2553f"
      />
      <path d="M1250 220L1340 290L1410 270L1500 390L1620 440V720H1240L1290 520L1230 380Z" fill="#7d3430" />
      <path d="M930 420L1010 400L1090 290L1120 420L1050 540L1090 700H900L960 560Z" fill="#cf7350" />
      <path
        d="M1340 290L1370 430L1330 560L1400 700M1170 320L1190 460"
        stroke="#5c2325"
        strokeWidth="7"
        fill="none"
        opacity=".6"
      />
      <Dunes y={690} top="#c9915f" bottom="#6b3a28" />
      <path d="M720 706C780 660 860 660 910 704Z" fill="#9b5b41" />
      <Rocks seed={11} count={30} y={740} spread={130} color="#8a4e39" shade="#56291f" />
      {each(
        [
          [800, 800, -14],
          [872, 836, 9],
          [1452, 792, 13],
          [1525, 848, -8],
          [1390, 760, 4],
          [960, 768, 18],
        ],
        ([x, y, rot]) => (
          <Arrow x={x} y={y} rotate={rot} />
        ),
      )}
      <Shield x={1300} y={730} r={112} rotate={-8} />
      <ellipse cx="1190" cy="846" rx="70" ry="13" fill="#2f120c" opacity=".6" />
      <Sword x={1190} y={846} scale={1.02} rotate={-9} cut={1} bright />
      <WaterSkin x={1010} y={850} scale={1.3} rotate={-3} />
      <path d="M930 846Q880 872 800 868Q880 890 990 868Z" fill="#74b3b8" opacity=".75" />
    </>
  );
};
