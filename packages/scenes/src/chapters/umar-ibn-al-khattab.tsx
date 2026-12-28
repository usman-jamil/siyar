import { each, repeat } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { FirstMosque, Land, Room } from '../stage.tsx';

const FordWater = () => (
  <>
    <path d="M-20 650Q500 610 900 660T1620 640V800Q1200 850 800 800T-20 820Z" fill="#4f9296" />
    <path d="M-20 650Q500 610 900 660T1620 640V662Q1200 690 900 684T-20 676Z" fill="#8fc7c0" />
    <g className="pulse" stroke="#d9f3ea" strokeWidth="5" strokeLinecap="round">
      {repeat(20, (i) => (
        <path d={`M${60 + ((i * 211) % 1480)} ${700 + ((i * 37) % 90)}h${40 + (i % 4) * 22}`} />
      ))}
    </g>
  </>
);

export const scenes = {
  // The dry valleys where he grazed his father's camels.
  '1.0': () => (
    <>
      <Land light="noon" seed={401} hills="rocky" />
      <P.Rocks seed={402} count={34} y={700} spread={170} color="#a27a58" shade="#74533b" />
      <O.Saddle x={1250} y={810} s={1.05} />
      <O.Rope x={1450} y={830} s={0.9} />
      <P.WaterSkin x={1070} y={840} scale={0.7} />
    </>
  ),
  // A closed door in Makkah, with light under it.
  '2.0': () => (
    <>
      <Land light="night" seed={412} sun={[860, 200]} hills="none" ground={760} />
      <path d="M930 780V300H1620V780Z" fill="#54434c" />
      <path d="M930 300H1620V326H930Z" fill="#33283a" />
      {repeat(26, (i) => (
        <path
          d={`M${950 + ((i * 137) % 610)} ${360 + ((i * 59) % 390)}h36`}
          stroke="#66525a"
          strokeWidth="5"
        />
      ))}
      <O.Door x={1230} y={782} s={1.2} light="#ffc777" />
    </>
  ),
  // The news runs through the valley of Makkah.
  '2.4': () => (
    <>
      <Land light="dawn" seed={421} sun={[920, 500]} hills="rocky" />
      <O.Town x={1140} y={690} s={0.95} />
      <O.Town x={1330} y={790} s={1.1} color="#d6a070" shade="#9a6844" />
    </>
  ),
  // The road to Madinah.
  '3.0': () => (
    <>
      <Land light="dawn" seed={430} sun={[1160, 540]} />
      <O.Track to={1160} y={664} />
      <O.Town x={1300} y={680} s={0.6} />
      <P.Palm x={960} y={740} scale={1.1} dark="#46573a" light="#748a4e" />
      <P.Palm x={1450} y={760} scale={1.45} dark="#3d5035" light="#6a8349" />
      <P.Palm x={1550} y={740} scale={1.05} dark="#46573a" light="#748a4e" />
    </>
  ),
  // The treaty at Hudaybiyyah.
  '3.3': () => (
    <>
      <Land light="noon" seed={441} />
      <O.Tree x={1410} y={740} scale={2} dark="#5a7347" light="#87a05f" />
      <O.Mat x={1190} y={820} s={0.85} />
      <O.Page x={1170} y={824} s={1.15} />
      <O.Ink x={1350} y={832} s={0.9} />
    </>
  ),
  // "Without taking a different path from yours."
  '4.0': () => (
    <>
      <Land light="gold" seed={450} sun={[1180, 520]} />
      <circle cx="1180" cy="530" r="60" fill="#fff0c2" />
      <O.Track to={1180} y={666} color="#ffd28a" opacity={0.75} />
      <path d="M1130 760Q1010 740 860 700L850 706Q980 760 1090 800Z" fill="#ffd28a" opacity=".3" />
      <P.Rocks seed={452} count={22} y={720} spread={140} color="#7a3f28" shade="#4d2416" />
    </>
  ),
  // A garment with three patches.
  '5.0': () => (
    <>
      <Room light="day" seed={461} window={930} />
      <O.Mat x={1230} y={820} s={0.95} />
      <O.Folded x={1230} y={808} s={1.5} color="#cbb48c" shade="#a08a64" />
      <g strokeWidth="5" stroke="#6b4a30" strokeDasharray="9 6">
        <path d="M1130 664L1160 684H1230L1216 664Z" fill="#a8764a" />
        <path d="M1250 662L1270 690H1330L1316 662Z" fill="#8f8a5a" />
        <path d="M1196 688L1206 698H1290L1282 688Z" fill="#b98a6a" />
      </g>
      <P.Jar x={1500} y={800} scale={1.2} color="#b8683a" shade="#7e4223" />
    </>
  ),
  // The mosque he enlarged, as simple as before.
  '5.3': () => (
    <>
      <Land light="noon" seed={470} hills="soft" />
      <path d="M820 770V520H1620V770Z" fill="#cf9d6a" />
      {repeat(30, (i) => (
        <path
          d={`M${840 + ((i * 151) % 740)} ${560 + ((i * 47) % 190)}h40`}
          stroke="#a97650"
          strokeWidth="5"
        />
      ))}
      {each([900, 1040, 1320, 1460, 1580], (x) => (
        <path d={`M${x} 770V540H${x + 30}V770Z`} fill="#6b4028" />
      ))}
      <path d="M1140 770V610Q1140 566 1190 566T1240 610V770Z" fill="#5e3c28" />
      {repeat(38, (i) => (
        <path
          d={`M${800 + i * 22} 524q-16 -${16 + ((i * 7) % 16)} -34 ${8 + ((i * 5) % 14)}q24 -4 40 10z`}
          fill={i % 2 ? '#6f7a3c' : '#53602f'}
        />
      ))}
      <P.Palm x={870} y={810} scale={1.35} dark="#4b6a3c" light="#7d9c55" />
    </>
  ),
  // Jerusalem, its gate still closed.
  '6.0': () => (
    <>
      <Land light="dusk" seed={481} sun={[900, 480]} />
      <O.CityWall x={1240} y={720} s={0.95} color="#b98372" shade="#7f5552" />
      <O.Camp x={1080} y={840} s={0.55} color="#6b4850" shade="#452e38" lit="#ffb85e" />
    </>
  ),
  // Shoes and a rein at the edge of the water.
  '6.4': () => (
    <>
      <Land light="noon" seed={490} ground={630} />
      <FordWater />
      <path d="M700 920Q900 790 1200 800T1620 770V920Z" fill="#cda071" />
      <O.Sandals x={1190} y={850} s={1.3} />
      <O.Rope x={1400} y={856} s={0.8} />
    </>
  ),
  // The promise, in writing.
  '6.6': () => (
    <>
      <Room light="day" seed={501} window={950} />
      <O.Mat x={1250} y={810} s={1} />
      <O.Page x={1230} y={820} s={1.5} lines={7} />
      <O.Ink x={1470} y={826} s={1.1} />
      <O.Pen x={1390} y={830} s={0.9} r={-34} />
    </>
  ),
  // The gate opens in peace.
  '6.9': () => (
    <>
      <Land light="dawn" seed={511} sun={[1230, 480]} />
      <O.CityWall x={1230} y={710} s={1} open />
      <O.Track to={1230} y={716} color="#fff0c0" opacity={0.7} />
      <O.Tree x={1520} y={810} scale={1.2} dark="#5c6a3c" light="#808d52" />
    </>
  ),
  // One night in Ramadan.
  '7.0': () => (
    <>
      <FirstMosque light="night" seed={521} />
      {each(
        [
          [960, 760, 0.9],
          [1190, 800, 1.1],
          [1420, 770, 0.95],
        ] as const,
        ([x, y, s]) => (
          <O.Lamp x={x} y={y} s={s} glow={210} />
        ),
      )}
    </>
  ),
  // Food, clothing and a rope for a widow's family.
  '7.2': () => (
    <>
      <Land light="noon" seed={530} />
      <O.Town x={880} y={690} s={0.8} />
      <O.Sack x={1190} y={800} s={1.25} />
      <O.Sack x={1390} y={810} s={1.15} color="#c7a573" shade="#96774c" />
      <O.Folded x={1290} y={860} s={0.75} color="#5f9a94" shade="#3f7472" />
      <O.Rope x={1510} y={850} s={0.8} />
    </>
  ),
  // Rain after the drought.
  '7.3': () => (
    <>
      <Land light="storm" seed={541} />
      <P.Palm x={1010} y={740} scale={1.25} dark="#34483a" light="#5b7550" />
      <P.Palm x={1450} y={760} scale={1.6} dark="#2f4336" light="#54704b" />
      <O.Pool x={1230} y={820} s={0.85} />
      <O.Rain />
    </>
  ),
  // The dawn prayer.
  '7.5': () => <FirstMosque light="dawn" seed={551} />,
  // Morning over Madinah.
  '7.8': () => (
    <>
      <Land light="dawn" seed={560} sun={[1180, 520]} />
      <circle cx="1180" cy="530" r="62" fill="#fffbe6" />
      <O.Town x={1200} y={700} s={0.9} />
      <P.Palm x={960} y={780} scale={1.3} dark="#46573a" light="#748a4e" />
      <P.Palm x={1500} y={800} scale={1.6} dark="#3d5035" light="#6a8349" />
    </>
  ),
};
