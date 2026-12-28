import { each } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { FirstMosque, Land, Room } from '../stage.tsx';

export const scenes = {
  // Makhzum looked after war: the camp and the equipment.
  '1.0': () => (
    <>
      <Land light="noon" seed={1001} hills="rocky" />
      <P.Tent x={960} y={770} scale={0.95} color="#b98a5e" shade="#80583a" stripe="#8a3d2c" />
      <O.Lances x={1210} y={800} s={1} />
      <P.Shield x={1330} y={780} r={72} rotate={-8} />
      <O.Saddle x={1470} y={830} s={0.9} />
    </>
  ),
  // The archers' hill at Uhud, empty, with dust turning behind it.
  '1.5': () => (
    <>
      <Land light="gold" seed={1010} sun={[880, 480]} hills="none" ground={700}>
        <O.Mountain x={1330} y={775} s={0.8} color="#a8593a" shade="#6e3524" light="#d68a56" />
      </Land>

      <path d="M930 800Q960 690 1060 670T1240 700Q1290 740 1310 806Q1110 836 930 800Z" fill="#8a4a2c" />
      <path d="M1130 668Q1250 690 1310 806Q1230 822 1150 822Q1190 740 1130 668Z" fill="#5e2f1c" />
      <g className="drift" fill="#ffd9a0">
        <path d="M1600 640Q1500 660 1440 716Q1390 764 1310 806Q1460 836 1620 800Z" opacity=".22" />
        <path d="M1620 690Q1530 700 1470 744Q1410 786 1320 808Q1470 828 1620 806Z" opacity=".28" />
        <path d="M1620 740Q1550 744 1490 774Q1430 800 1350 812Q1490 824 1620 812Z" opacity=".34" />
      </g>
    </>
  ),
  // Awake at night, on the wrong side.
  '2.0': () => (
    <>
      <Land light="night" seed={1020} sun={[900, 210]} />
      <P.Tent x={1260} y={790} scale={1.25} color="#5e4a50" shade="#3d3038" stripe="#7a5a58" lit="#ffb85e" />
      <P.Shield x={1010} y={800} r={56} rotate={-14} />
    </>
  ),
  // His brother's letter.
  '2.3': () => (
    <>
      <Room light="lamp" seed={1031} window={940} />
      <O.Mat x={1240} y={810} s={0.9} />
      <O.Page x={1230} y={820} s={1.35} />
      <O.Lamp x={1450} y={800} s={1.05} glow={300} />
    </>
  ),
  // The road to Madinah.
  '2.6': () => (
    <>
      <Land light="dawn" seed={1040} sun={[1130, 520]} />
      <O.Track to={1130} y={666} />
      <O.Saddle x={1390} y={800} s={0.95} />
      <P.WaterSkin x={1240} y={850} scale={0.75} />
      <P.Rocks seed={1042} count={14} y={720} spread={150} color="#8d6a55" shade="#654838" />
    </>
  ),
  // North, to the edge of the Roman world.
  '3.0': () => (
    <>
      <Land light="dusk" seed={1051} sun={[960, 520]} />
      <O.Camp x={1210} y={720} s={0.85} color="#7d4c50" shade="#54333e" lit="#ffb85e" />
      <O.Banner x={1260} y={840} s={0.95} />
    </>
  ),
  // Nine swords broke. One Yemeni blade was left.
  '3.3': () => (
    <>
      <Land light="gold" seed={1060} sun={[1190, 500]} />
      {each(
        [
          [900, 790, 0.6, -16, 0.5],
          [990, 850, 0.75, 11, 0.34],
          [1060, 780, 0.55, -7, 0.62],
          [1120, 860, 0.7, -22, 0.42],
          [1330, 780, 0.58, 12, 0.55],
          [1390, 856, 0.78, -9, 0.38],
          [1450, 790, 0.62, 18, 0.5],
          [1530, 850, 0.74, 7, 0.3],
          [1270, 856, 0.6, -14, 0.6],
        ] as const,
        ([x, y, scale, rotate, cut]) => (
          <P.Sword x={x} y={y} scale={scale} rotate={rotate} cut={cut} />
        ),
      )}
      <P.Sword x={1200} y={820} scale={0.95} rotate={4} bright />
      <P.Dust seed={1061} color="#ffd9a0" />
    </>
  ),
  // The news is told in Madinah.
  '3.4': () => (
    <>
      <FirstMosque light="day" seed={1071} />
      <O.Pulpit x={1390} y={790} s={0.8} />
    </>
  ),
  // Makkah on the day of its conquest.
  '3.6': () => (
    <>
      <Land light="noon" seed={1081} hills="rocky" />
      <O.Town x={1240} y={700} s={1.05} />
      <O.Track to={1120} y={720} />
      <O.Banner x={1000} y={830} s={0.85} />
    </>
  ),
  // The mission that was a mistake: an empty plain and arms laid down.
  '3.7': () => (
    <>
      <Land light="storm" seed={1090} />
      <O.Lances x={1390} y={820} s={0.7} />
      <P.Shield x={1230} y={820} r={58} rotate={70} />
      <path d="M1000 846L1190 820" stroke="#8d857a" strokeWidth="13" strokeLinecap="round" />
      <path d="M1160 806L1172 842" stroke="#5b4a34" strokeWidth="11" strokeLinecap="round" />
    </>
  ),
  // A resting place on the journey.
  '4.0': () => (
    <>
      <Land light="noon" seed={1101} />
      <P.Palm x={1010} y={740} scale={1.3} dark="#4b6a3c" light="#7d9c55" />
      <P.Tent x={1300} y={790} scale={1.05} color="#c9a678" shade="#8f6e4a" stripe="#8a3d2c" />
      <O.Mat x={1080} y={840} s={0.42} />
    </>
  ),
  // Armour given in the path of Allah.
  '4.2': () => (
    <>
      <Room light="day" seed={1111} door={930} />
      <O.Mail x={1230} y={790} s={1.05} />
      <O.Helmet x={1440} y={780} s={1} />
    </>
  ),
  // The armies of Abu Bakr set out.
  '5.0': () => (
    <>
      <Land light="dawn" seed={1120} sun={[930, 510]} />
      {each([960, 1130, 1310], (x, i) => (
        <O.Banner
          x={x}
          y={790 + (i % 2) * 34}
          s={0.75 + (i % 2) * 0.16}
          color={['#f3ead6', '#c0563f', '#4f7a55'][i]}
          shade={['#c9b993', '#8a3a2a', '#355a40'][i]}
        />
      ))}
      <O.Camp x={1200} y={710} s={0.6} color="#a0785e" shade="#6c4c3c" />
    </>
  ),
  // Al-Hirah, near the great river.
  '5.2': () => (
    <>
      <Land light="noon" seed={1131} hills="none" ground={600}>
        <O.CityWall x={1290} y={672} s={0.62} />
      </Land>

      <path d="M-20 700Q500 660 900 700T1620 690V810Q1200 850 800 810T-20 830Z" fill="#4f9296" />
      <path d="M-20 700Q500 660 900 700T1620 690V708Q1200 730 900 718T-20 722Z" fill="#8fc7c0" />
      <P.Palm x={960} y={690} scale={1} dark="#4b6a3c" light="#7d9c55" />
      <P.Palm x={1540} y={870} scale={1.7} dark="#46643a" light="#76954f" />
    </>
  ),
  // Through the desert without a road.
  '5.3': () => (
    <>
      <Land light="night" seed={1140} sun={[880, 230]} hills="none" />
      <P.Dunes y={720} top="#474e5e" bottom="#1d212c" flip />
      <P.WaterSkin x={1170} y={820} scale={1.05} />
      <P.WaterSkin x={1390} y={850} scale={0.9} />
      <O.Saddle x={1300} y={770} s={0.8} color="#7a4a4a" />
    </>
  ),
  // The plateau and the ravine of Yarmuk.
  '5.4': () => (
    <>
      <Land light="gold" seed={1151} sun={[1210, 470]} />
      <path d="M-20 920V716L420 690L760 700L980 672L1120 700L1096 760L1150 800L1130 920Z" fill="#a3512c" />
      <path d="M1120 700L1096 760L1150 800L1130 920H1010L1050 810L1010 756L1060 690Z" fill="#6e3520" />
      <path d="M1130 920L1150 800L1240 770L1330 806L1370 920Z" fill="#3a1a10" />
      <path d="M1370 920L1330 806L1376 752L1340 700L1480 660L1620 670V920Z" fill="#8f4626" />
      <path d="M1370 920L1330 806L1376 752L1340 700L1420 678L1450 756L1410 812L1460 920Z" fill="#c4673a" />
      <O.Camp x={1480} y={672} s={0.26} color="#7a4028" shade="#4a2416" />
    </>
  ),
  // The letter that took away his command.
  '5.5': () => (
    <>
      <path d="M-20 0H1620V920H-20Z" fill="#6b4a38" />
      <path d="M700 -20L1180 120L1660 -20V-60H700Z" fill="#4a3024" />
      {each([760, 900, 1040, 1320, 1460, 1600], (x) => (
        <path d={`M1180 90L${x} 700`} stroke="#5b3d2e" strokeWidth="12" />
      ))}
      <path d="M-20 690H1620V920H-20Z" fill="#8a6248" />
      <O.Mat x={1240} y={820} s={0.9} color="#a8463a" stripe="#d9a76a" />
      <O.Page x={1170} y={824} s={1.1} />
      <O.Helmet x={1470} y={810} s={1.05} />
      <O.Lamp x={1010} y={780} s={1} glow={330} />
    </>
  ),
  // Outside Jerusalem.
  '5.8': () => (
    <>
      <Land light="dawn" seed={1160} sun={[930, 490]} />
      <O.CityWall x={1250} y={710} s={0.95} />
      <O.Tree x={960} y={830} scale={1.2} dark="#5c6a3c" light="#808d52" />
      <O.Banner x={1440} y={860} s={0.6} />
    </>
  ),
  // Armour beside a bed.
  '5.10': () => (
    <>
      <Room light="lamp" seed={1171} window={930} />
      <O.Bed x={1180} y={780} s={0.8} cover="#8a5a4a" shade="#5e3b32" />
      <O.Mail x={1430} y={850} s={0.75} />
      <O.Helmet x={1540} y={790} s={0.85} />
      <P.Sword x={1210} y={862} scale={0.6} rotate={84} bright />
    </>
  ),
  // He came late, and made up for it.
  '5.13': () => (
    <>
      <Land light="dawn" seed={1181} sun={[1180, 520]} />
      <circle cx="1180" cy="530" r="64" fill="#fffbe6" />
      <O.Track to={1180} y={668} color="#fff0c0" opacity={0.75} />
      <P.Sword x={1430} y={850} scale={1.05} rotate={3} bright />
    </>
  ),
};
