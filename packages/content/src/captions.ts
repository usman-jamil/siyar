/** A longer caption is too much to read at a glance. */
const COMFORTABLE = 150;
/** A shorter one would be gone before it is read. */
const SHORT = 28;

/** Urdu opens a quotation with ” and closes it with “, so both count as closing marks here. */
const AFTER_SENTENCE = /(?<=[.!?۔؟…][”“"’»)]*) +(?=\S)/;
const AFTER_CLAUSE = /(?<=[,;:،؛][”“"’»)]*) +(?=\S)/;

const tidy = (text: string) => text.replace(/\s+/g, ' ').trim();

/** `"Why?" she asked.` is one sentence. In English the next word shows it. */
const continues = (next: string) => /^[a-z]/.test(next);

/** Splits a paragraph where a reader would breathe. */
export const toSentences = (text: string): string[] => {
  const sentences: string[] = [];
  for (const piece of tidy(text).split(AFTER_SENTENCE)) {
    const last = sentences.at(-1);
    if (last !== undefined && (continues(piece) || last.length < SHORT))
      sentences[sentences.length - 1] = `${last} ${piece}`;
    else sentences.push(piece);
  }
  // A short last sentence stays with the one before it.
  const end = sentences.at(-1);
  if (sentences.length > 1 && end !== undefined && end.length < SHORT / 2)
    sentences.splice(-2, 2, `${sentences.at(-2)} ${end}`);
  return sentences;
};

/** An honorific is never torn apart. */
const HONORIFIC = /رضی اللہ عن\S*|صلی اللہ علیہ وسلم|\S+ ﷺ/g;

/** Cuts text into `parts` pieces of similar length: at the end of a sentence, else at a comma, else at a word. */
const cut = (text: string, parts: number): string[] => {
  const pieces: string[] = [];
  let rest = text;
  for (let left = parts; left > 1; left--) {
    const target = rest.length / left;
    const whole = [...rest.matchAll(HONORIFIC)].map((m) => [m.index, m.index + m[0].length] as const);
    const spots = (pattern: RegExp, reach: number) =>
      [...rest.matchAll(new RegExp(pattern, 'g'))]
        .map((m) => m.index)
        .filter((i) => Math.abs(i - target) < reach && !whole.some(([from, to]) => i > from && i < to))
        .toSorted((a, b) => Math.abs(a - target) - Math.abs(b - target))[0];
    const spot =
      spots(AFTER_SENTENCE, target * 0.4) ?? spots(AFTER_CLAUSE, target * 0.45) ?? spots(/ /, Infinity);
    if (spot === undefined) break;
    pieces.push(rest.slice(0, spot));
    rest = rest.slice(spot + 1);
  }
  return [...pieces, rest];
};

/** The text of one paragraph as subtitles, about a sentence each. */
export const toCaptions = (text: string): string[] =>
  toSentences(text).flatMap((sentence) => cut(sentence, Math.ceil(sentence.length / COMFORTABLE)));
