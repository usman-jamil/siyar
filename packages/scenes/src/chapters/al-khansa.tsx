import * as P from '../primitives.tsx';
import * as O from '../props.tsx';
import { FirstMosque, Land, Room } from '../stage.tsx';

export const scenes = {
  // The desert, which a good poem crossed faster than a caravan.
  '1.0': () => (
    <>
      <Land light="gold" seed={1601} sun={[1150, 500]} hills="none" />
      <circle cx="1150" cy="500" r="72" fill="#fff0c2" />
      <P.Dunes y={740} top="#a3562a" bottom="#3b1a0d" flip />
      <P.Tent x={1400} y={800} scale={0.95} color="#6b4436" shade="#432a24" stripe="#b8573f" />
    </>
  ),
  // An empty saddle at sunset.
  '1.5': () => (
    <>
      <Land light="dusk" seed={1610} sun={[1020, 550]} />
      <circle cx="1020" cy="556" r="70" fill="#ffe0a8" />
      <O.Saddle x={1300} y={820} s={1.25} color="#8a3d3a" />
      <O.Rope x={1500} y={850} s={0.7} />
    </>
  ),
  // "As if he were a mountain with a fire upon its peak."
  '1.8': () => (
    <>
      <Land light="night" seed={1621} sun={[860, 200]} hills="none" ground={740}>
        <path
          d="M760 800L900 700L980 610L1080 540L1170 410L1230 400L1300 500L1400 580L1480 690L1620 780V820H760Z"
          fill="#2f3c54"
        />
        <path d="M1230 400L1300 500L1400 580L1480 690L1620 780V820H1240L1290 640Z" fill="#1d2536" />
      </Land>

      <O.Campfire x={1200} y={412} s={0.75} />
    </>
  ),
  // The market of Ukaz, with leather tents.
  '1.10': () => (
    <>
      <Land light="noon" seed={1630} />
      <P.Tent x={940} y={750} scale={0.8} color="#a8583a" shade="#6e3524" stripe="#e0b67a" />
      <P.Tent x={1480} y={760} scale={0.9} color="#8f5a34" shade="#5b3620" stripe="#e0b67a" />
      <P.Tent x={1200} y={800} scale={1.05} color="#b8683a" shade="#7e4223" stripe="#f0cf97" />
      <O.Bolts x={1430} y={860} s={0.5} />
      <P.Jar x={1010} y={840} scale={0.9} color="#a4583a" shade="#6d3622" />
    </>
  ),
  // Word comes of something that is not poetry.
  '2.0': () => (
    <>
      <Land light="dawn" seed={1641} sun={[1130, 520]} />
      <O.Track to={1130} y={666} />
      <O.Town x={1180} y={672} s={0.42} />
      <P.Palm x={1450} y={790} scale={1.6} dark="#3d5035" light="#6a8349" />
    </>
  ),
  // Banu Sulaym pass, on the day Makkah was opened.
  '2.4': () => (
    <>
      <Land light="noon" seed={1651} hills="rocky" />
      <O.Track to={1160} y={666} />
      <O.Banner x={940} y={770} s={0.7} />
      <O.Banner x={1130} y={820} s={0.95} color="#c0563f" shade="#8a3a2a" />
      <O.Banner x={1390} y={780} s={0.75} color="#4f7a55" shade="#355a40" />
    </>
  ),
  // The gift is given a direction.
  '3.0': () => (
    <>
      <Room light="day" seed={1661} window={940} />
      <O.Mat x={1240} y={810} s={1} />
      <O.Page x={1210} y={824} s={1.4} />
      <O.Pen x={1390} y={830} s={0.95} r={-26} />
      <O.Ink x={1480} y={830} s={1.05} />
    </>
  ),
  // The garment of mourning.
  '3.5': () => (
    <>
      <Room light="lamp" seed={1671} window={940} />
      <O.Chest x={1260} y={810} s={1.05} />
      <O.Folded x={1260} y={666} s={0.85} color="#4a4048" shade="#332b33" />
      <O.Lamp x={1500} y={800} s={0.9} glow={260} />
    </>
  ),
  // "Go on, Khunas."
  '4.0': () => (
    <>
      <FirstMosque light="day" seed={1681} />
      <O.Mat x={1050} y={810} s={0.42} />
      <O.Mat x={1370} y={810} s={0.42} color="#b8573f" stripe="#e8cfa0" />
    </>
  ),
  // Madinah, in the time of Umar.
  '5.0': () => (
    <>
      <Land light="dawn" seed={1690} sun={[930, 500]} />
      <O.Town x={1230} y={710} s={0.95} />
      <P.Palm x={970} y={780} scale={1.3} dark="#46573a" light="#748a4e" />
      <P.Palm x={1500} y={800} scale={1.6} dark="#3d5035" light="#6a8349" />
    </>
  ),
  // Her poems, copied until today.
  '5.4': () => (
    <>
      <Room light="lamp" seed={1701} />
      <O.Books x={1150} y={800} s={1.2} />
      <O.Page x={1390} y={820} s={1.05} />
      <O.Lamp x={1500} y={740} s={1} glow={300} />
    </>
  ),
  // The sun that reminded her of Sakhr.
  '5.5': () => (
    <>
      <Land light="gold" seed={1710} sun={[1190, 550]} />
      <circle cx="1190" cy="556" r="84" fill="#fff0c2" />
      <P.Rocks seed={1711} count={20} y={740} spread={130} color="#7a3f28" shade="#4d2416" />
    </>
  ),
};
