import { repeat } from '../helpers.tsx';
import { Clouds, Halo, Ship, Sky } from '../primitives.tsx';

const Wave = ({
  y,
  height,
  color,
  className,
}: {
  y: number;
  height: number;
  color: string;
  className: string;
}) => {
  return (
    <path
      className={className}
      d={`M-60 ${y}${`q30 ${-height} 60 0t60 0`.repeat(14)}V920H-60Z`}
      fill={color}
    />
  );
};

export const UmmHaramBintMilhan = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#2d6a7e'],
          [0.42, '#8fc3b0'],
          [0.62, '#ffe1a0'],
          [1, '#ffe1a0'],
        ]}
      />
      <Halo x={1130} y={500} r={460} color="#fff2bd" opacity={1} className="pulse" />
      <circle cx="1130" cy="508" r="84" fill="#fffbe0" />
      <Clouds y={150} color="#f4fbef" opacity={0.5} seed={12} />
      <Clouds y={320} color="#ffe9c0" opacity={0.6} seed={13} />
      <path d="M1330 560C1400 520 1480 530 1620 500V570H1330Z" fill="#6a9a8d" />
      <Wave y={550} height={6} color="#3f9388" className="tide" />
      <path d="M1060 556H1200L1260 920H990Z" fill="#ffeeb0" opacity=".4" />
      <Ship x={820} y={588} scale={0.34} sail="#f6e6c4" shade="#d3b88d" hull="#5d3a24" />
      <Ship x={1420} y={606} scale={0.46} sail="#f6e6c4" shade="#d3b88d" hull="#5d3a24" />
      <Wave y={610} height={9} color="#2b7d78" className="tide2" />
      <Ship x={1150} y={722} scale={1.12} sail="#fdf1d6" shade="#dcbf90" hull="#6e4126" />
      <Wave y={742} height={13} color="#1f6466" className="tide" />
      <Wave y={812} height={16} color="#164c52" className="tide2" />
      <g stroke="#bfe8d6" strokeWidth="4" strokeLinecap="round" opacity=".55">
        {repeat(16, (i) => (
          <path d={`M${760 + ((i * 173) % 800)} ${770 + ((i * 37) % 120)}h${30 + (i % 4) * 16}`} />
        ))}
      </g>
    </>
  );
};
