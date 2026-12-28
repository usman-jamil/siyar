import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { FirstMosque, Land, Room } from '../stage.tsx';

export const scenes = {
  // A cloth stall in the market of Makkah.
  '1.0': () => (
    <>
      <Land light="noon" seed={201} hills="rocky" />
      <O.Town x={820} y={664} s={0.8} />
      <path d="M930 830V440H950V830ZM1500 830V420H1520V830Z" fill="#5b3a22" />
      <path
        className="wave"
        d="M890 452L960 380H1490L1570 436Q1480 470 1400 442T1230 446T1060 444T890 452Z"
        fill="#b8573f"
      />
      <path
        d="M960 380H1080L1060 444Q980 440 890 452ZM1200 380H1330L1330 444Q1280 452 1230 446Z"
        fill="#e8cfa0"
      />
      <path d="M960 740H1500V764H960ZM980 764V850H1000V764ZM1460 764V850H1480V764Z" fill="#7a4a2a" />
      <O.Bolts x={1130} y={738} s={0.86} />
      <O.Folded x={1390} y={738} s={0.7} color="#5f9a94" shade="#3f7472" />
    </>
  ),
  // Two houses that trust one another, at night.
  '2.0': () => (
    <>
      <Land light="night" seed={214} sun={[860, 220]} hills="rocky" />
      <O.Town x={1240} y={640} s={0.9} color="#4a4a5c" shade="#343446" lit="#e9b566" />
      <P.House x={930} y={770} width={230} height={170} color="#6a5560" shade="#463a48" lit="#ffc777" />
      <P.House x={1330} y={780} width={250} height={190} color="#705a60" shade="#4a3d48" lit="#ffc777" />
    </>
  ),
  // The rope that held Bilal, untied.
  '2.5': () => (
    <>
      <Land light="dawn" seed={223} sun={[1300, 520]} />
      <P.Rocks seed={224} count={18} y={720} spread={150} color="#8d6a55" shade="#654838" />
      <path d="M1000 800L1040 690L1190 660L1310 700L1350 806Q1170 840 1000 800Z" fill="#8a6a58" />
      <path d="M1190 660L1310 700L1350 806Q1290 826 1230 824Z" fill="#634a3e" />
      <O.Rope x={1100} y={860} s={1.15} loose />
    </>
  ),
  // The courtyard where he recited the Quran.
  '3.0': () => (
    <>
      <Land light="noon" seed={231} hills="none" />
      <P.Palm x={1500} y={700} scale={1.4} dark="#4b6a3c" light="#7d9c55" />
      <path d="M760 720V430H1620V720Z" fill="#cf9d6a" />
      <path d="M760 430H1620V452H760Z" fill="#93603b" />
      <path d="M860 720V540Q860 500 900 500H950Q990 500 990 540V720Z" fill="#6b4028" />
      <O.Mat x={1240} y={810} s={0.8} />
      <O.BookStand x={1240} y={806} s={0.9} />
    </>
  ),
  // Two saddles, packed for the Hijrah.
  '3.3': () => (
    <>
      <Room light="day" seed={241} door={940} />
      <O.Saddle x={1230} y={760} s={0.95} />
      <O.Saddle x={1440} y={830} s={1.05} color="#3f7f8a" />
      <P.WaterSkin x={1130} y={842} scale={0.85} />
      <O.Rope x={1010} y={800} s={0.7} />
    </>
  ),
  // The mountain of Thawr at night. The cave is only a dark opening.
  '3.5': () => (
    <>
      <Land light="night" seed={250} sun={[900, 230]} hills="soft" ground={740} />
      <O.Mountain x={1230} y={780} s={1.05} color="#3a4356" shade="#262e3e" light="#56627a" />
      <path d="M1150 610Q1160 552 1204 548Q1250 556 1256 612Q1200 628 1150 610Z" fill="#0b0f18" />
      <P.Rocks seed={252} count={22} y={790} spread={90} color="#4a5266" shade="#2a3040" />
    </>
  ),
  // Everything he owned, given away.
  '3.7': () => (
    <>
      <Room light="day" seed={261} window={960} />
      <O.Chest x={1390} y={800} s={1.05} open />
      <O.Coins x={1120} y={800} s={0.9} />
    </>
  ),
  // Mount Uhud, standing firm.
  '4.0': () => (
    <>
      <Land light="gold" seed={270} sun={[900, 480]} hills="none" ground={700}>
        <O.Mountain x={1180} y={775} s={1.05} color="#a8593a" shade="#6e3524" light="#d68a56" />
      </Land>

      <P.Palm x={860} y={800} scale={0.9} dark="#3b3a22" light="#66602f" />
      <P.Rocks seed={272} count={26} y={760} spread={120} color="#7a3f28" shade="#4d2416" />
    </>
  ),
  // The place of prayer, waiting.
  '5.0': () => <FirstMosque light="dawn" seed={281} />,
  // An army goes out so that the poor keep their right.
  '5.4': () => (
    <>
      <Land light="gold" seed={291} sun={[960, 500]} />
      <O.Camp x={1220} y={700} s={0.9} color="#9a6040" shade="#5e3524" />
      <O.Banner x={1250} y={820} s={0.95} />
      <O.Sack x={1090} y={830} s={0.75} />
      <P.Shield x={1470} y={790} r={62} rotate={-8} />
    </>
  ),
  // What the Quran was first collected from.
  '5.5': () => (
    <>
      <Room light="lamp" seed={301} window={930} />
      <O.Mat x={1240} y={810} s={1.05} />
      <O.FirstPages x={1230} y={820} s={1.05} />
      <O.Page x={1420} y={790} s={0.8} r={6} />
      <O.Lamp x={1040} y={760} s={1} />
    </>
  ),
  // The sun sets over Madinah.
  '5.7': () => (
    <>
      <Land light="dusk" seed={310} sun={[1000, 560]} />
      <circle cx="1000" cy="560" r="58" fill="#ffe7b8" />
      <O.Town x={1280} y={680} s={0.95} color="#7d4c50" shade="#54333e" />
      <P.Palm x={1130} y={780} scale={1.3} dark="#2d2733" light="#4c3d44" />
      <P.Palm x={1530} y={800} scale={1.5} dark="#2a2430" light="#483a42" />
    </>
  ),
};
