import { Books, Ink, Lamp, Mat, Page, Pen, Tree } from '../props.tsx';
import { Dust } from '../primitives.tsx';
import { Hall } from '../stage.tsx';

/** The teacher's place in the college at Baghdad, left empty. */
export const AlGhazali = () => (
  <>
    <Hall light="dusk" seed={301}>
      <Tree x={1090} y={650} scale={1.05} dark="#2f3a35" light="#465747" />
      <Tree x={860} y={650} scale={0.8} dark="#2f3a35" light="#465747" />
    </Hall>
    <path d="M900 700H1470L1530 790H840Z" fill="#7a4a30" />
    <path d="M840 790H1530V826H840Z" fill="#4c2c20" />
    <Mat x={1185} y={744} s={0.72} color="#8f3f3a" stripe="#d8a968" />
    <Books x={1390} y={756} s={0.82} />
    <Page x={1180} y={758} s={0.95} />
    <Pen x={1010} y={772} s={0.62} r={-8} />
    <Ink x={1040} y={744} s={0.7} />
    <Lamp x={930} y={744} s={1.1} glow={260} />
    <Dust seed={302} color="#ffd9a8" />
  </>
);
