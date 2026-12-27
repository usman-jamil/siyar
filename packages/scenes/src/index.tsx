import type { ComponentType } from 'react';
import { AbuBakrAlSiddiq } from './scenes/abu-bakr-al-siddiq.tsx';
import { AlKhansa } from './scenes/al-khansa.tsx';
import { AliIbnAbiTalib } from './scenes/ali-ibn-abi-talib.tsx';
import { AsmaBintYazid } from './scenes/asma-bint-yazid.tsx';
import { KhalidIbnAlWalid } from './scenes/khalid-ibn-al-walid.tsx';
import { NusaybahBintKaab } from './scenes/nusaybah-bint-kaab.tsx';
import { RufaydahAlAslamiyyah } from './scenes/rufaydah-al-aslamiyyah.tsx';
import { UmarIbnAlKhattab } from './scenes/umar-ibn-al-khattab.tsx';
import { UmmHaramBintMilhan } from './scenes/umm-haram-bint-milhan.tsx';
import { UmmSulaymBintMilhan } from './scenes/umm-sulaym-bint-milhan.tsx';
import { UthmanIbnAffan } from './scenes/uthman-ibn-affan.tsx';

/** One cover per story, keyed by the story's slug. No people and no animals in any of them. */
const scenes: Record<string, ComponentType> = {
  'abu-bakr-al-siddiq': AbuBakrAlSiddiq,
  'al-khansa': AlKhansa,
  'ali-ibn-abi-talib': AliIbnAbiTalib,
  'asma-bint-yazid': AsmaBintYazid,
  'khalid-ibn-al-walid': KhalidIbnAlWalid,
  'nusaybah-bint-kaab': NusaybahBintKaab,
  'rufaydah-al-aslamiyyah': RufaydahAlAslamiyyah,
  'umar-ibn-al-khattab': UmarIbnAlKhattab,
  'umm-haram-bint-milhan': UmmHaramBintMilhan,
  'umm-sulaym-bint-milhan': UmmSulaymBintMilhan,
  'uthman-ibn-affan': UthmanIbnAffan,
};

export const sceneSlugs = Object.keys(scenes);

/**
 * The cover of a story, drawn in a 1600 x 900 box with its subject on the right.
 * It is decoration, so it is hidden from screen readers. The title beside it carries the meaning.
 */
export const Scene = ({ slug }: { slug: string }) => {
  const Drawing = scenes[slug];
  if (!Drawing) return null;
  return (
    <svg className="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <Drawing />
    </svg>
  );
};
