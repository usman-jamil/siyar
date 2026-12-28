import { each } from '../helpers.tsx';
import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { Land, Room } from '../stage.tsx';

export const scenes = {
  // The houses of Banu al-Najjar.
  '1.0': () => (
    <>
      <Land light="noon" seed={2001} />
      <O.Town x={1210} y={680} s={0.85} />
      <P.House x={1270} y={810} width={300} height={220} color="#cf9d6a" shade="#93603b" />
      <P.Palm x={1010} y={790} scale={1.55} dark="#4b6a3c" light="#7d9c55" />
    </>
  ),
  // Wood on a carpenter's bench: how can this be a god?
  '2.0': () => (
    <>
      <Room light="day" seed={2011} window={930} />
      <O.Bench x={1270} y={810} s={1.15} />
    </>
  ),
  // Palm gardens, and a man who asked to marry her.
  '2.5': () => (
    <>
      <Land light="gold" seed={2020} sun={[1180, 500]} />
      {each(
        [
          [930, 740, 1.2],
          [1060, 710, 0.95],
          [1330, 720, 1.05],
          [1440, 780, 1.6],
          [1560, 740, 1.2],
        ] as const,
        ([x, y, k]) => (
          <P.Palm x={x} y={y} scale={k} dark="#3b3a22" light="#74702f" />
        ),
      )}
      <O.Pool x={1190} y={820} s={0.7} color="#a8743e" light="#ffe2a0" />
    </>
  ),
  // The dowry: no gold, one empty box.
  '2.7': () => (
    <>
      <Room light="lamp" seed={2031} window={940} />
      <O.Chest x={1260} y={810} s={1.15} open />
      <O.Lamp x={1490} y={800} s={1} glow={300} />
    </>
  ),
  // A small pair of sandals beside a large pair.
  '3.0': () => (
    <>
      <Room light="day" seed={2041} door={940} />
      <O.Sandals x={1190} y={810} s={1.75} />
      <O.Sandals x={1410} y={830} s={1.05} />
    </>
  ),
  // The empty cage of the nughayr.
  '3.3': () => (
    <>
      <Room light="day" seed={2051} window={950} />
      <path d="M1100 660H1420V690H1100Z" fill="#a06a3e" />
      <path d="M1120 690H1146V830H1120ZM1374 690H1400V830H1374Z" fill="#6b3d22" />
      <O.Cage x={1250} y={658} s={1.25} />
    </>
  ),
  // Barley loaves on a cloth.
  '3.4': () => (
    <>
      <Room light="day" seed={2061} door={930} />
      <O.Mat x={1260} y={810} s={1} color="#efe1c4" stripe="#c98a6a" />
      <O.Loaves x={1250} y={800} s={1.35} />
      <O.Bowl x={1480} y={820} s={0.75} food="#d9a441" />
    </>
  ),
  // Waterskins on the slope of Uhud.
  '3.6': () => (
    <>
      <Land light="gold" seed={2070} sun={[900, 490]} hills="none" ground={700}>
        <O.Mountain x={1260} y={775} s={0.95} color="#a8593a" shade="#6e3524" light="#d68a56" />
      </Land>

      <P.WaterSkin x={1130} y={840} scale={1.05} />
      <P.WaterSkin x={1360} y={850} scale={0.9} />
    </>
  ),
  // The dagger at Hunayn.
  '3.7': () => (
    <>
      <Land light="noon" seed={2081} hills="rocky" />
      <O.Folded x={1240} y={840} s={1.4} color="#a8463a" shade="#7d302a" band="#e0b67a" />
      <O.Dagger x={1170} y={690} s={1.05} r={-6} />
    </>
  ),
  // The hardest night.
  '4.0': () => (
    <>
      <Room light="night" seed={2091} window={950} />
      <O.Bed x={1370} y={770} s={0.6} cover="#8a86a0" shade="#605c78" />
      <O.Lamp x={1130} y={810} s={1.05} glow={300} />
    </>
  ),
  // His dinner, served quietly.
  '4.3': () => (
    <>
      <Room light="lamp" seed={2101} />
      <O.Mat x={1250} y={810} s={0.9} />
      <O.Bowl x={1180} y={806} s={0.95} />
      <O.Loaves x={1370} y={816} s={0.65} />
      <O.Lamp x={1010} y={760} s={0.95} glow={300} />
    </>
  ),
  // A date for a newborn son.
  '4.8': () => (
    <>
      <Room light="day" seed={2111} door={930} />
      <O.Dates x={1230} y={810} s={1.35} />
      <O.Folded x={1460} y={820} s={0.75} color="#f3ead6" shade="#cdbb97" />
    </>
  ),
  // Footsteps heard in Paradise: only light, and an open way.
  '5.0': () => (
    <>
      <Land light="dawn" seed={2120} sun={[1190, 480]} hills="none" />
      <P.Halo x={1190} y={560} r={520} color="#fffbe6" opacity={0.85} className="pulse" />
      <O.Track to={1190} y={666} color="#fffbe6" opacity={0.85} />
      <O.Tree x={1000} y={760} scale={1.5} dark="#6f8a55" light="#a5bd7c" />
      <O.Tree x={1440} y={780} scale={1.9} dark="#668250" light="#9bb573" />
    </>
  ),
  // A garden given away for what is better.
  '6.0': () => (
    <>
      <Land light="noon" seed={2131} hills="none" />
      <P.Palm x={940} y={740} scale={1.3} dark="#4b6a3c" light="#7d9c55" />
      <P.Palm x={1450} y={740} scale={1.5} dark="#46643a" light="#76954f" />
      <P.Palm x={1550} y={780} scale={1.7} dark="#4b6a3c" light="#7d9c55" />
      <O.Well x={1220} y={800} scale={1.1} />
    </>
  ),
  // Anas, and more than two thousand hadith.
  '6.2': () => (
    <>
      <Room light="lamp" seed={2141} window={930} />
      <O.Mat x={1240} y={810} s={1} />
      <O.Page x={1170} y={820} s={1.2} />
      <O.Books x={1420} y={800} s={0.85} />
      <O.Lamp x={1020} y={760} s={0.9} glow={270} />
    </>
  ),
  // A bottle of perfume.
  '6.4': () => (
    <>
      <Room light="day" seed={2151} window={950} />
      <O.Folded x={1250} y={820} s={1.3} color="#c08a5a" shade="#8f6038" />
      <O.Bottle x={1250} y={704} s={1.3} />
    </>
  ),
  // What she had was a home.
  '6.5': () => (
    <>
      <Land light="dusk" seed={2160} sun={[930, 530]} />
      <P.House x={1110} y={810} width={370} height={270} color="#8a5548" shade="#5a3640" lit="#ffc777" />
      <P.Palm x={1540} y={810} scale={1.75} dark="#2a2430" light="#483a42" />
      <P.Jar x={1060} y={830} scale={0.9} color="#a4583a" shade="#6d3622" />
    </>
  ),
};
