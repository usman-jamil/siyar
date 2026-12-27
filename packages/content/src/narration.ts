import { plainText } from './markdown.ts';
import type { Lang, Story } from './types.ts';

/** Written signs that a voice would skip or misread. */
export const toSpoken = (text: string, lang: Lang) =>
  text
    .replaceAll('ﷺ', lang === 'ur' ? 'صلی اللہ علیہ وسلم' : 'peace be upon him')
    .replace(/\s+/g, ' ')
    .trim();

/** Plain text for recording. A blank line is a pause. */
export const toNarration = (story: Story) => ({
  intro: story.intro.map((line) => toSpoken(line, story.lang)).join('\n\n') + '\n',
  body:
    [story.name, ...story.blocks.map((b) => toSpoken(plainText(b.c), story.bodyLang))].join('\n\n') + '\n',
});
