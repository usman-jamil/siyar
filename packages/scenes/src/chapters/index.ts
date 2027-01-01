import type { ComponentType } from 'react';

type Drawings<Key extends string> = Record<Key, ComponentType>;
export type Chapters = { at: readonly string[]; load: () => Promise<Partial<Drawings<string>>> };

/**
 * `at` says when each picture begins: "3.5" is section 3, paragraph 5. Paragraph 0 is the heading.
 * A key without a drawing is a type error. The drawings themselves are only loaded with their story.
 */
const story = <const Key extends string>(
  at: readonly Key[],
  load: () => Promise<{ scenes: Drawings<Key> }>,
): Chapters => ({ at, load: () => load().then((module) => module.scenes) });

export const chapters: Record<string, Chapters> = {
  'abu-bakr-al-siddiq': story(
    ['1.0', '2.0', '2.5', '3.0', '3.3', '3.5', '3.7', '4.0', '5.0', '5.4', '5.5', '5.7'],
    () => import('./abu-bakr-al-siddiq.tsx'),
  ),
  'umar-ibn-al-khattab': story(
    [
      '1.0',
      '2.0',
      '2.4',
      '3.0',
      '3.3',
      '4.0',
      '5.0',
      '5.3',
      '6.0',
      '6.4',
      '6.6',
      '6.9',
      '7.0',
      '7.2',
      '7.3',
      '7.5',
      '7.8',
    ],
    () => import('./umar-ibn-al-khattab.tsx'),
  ),
  'uthman-ibn-affan': story(
    ['1.0', '2.0', '2.4', '3.0', '3.4', '3.5', '3.6', '4.0', '5.0', '5.3', '5.5', '5.7', '5.9', '5.10'],
    () => import('./uthman-ibn-affan.tsx'),
  ),
  'ali-ibn-abi-talib': story(
    [
      '1.0',
      '2.0',
      '3.0',
      '3.2',
      '3.3',
      '3.4',
      '3.5',
      '3.6',
      '3.7',
      '4.0',
      '4.2',
      '4.4',
      '5.0',
      '5.2',
      '5.5',
      '5.6',
      '5.7',
      '5.8',
    ],
    () => import('./ali-ibn-abi-talib.tsx'),
  ),
  'khalid-ibn-al-walid': story(
    [
      '1.0',
      '1.5',
      '2.0',
      '2.3',
      '2.6',
      '3.0',
      '3.3',
      '3.4',
      '3.6',
      '3.7',
      '4.0',
      '4.2',
      '5.0',
      '5.2',
      '5.3',
      '5.4',
      '5.5',
      '5.8',
      '5.10',
      '5.13',
    ],
    () => import('./khalid-ibn-al-walid.tsx'),
  ),
  'nusaybah-bint-kaab': story(
    ['1.0', '2.0', '3.0', '3.3', '3.6', '3.9', '4.0', '4.3', '5.0', '5.4', '5.8', '5.10'],
    () => import('./nusaybah-bint-kaab.tsx'),
  ),
  'asma-bint-yazid': story(
    ['1.0', '2.0', '3.0', '3.3', '3.4', '3.6', '4.0', '5.0', '5.4', '5.5', '5.6'],
    () => import('./asma-bint-yazid.tsx'),
  ),
  'al-khansa': story(
    ['1.0', '1.5', '1.8', '1.10', '2.0', '2.4', '3.0', '3.5', '4.0', '5.0', '5.4', '5.5'],
    () => import('./al-khansa.tsx'),
  ),
  'rufaydah-al-aslamiyyah': story(
    ['1.0', '1.3', '2.0', '2.3', '3.0', '3.2', '4.0', '4.3', '4.5', '4.8', '5.0', '6.0', '6.3', '6.6'],
    () => import('./rufaydah-al-aslamiyyah.tsx'),
  ),
  'umm-haram-bint-milhan': story(
    ['1.0', '2.0', '3.0', '3.3', '4.0', '5.0', '5.4', '5.10', '5.12'],
    () => import('./umm-haram-bint-milhan.tsx'),
  ),
  'umm-sulaym-bint-milhan': story(
    [
      '1.0',
      '2.0',
      '2.5',
      '2.7',
      '3.0',
      '3.3',
      '3.4',
      '3.6',
      '3.7',
      '4.0',
      '4.3',
      '4.8',
      '5.0',
      '6.0',
      '6.2',
      '6.4',
      '6.5',
    ],
    () => import('./umm-sulaym-bint-milhan.tsx'),
  ),
  'al-ghazali': story(
    ['1.0', '2.0', '3.0', '4.0', '5.0', '6.0', '7.0', '8.0'],
    () => import('./al-ghazali.tsx'),
  ),
  'the-prophets': story(
    ['1.0', '2.0', '3.0', '4.0', '5.0', '5.4', '5.5', '5.6', '5.7', '5.8', '5.9', '6.0', '7.0'],
    () => import('./the-prophets.tsx'),
  ),
  'the-divine-question': story(
    ['1.0', '2.0', '3.0', '4.0', '5.0', '6.0', '7.0', '8.0', '9.0', '10.0'],
    () => import('./the-divine-question.tsx'),
  ),
  yusuf: story(
    ['1.0', '2.0', '3.0', '4.0', '5.0', '6.0', '7.0', '8.0', '9.0', '10.0', '11.0'],
    () => import('./yusuf.tsx'),
  ),
  adam: story(
    ['1.0', '2.0', '3.0', '4.0', '5.0', '6.0', '7.0', '8.0', '9.0', '10.0'],
    () => import('./adam.tsx'),
  ),
};
