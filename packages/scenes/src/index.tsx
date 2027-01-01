import { use, type ComponentType } from 'react';
import { chapters } from './chapters/index.ts';
import type { CoverProps } from './primitives.tsx';
import { AbuBakrAlSiddiq } from './scenes/abu-bakr-al-siddiq.tsx';
import { Adam } from './scenes/adam.tsx';
import { AlGhazali } from './scenes/al-ghazali.tsx';
import { AlKhansa } from './scenes/al-khansa.tsx';
import { AliIbnAbiTalib } from './scenes/ali-ibn-abi-talib.tsx';
import { AsmaBintYazid } from './scenes/asma-bint-yazid.tsx';
import { Home } from './scenes/home.tsx';
import { KhalidIbnAlWalid } from './scenes/khalid-ibn-al-walid.tsx';
import { NusaybahBintKaab } from './scenes/nusaybah-bint-kaab.tsx';
import { RufaydahAlAslamiyyah } from './scenes/rufaydah-al-aslamiyyah.tsx';
import { TheDivineQuestion } from './scenes/the-divine-question.tsx';
import { TheProphets } from './scenes/the-prophets.tsx';
import { UmarIbnAlKhattab } from './scenes/umar-ibn-al-khattab.tsx';
import { UmmHaramBintMilhan } from './scenes/umm-haram-bint-milhan.tsx';
import { UmmSulaymBintMilhan } from './scenes/umm-sulaym-bint-milhan.tsx';
import { UthmanIbnAffan } from './scenes/uthman-ibn-affan.tsx';
import { Yusuf } from './scenes/yusuf.tsx';

/** One cover per story, keyed by the story's slug. No people and no animals in any of them. */
const scenes: Record<string, ComponentType<CoverProps>> = {
  'abu-bakr-al-siddiq': AbuBakrAlSiddiq,
  adam: Adam,
  'al-ghazali': AlGhazali,
  'al-khansa': AlKhansa,
  'ali-ibn-abi-talib': AliIbnAbiTalib,
  'asma-bint-yazid': AsmaBintYazid,
  'khalid-ibn-al-walid': KhalidIbnAlWalid,
  'nusaybah-bint-kaab': NusaybahBintKaab,
  'rufaydah-al-aslamiyyah': RufaydahAlAslamiyyah,
  'the-divine-question': TheDivineQuestion,
  'the-prophets': TheProphets,
  'umar-ibn-al-khattab': UmarIbnAlKhattab,
  'umm-haram-bint-milhan': UmmHaramBintMilhan,
  'umm-sulaym-bint-milhan': UmmSulaymBintMilhan,
  'uthman-ibn-affan': UthmanIbnAffan,
  yusuf: Yusuf,
};

/** Covers whose subject reaches high into the sky: a wide frame then cuts off ground instead of sky. */
const tall = new Set(['khalid-ibn-al-walid']);

export const sceneSlugs = Object.keys(scenes);

/**
 * The cover of a story, drawn in a 1600 x 900 box with its subject on the right.
 * It is decoration, so it is hidden from screen readers. The title beside it carries the meaning.
 */
export const Scene = ({ slug, tile }: { slug: string } & CoverProps) => {
  const Drawing = scenes[slug];
  if (!Drawing) return null;
  return (
    <svg
      className="scene"
      viewBox="0 0 1600 900"
      preserveAspectRatio={tall.has(slug) ? 'xMaxYMin slice' : 'xMaxYMid slice'}
      aria-hidden="true"
    >
      <Drawing tile={tile} />
    </svg>
  );
};

/** The picture of the site itself. */
export const HomeScene = () => (
  <svg className="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <Home />
  </svg>
);

/** Which picture belongs to a block of the story. `starts` holds the block number of every heading. */
export const chapterSceneAt = (slug: string, starts: number[], block: number): string | undefined =>
  chapters[slug]?.at.findLast((key) => {
    const [section = 0, paragraph = 0] = key.split('.').map(Number);
    return (starts[section - 1] ?? Infinity) + paragraph <= block;
  });

/** The picture after this one, so that it can be fetched before it is needed. An empty name is the cover. */
export const nextChapterScene = (slug: string, name: string): string | undefined => {
  const at = chapters[slug]?.at ?? [];
  return at[at.indexOf(name) + 1];
};

/** The picture that opens a section, if it has one. */
export const sectionScene = (slug: string, section: number): string | undefined =>
  chapters[slug]?.at.find((key) => key === `${section}.0`);

type Drawings = Awaited<ReturnType<NonNullable<(typeof chapters)[string]>['load']>>;

// `use` needs the same promise on every render.
const requested = new Map<string, Promise<Drawings>>();
/** Call it early, so that a story and its pictures are fetched at the same time. */
export const loadChapterScenes = (slug: string): Promise<Drawings> => {
  let drawings = requested.get(slug);
  if (!drawings) {
    // A story is still worth reading when its pictures cannot be loaded.
    drawings = chapters[slug]?.load().catch(() => ({})) ?? Promise.resolve({});
    requested.set(slug, drawings);
  }
  return drawings;
};

/** Where the frame is wider than the drawing, sky is cut off and never the ground, where the objects are. */
export const ChapterScene = ({ slug, name }: { slug: string; name: string }) => {
  const Drawing = use(loadChapterScenes(slug))[name];
  if (!Drawing) return null;
  return (
    <svg className="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <Drawing />
    </svg>
  );
};
