import { each } from '../helpers.tsx';
import { Clouds, Dunes, Dust, Halo, Ridge, Sky, Sword } from '../primitives.tsx';

export const KhalidIbnAlWalid = () => {
  const brokenSwords = [
    [850, 800, 0.72, -16, 0.5],
    [935, 850, 0.9, 11, 0.34],
    [1010, 790, 0.66, -7, 0.62],
    [1075, 868, 0.86, -22, 0.42],
    [1330, 790, 0.68, 12, 0.55],
    [1400, 862, 0.92, -9, 0.38],
    [1470, 806, 0.74, 18, 0.5],
    [1540, 872, 0.88, 7, 0.3],
    [1262, 772, 0.52, -14, 0.6],
  ] as const;
  return (
    <>
      <Sky
        stops={[
          [0, '#2a1a1c'],
          [0.4, '#7f3b27'],
          [0.72, '#e2843a'],
          [1, '#ffc46e'],
        ]}
      />
      <Halo x={1190} y={520} r={560} color="#ffd68a" opacity={1} className="pulse" />
      <circle cx="1190" cy="520" r="118" fill="#fff0c2" />
      <Clouds y={260} color="#f7b271" opacity={0.45} seed={3} />
      <Clouds y={400} color="#5c2a20" opacity={0.35} seed={8} />
      <Ridge seed={9} y={640} height={90} segments={7} fill="#a3512c" />
      <Ridge seed={17} y={690} height={80} segments={8} fill="#74351f" />
      <Dunes y={720} top="#b8622f" bottom="#45200f" />
      {each(brokenSwords, ([x, y, s, rot, cut]) => (
        <>
          <ellipse cx={x} cy={y} rx={44 * s} ry={9 * s} fill="#240e05" opacity=".7" />
          <Sword x={x} y={y} scale={s} rotate={rot} cut={cut} />
        </>
      ))}
      <ellipse cx="1190" cy="850" rx="104" ry="19" fill="#240e05" opacity=".75" />
      <Sword x={1190} y={850} scale={1.36} rotate={3} cut={1} bright />
      <path d="M1112 852Q1150 818 1190 828T1282 854Q1190 884 1112 852Z" fill="#8c4721" />
      <Dust seed={6} color="#ffd9a0" />
    </>
  );
};
