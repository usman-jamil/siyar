import { toSpoken } from './narration.ts';
import type { Lang } from './types.ts';

export const SCRIPT_KINDS = ['cover', 'story'] as const;
export type ScriptKind = (typeof SCRIPT_KINDS)[number];

/** `abu-bakr-al-siddiq.cover.md` holds the text for a recording. It is not a story. */
export const scriptOf = (fileName: string): { slug: string; kind: ScriptKind } | undefined => {
  const match = /^(.+)\.(cover|story)\.md$/.exec(fileName);
  return match ? { slug: match[1]!, kind: match[2] as ScriptKind } : undefined;
};

/** Directions the narrator may get. Laughing, crying and the like would add feelings that no source reports. */
const TAGS = new Set([
  'pause',
  'long pause',
  'warmly',
  'serious',
  'softly',
  'calm',
  'confident',
  'slowly',
  'whispers',
]);
const CUE = /^\{\{(.*)\}\}$/;

/** The text that is sent to the voice: no background sounds, one line per paragraph. */
export const toVoiceText = (markdown: string) =>
  markdown
    .split(/\n\s*\n/)
    .map((paragraph) =>
      paragraph
        .split('\n')
        .map((line) => line.trim().replace(/^#+ /, ''))
        .filter((line) => line && !CUE.test(line))
        .join(' '),
    )
    .filter(Boolean)
    .join('\n\n');

/** Only the words, so that pauses, punctuation and line breaks may differ. */
const words = (text: string, lang: Lang) =>
  toSpoken(text.replace(/\[[^\]]*\]/g, ' '), lang)
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean);

/** Wrong sounds, wrong tags, and sounds that never end. */
export const checkScript = (markdown: string, sounds: ReadonlySet<string>): string[] => {
  const problems: string[] = [];
  const playing = new Set<string>();
  for (const line of markdown.split('\n').map((l) => l.trim())) {
    const cue = CUE.exec(line)?.[1];
    if (cue === undefined) {
      if (/[{}]/.test(line)) problems.push(`a sound must be on a line of its own: ${line.slice(0, 60)}`);
      for (const [, tag = ''] of line.matchAll(/\[([^\]]*)\]/g))
        if (!TAGS.has(tag)) problems.push(`[${tag}] is not an approved voice tag`);
      continue;
    }
    if (/^SILENCE [1-5]$/.test(cue)) continue;
    const [, name = '', action] = /^SOUND ([a-z-]+) (start|fade|stop|once)$/.exec(cue) ?? [];
    if (!action) problems.push(`{{${cue}}} is not understood`);
    else if (!sounds.has(name)) problems.push(`sound "${name}" is not in contents/sounds.yaml`);
    else if (action === 'start') {
      if (playing.has(name)) problems.push(`sound "${name}" starts twice`);
      playing.add(name);
    } else if (action !== 'once' && !playing.delete(name))
      problems.push(`sound "${name}" ends but never started`);
  }
  for (const name of playing) problems.push(`sound "${name}" never ends`);
  return problems;
};

/** Where the script and the story first say something different. */
export const findDifference = (markdown: string, narration: string, lang: Lang): string | undefined => {
  const script = words(toVoiceText(markdown), lang);
  const story = words(narration, lang);
  const i = Array.from({ length: Math.max(script.length, story.length) }).findIndex(
    (_, n) => script[n] !== story[n],
  );
  if (i < 0) return undefined;
  const near = (list: string[]) => list.slice(Math.max(0, i - 3), i + 4).join(' ') || '(nothing)';
  return `script says "${near(script)}", story says "${near(story)}"`;
};
