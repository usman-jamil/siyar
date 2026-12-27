import { repeat } from '../helpers.tsx';
import { Dunes, Flame, Halo, Jar, Sky, Stars, Tent } from '../primitives.tsx';

export const RufaydahAlAslamiyyah = () => {
  return (
    <>
      <Sky
        stops={[
          [0, '#0f2430'],
          [0.7, '#24505a'],
          [1, '#3f6f6a'],
        ]}
      />
      <Stars seed={18} count={130} maxY={340} />
      <path d="M660 610V330H1620V610Z" fill="#2c4d4f" />
      <path d="M660 330H1620V352H660Z" fill="#1c3539" />
      {repeat(8, (i) => (
        <path d={`M${690 + i * 124} 610V340h22V610Z`} fill="#1b3033" />
      ))}
      {repeat(48, (i) => (
        <path
          d={`M${656 + i * 21} 326q8 ${20 + ((i * 11) % 22)} ${i % 2 ? 18 : -10} ${40 + ((i * 7) % 24)}q-16 -20 -18 -34z`}
          fill={i % 2 ? '#24482f' : '#1a3626'}
        />
      ))}
      <Dunes y={600} top="#3a5a54" bottom="#14282b" flip />
      <Halo x={1150} y={640} r={560} color="#ffbe63" opacity={0.75} className="pulse" />
      <Tent x={1150} y={790} scale={1.72} color="#d9c3a0" shade="#8f7458" stripe="#b64f3c" lit="#ffd27c" />
      <path d="M1040 790L1116 520L1228 790Z" fill="#ffe6a6" />
      <g transform="translate(1128 0)">
        <path d="M0 530V612" stroke="#4a2a18" strokeWidth="4" />
        <path d="M-20 640Q0 604 20 640L12 654H-12Z" fill="#8a4a22" />
      </g>
      <Flame x={1128} y={640} scale={0.42} />
      <path d="M1064 790V752H1200V790Z" fill="#a4623e" />
      <path d="M1064 752Q1130 726 1200 752Z" fill="#f4e6c8" />
      <path d="M900 800Q1150 770 1420 802L1500 880H820Z" fill="#c98f52" opacity=".5" />
      <Jar x={1390} y={846} scale={1.2} color="#c57a48" shade="#7e4122" />
      <Jar x={1466} y={862} scale={0.95} color="#a9603a" shade="#69341c" />
      <g transform="translate(960 850)">
        <ellipse cy="8" rx="110" ry="15" opacity=".35" />
        <path d="M-84 -26Q-84 6 -40 6H-20Q-2 -4 -6 -26Z" fill="#8d8b7c" />
        <path d="M-84 -26Q-46 -14 -6 -26Q-46 -40 -84 -26Z" fill="#54715a" />
        <path d="M-40 -30L4 -84" stroke="#c9c3ae" strokeWidth="12" strokeLinecap="round" />
        <g fill="#f7ecd4">
          <circle cx="48" cy="-22" r="27" />
          <path d="M48 5H126L112 -8L74 -10Z" />
        </g>
        <circle cx="48" cy="-22" r="16" fill="none" stroke="#cdb892" strokeWidth="5" />
        <circle cx="48" cy="-22" r="5" fill="#cdb892" />
      </g>
    </>
  );
};
