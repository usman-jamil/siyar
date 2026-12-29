import { Dunes, Halo, Palm, Ridge, Sky, Stars } from '../primitives.tsx';

/** The picture of the whole site, for link previews. It is the icon of the site as a landscape. */
export const Home = () => (
  <>
    <Sky
      stops={[
        [0, '#1c1836'],
        [0.45, '#6b3a5c'],
        [0.78, '#e08a4e'],
      ]}
    />
    <Stars seed={27} count={90} maxY={380} />
    <Halo x={1180} y={330} r={420} color="#ffd98a" opacity={0.5} />
    <path
      transform="translate(1180 330) scale(1.75)"
      d="M9.2 -99.6A100 100 0 1 0 96.2 27.5A79 79 0 1 1 9.2 -99.6Z"
      fill="#fff0c2"
    />
    <Ridge seed={12} y={690} height={90} segments={9} fill="#9c5344" />
    <Dunes y={690} top="#a65a38" bottom="#5b2f26" />
    <Palm x={1420} y={760} scale={1} dark="#2b1714" light="#4a2a22" />
    <Dunes y={780} top="#5b2f26" bottom="#241512" flip />
  </>
);
