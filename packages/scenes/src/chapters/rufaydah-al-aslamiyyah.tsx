import { each, repeat } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { FirstMosque, Land, Room } from '../stage.tsx';

export const scenes = {
  // A lamp seen for a moment through an open door.
  '1.0': () => (
    <>
      <Land light="night" seed={1801} sun={[860, 210]} hills="none" ground={690} />
      <path d="M940 776V320H1620V776Z" fill="#54434c" />
      <path d="M940 320H1620V346H940Z" fill="#33283a" />
      {repeat(24, (i) => (
        <path
          d={`M${960 + ((i * 137) % 600)} ${380 + ((i * 59) % 370)}h36`}
          stroke="#66525a"
          strokeWidth="5"
        />
      ))}
      <path d="M1120 778V480Q1120 420 1180 420H1280Q1340 420 1340 480V778Z" fill="#2e1c14" />
      <path d="M1140 778V486Q1140 440 1186 440H1274Q1320 440 1320 486V778Z" fill="#c98544" />
      <path className="pulse" d="M1140 778H1320L1440 920H1020Z" fill="#ffc777" opacity=".4" />
      <O.Lamp x={1225} y={770} s={0.95} glow={230} />
    </>
  ),
  // Knowledge passed from hand to hand.
  '1.3': () => (
    <>
      <Room light="day" seed={1811} window={930} />
      <O.Mortar x={1180} y={800} s={1.15} />
      <O.Herbs x={1390} y={810} s={1.05} />
      <O.Bandages x={1500} y={856} s={0.6} />
    </>
  ),
  // The Prophet ﷺ comes to Madinah.
  '2.0': () => (
    <>
      <Land light="dawn" seed={1820} sun={[950, 500]} />
      <O.Town x={1250} y={700} s={0.9} />
      <P.Palm x={1010} y={770} scale={1.4} dark="#46573a" light="#748a4e" />
      <P.Palm x={1520} y={790} scale={1.6} dark="#3d5035" light="#6a8349" />
    </>
  ),
  // Sitting up at night with somebody in pain.
  '2.3': () => (
    <>
      <Room light="night" seed={1831} window={950} />
      <O.Bandages x={1210} y={810} s={1} />
      <P.Jar x={1470} y={800} scale={1.3} color="#8a5038" shade="#582f23" />
      <O.Lamp x={1350} y={820} s={1} glow={290} />
    </>
  ),
  // Mud brick, palm leaves and palm trunks.
  '3.0': () => <FirstMosque light="day" seed={1841} />,
  // A tent beside the prayer rows.
  '3.2': () => (
    <>
      <Land light="noon" seed={1850} hills="none" ground={690}>
        <path d="M700 760V500H1620V760Z" fill="#cf9d6a" />
        {each([780, 900, 1020, 1140, 1260, 1380, 1500], (x) => (
          <path d={`M${x} 760V510H${x + 22}V760Z`} fill="#6b4028" />
        ))}
        {repeat(42, (i) => (
          <path
            d={`M${680 + i * 23} 506q-16 -${16 + ((i * 7) % 16)} -34 ${8 + ((i * 5) % 14)}q24 -4 40 10z`}
            fill={i % 2 ? '#6f7a3c' : '#53602f'}
          />
        ))}
      </Land>

      <P.Tent x={1240} y={820} scale={1.2} color="#eadbb9" shade="#b59c74" stripe="#5f9a94" />
      <P.Jar x={1470} y={840} scale={0.95} color="#b8683a" shade="#7e4223" />
    </>
  ),
  // The trench outside Madinah, in winter wind.
  '4.0': () => (
    <>
      <Land light="storm" seed={1861} />
      <O.Camp x={1300} y={690} s={0.5} color="#6d655a" shade="#474038" lit="#e9b566" />
      <path d="M-20 850Q800 716 1620 730V812Q800 800 -20 940Z" fill="#2a2420" />
      <path d="M-20 850Q800 716 1620 730V748Q800 738 -20 874Z" fill="#a08e72" />
      <path d="M-20 940Q800 800 1620 812V850Q800 836 -20 980Z" fill="#6f614d" />
      {repeat(12, (i) => (
        <path d={`M${800 + i * 68} ${884 - i * 3}q34 -${30 + ((i * 11) % 20)} 72 0z`} fill="#8f7f66" />
      ))}
      <P.Dust seed={1862} color="#d8d2c0" />
    </>
  ),
  // "Put him in Rufaydah's tent."
  '4.3': () => (
    <>
      <Land light="night" seed={1870} sun={[880, 210]} hills="none" ground={700}>
        <path d="M700 760V540H1620V760Z" fill="#463c48" />
      </Land>

      <P.Tent x={1240} y={800} scale={1.35} color="#8a7a70" shade="#574a4c" stripe="#5f8f8b" lit="#ffc777" />
    </>
  ),
  // Linen, water and a low bed.
  '4.5': () => (
    <>
      <path d="M-20 0H1620V920H-20Z" fill="#c4ab84" />
      <path d="M700 -20L1180 110L1660 -20V-60H700Z" fill="#8f7650" />
      {each([700, 860, 1010, 1350, 1500, 1660], (x) => (
        <path d={`M1180 90L${x} 690`} stroke="#ab9270" strokeWidth="13" />
      ))}
      <path d="M-20 670H1620V920H-20Z" fill="#a27d58" />
      <path className="pulse" d="M1080 670L1180 130L1290 670L1420 920H940Z" fill="#fff3cf" opacity=".35" />
      <O.Bed x={1310} y={780} s={0.85} cover="#e9dcc0" shade="#c2ae88" />
      <P.Jar x={1020} y={800} scale={1.2} color="#b8683a" shade="#7e4223" />
      <O.Bandages x={1190} y={860} s={0.7} />
    </>
  ),
  // The night the wound opened. The lamp still burns.
  '4.8': () => (
    <>
      <Land light="night" seed={1881} sun={[930, 200]} hills="soft" />
      <P.Tent x={1390} y={780} scale={1} color="#5e4a50" shade="#3d3038" stripe="#5f8f8b" />
      <O.Lamp x={1130} y={840} s={1.15} glow={290} />
    </>
  ),
  // Trust, morning and evening.
  '5.0': () => (
    <>
      <Land light="dawn" seed={1890} sun={[930, 490]} />
      <P.Tent x={1270} y={810} scale={1.35} color="#eadbb9" shade="#b59c74" stripe="#5f9a94" />
      <O.Mortar x={1010} y={850} s={0.65} />
    </>
  ),
  // The campaign of Khaybar.
  '6.0': () => (
    <>
      <Land light="gold" seed={1901} sun={[930, 500]} />
      <O.Fort x={1370} y={700} s={0.75} color="#a8593a" shade="#6e3524" />
      <P.Tent x={1090} y={810} scale={0.9} color="#d9b98a" shade="#94704a" stripe="#5f8f8b" />
      <O.Bandages x={1310} y={850} s={0.7} />
    </>
  ),
  // The idea did not disappear.
  '6.3': () => (
    <>
      <Room light="day" seed={1911} door={930} />
      <O.Bed x={1370} y={750} s={0.65} cover="#e9dcc0" shade="#c2ae88" />
      <O.Bandages x={1160} y={820} s={0.8} />
      <O.Herbs x={1340} y={850} s={0.75} />
      <P.Jar x={1500} y={850} scale={1.05} color="#5f8f8b" shade="#3b6466" />
    </>
  ),
  // Morning light at the door of the tent.
  '6.6': () => (
    <>
      <Land light="dawn" seed={1920} sun={[1130, 510]} />
      <circle cx="1130" cy="520" r="58" fill="#fffbe6" />
      <P.Tent x={1400} y={800} scale={1.15} color="#eadbb9" shade="#b59c74" stripe="#5f9a94" />
      <P.Palm x={930} y={780} scale={1.35} dark="#46573a" light="#748a4e" />
    </>
  ),
};
