import { Fragment, type ReactNode } from 'react';

/** Repeatable random numbers. The same seed always gives the same drawing, on the server and in the browser. */
export const random = (seed: number) => () => {
  seed = (Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x6d2b79f5) | 0;
  return (seed >>> 0) / 4294967296;
};

/** One decimal place is enough for a 1600-unit drawing and keeps the HTML small. */
export const round = (n: number) => n.toFixed(1);

export const repeat = (count: number, draw: (index: number) => ReactNode) =>
  Array.from({ length: count }, (_, i) => <Fragment key={i}>{draw(i)}</Fragment>);

export const each = <const T,>(items: readonly T[], draw: (item: T, index: number) => ReactNode) =>
  items.map((item, i) => <Fragment key={i}>{draw(item, i)}</Fragment>);
