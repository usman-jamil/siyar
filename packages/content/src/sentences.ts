import type { Inline } from './types.ts';

/** Urdu opens a quotation with ” and closes it with “, so both count as closing marks here. */
const AFTER_SENTENCE = /(?<=[.!?۔؟…][”“"’»)]*) +(?=\S)/;

/** `"Why?" she asked.` is one sentence. In English the next word shows it. */
const continues = (next: string) => /^[a-z]/.test(next);

/** The sentences of a paragraph, as a listener can point at them. */
export const toSentences = (text: string): string[] => {
  const sentences: string[] = [];
  for (const piece of text.replace(/\s+/g, ' ').trim().split(AFTER_SENTENCE)) {
    const last = sentences.at(-1);
    if (last !== undefined && continues(piece)) sentences[sentences.length - 1] = `${last} ${piece}`;
    else sentences.push(piece);
  }
  return sentences;
};

const countLetters = (text: string) => text.replace(/\s+/g, '').length;

/** Position in the text after this many letters. Spaces do not count. */
const positionAfter = (text: string, letters: number) => {
  let left = letters;
  let i = 0;
  for (; i < text.length && left > 0; i++) if (!/\s/.test(text[i] ?? '')) left--;
  return i;
};

/**
 * Divides formatted text at the ends of its sentences. Spaces between them are left out.
 * A reference mark stays with the sentence before it. A link or emphasis across two sentences becomes two.
 */
export const divide = (nodes: Inline[], sentences: string[]): Inline[][] => {
  const lengths = sentences.map(countLetters);
  let sentence = 0;
  let used = 0;

  const walk = (list: Inline[]): Map<number, Inline[]> => {
    const parts = new Map<number, Inline[]>();
    const add = (to: number, node: Inline) => parts.set(to, [...(parts.get(to) ?? []), node]);
    for (const node of list) {
      if (typeof node !== 'string') {
        if (node.t === 'ref' || node.t === 'br') add(sentence, node);
        else for (const [to, c] of walk(node.c)) add(to, { ...node, c });
        continue;
      }
      let rest = node;
      while (countLetters(rest) > 0) {
        if (used === lengths[sentence] && sentence < lengths.length - 1) {
          sentence++;
          used = 0;
          rest = rest.trimStart();
        }
        const end = positionAfter(rest, (lengths[sentence] ?? 0) - used);
        const last = countLetters(rest.slice(end)) === 0;
        const piece = last ? rest : rest.slice(0, end);
        // Nothing can be lost, even if the lengths should not add up.
        if (piece === '') break;
        add(sentence, piece);
        used += countLetters(piece);
        rest = rest.slice(piece.length);
      }
      if (rest) add(sentence, rest);
    }
    return parts;
  };

  const parts = walk(nodes);
  return sentences.map((_, i) => {
    const list = parts.get(i) ?? [];
    const last = list.at(-1);
    return typeof last === 'string' ? [...list.slice(0, -1), last.trimEnd()] : list;
  });
};
