import { useId } from 'react';

/** Offset from 0 to 1, colour, and an optional opacity. */
export type Stop = readonly [offset: number, color: string, opacity?: number];

/** `def` must be rendered inside the SVG. `url` goes into a `fill`. */
const useSvgId = () => `g${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

export const useLinearGradient = (stops: readonly Stop[], direction: 'down' | 'across' = 'down') => {
  const id = useSvgId();
  const axis = direction === 'down' ? { x2: 0, y2: 1 } : {};
  return {
    url: `url(#${id})`,
    def: (
      <linearGradient id={id} {...axis}>
        {stops.map(([offset, color, opacity]) => (
          <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
        ))}
      </linearGradient>
    ),
  };
};

export const useGlow = (color: string, opacity = 0.9) => {
  const id = useSvgId();
  return {
    url: `url(#${id})`,
    def: (
      <radialGradient id={id}>
        <stop offset={0} stopColor={color} stopOpacity={opacity} />
        <stop offset={0.35} stopColor={color} stopOpacity={opacity * 0.4} />
        <stop offset={1} stopColor={color} stopOpacity={0} />
      </radialGradient>
    ),
  };
};
