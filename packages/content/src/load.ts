import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { definitionToInline, parseBody, plainText, toBlocks } from './markdown.ts';
import { toNarration } from './narration.ts';
import { checkScript, findDifference, scriptOf } from './script.ts';
import type { Block, Catalogue, Inline, Lang, Story, StoryAudio, StoryCard } from './types.ts';
import { LANGS } from './types.ts';

/** A calm narrator. Used to work out listening time. */
const WORDS_PER_MINUTE = 130;
const BANNER_SIZE = 5;
const AUDIO_EXTENSIONS = ['mp3', 'ogg', 'wav'];

type FrontMatter = Record<string, unknown>;
type SourceFile = { path: string; front: FrontMatter; markdown: string };
export type AudioFile = { from: string; to: string };
export type Site = {
  catalogues: Record<Lang, Catalogue>;
  stories: Record<Lang, Story[]>;
  audio: AudioFile[];
  /** The build stops if there are any. */
  errors: string[];
  /** Worth knowing, but the site still works. */
  notes: string[];
};

export const splitFrontMatter = (text: string): { front: FrontMatter; markdown: string } => {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!match) throw new Error('the file must start with front matter between two --- lines');
  return { front: (parseYaml(match[1] ?? '') ?? {}) as FrontMatter, markdown: match[2] ?? '' };
};

const at = (value: unknown, path: string): unknown =>
  path
    .split('.')
    .reduce<unknown>((v, key) => (v && typeof v === 'object' ? (v as FrontMatter)[key] : undefined), value);

const isLines = (v: unknown): v is string[] =>
  Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string' && x.trim());

/** Reads contents/ and returns everything the site needs, together with every problem found. */
export const loadSite = (contentsDir: string): Site => {
  const errors: string[] = [];
  const notes: string[] = [];
  const audio: AudioFile[] = [];

  const readLang = (lang: Lang) => {
    const dir = join(contentsDir, lang);
    const files = new Map<string, SourceFile>();
    if (!existsSync(dir)) {
      errors.push(`contents/${lang} is missing`);
      return files;
    }
    for (const name of readdirSync(dir)
      .filter((n) => n.endsWith('.md') && n !== 'README.md' && !scriptOf(n))
      .sort()) {
      const slug = name.slice(0, -3);
      const path = `contents/${lang}/${name}`;
      try {
        const file = { path, ...splitFrontMatter(readFileSync(join(dir, name), 'utf8')) };
        if (file.front.slug !== slug)
          errors.push(`${path}: slug must be "${slug}", the same as the file name`);
        if (file.front.language !== lang) errors.push(`${path}: language must be "${lang}"`);
        files.set(slug, file);
      } catch (error) {
        errors.push(`${path}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    return files;
  };

  const source = { en: readLang('en'), ur: readLang('ur') };
  for (const slug of source.ur.keys())
    if (!source.en.has(slug))
      errors.push(
        `contents/ur/${slug}.md has no English file. English is the source of facts and references.`,
      );

  const text = (file: SourceFile, path: string): string => {
    const value = at(file.front, path);
    if (typeof value === 'string' && value.trim()) return value.trim();
    errors.push(`${file.path}: "${path}" is missing`);
    return '';
  };

  /** `intro.times.json` beside a recording: one start time for each line. */
  const readTimes = (path: string, lines: number): number[] | undefined => {
    const file = join(contentsDir, path);
    if (!existsSync(file)) return undefined;
    try {
      const times: unknown = JSON.parse(readFileSync(file, 'utf8'));
      if (
        Array.isArray(times) &&
        times.length === lines &&
        times.every((t, i) => typeof t === 'number' && t >= 0 && (i === 0 || t > times[i - 1]))
      )
        return times as number[];
      errors.push(`contents/${path}: must be a list of ${lines} rising times in seconds, one for each line`);
    } catch (error) {
      errors.push(`contents/${path}: ${error instanceof Error ? error.message : String(error)}`);
    }
    return undefined;
  };

  const findAudio = (lang: Lang, slug: string, lines: { intro: number; story: number }): StoryAudio => {
    const found: StoryAudio = {};
    for (const kind of ['intro', 'story'] as const)
      for (const ext of AUDIO_EXTENSIONS) {
        const from = join(contentsDir, lang, 'audio', slug, `${kind}.${ext}`);
        if (found[kind] || !existsSync(from)) continue;
        const to = `media/${lang}/${slug}/${kind}.${ext}`;
        audio.push({ from, to });
        found[kind] = to;
        const times = readTimes(`${lang}/audio/${slug}/${kind}.times.json`, lines[kind]);
        if (times) found[`${kind}Times`] = times;
      }
    return found;
  };

  const convert = (slug: string, english: SourceFile, lang: Lang, own: SourceFile): Story => {
    const parsedEnglish = parseBody(english.markdown);
    const parsedOwn = lang === 'en' ? parsedEnglish : parseBody(own.markdown, parsedEnglish.definitionSource);
    const translated = parsedOwn.root.children.some((n) => n.type === 'paragraph');
    const body = translated ? { file: own, parsed: parsedOwn } : { file: english, parsed: parsedEnglish };

    const order: string[] = [];
    const fail = (message: string) => errors.push(`${body.file.path}: ${message}`);
    const ref = (id: string) => {
      if (!order.includes(id)) order.push(id);
      return order.indexOf(id) + 1;
    };
    const blocks: Block[] = toBlocks(body.parsed.root, { ref, fail });
    const noNesting = () => {
      fail('a reference cannot point to another reference');
      return 0;
    };
    const references = order.map((id): Inline[] => {
      const definition = body.parsed.definitions.get(id);
      return definition ? definitionToInline(definition, { ref: noNesting, fail }) : [];
    });
    if (lang === 'en')
      for (const id of parsedEnglish.definitions.keys())
        if (!order.includes(id)) fail(`reference [^${id}] is never used in the story`);
    if (lang === 'ur' && translated) {
      const missing = [...parsedEnglish.definitions.keys()].filter((id) => !order.includes(id));
      if (missing.length)
        notes.push(`${own.path}: references used in English but not here: ${missing.join(', ')}`);
    }

    const intro = own.front.intro;
    if (!isLines(intro)) errors.push(`${own.path}: "intro" must be a list of short lines`);

    const hasFacts =
      lang === 'en' || (at(own.front, 'tribe') !== undefined && at(own.front, 'key_events') !== undefined);
    const facts = hasFacts ? own : english;
    const events = facts.front.key_events;
    if (!Array.isArray(events) || !events.every((e) => at(e, 'year') && at(e, 'event')))
      errors.push(`${facts.path}: "key_events" must be a list of {year, event}`);

    const words = blocks.reduce((sum, b) => sum + plainText(b.c).split(/\s+/).filter(Boolean).length, 0);
    const category = text(english, 'category');
    if (category && category !== 'sahabi' && category !== 'sahabia')
      errors.push(`${english.path}: "category" must be sahabi or sahabia`);

    return {
      slug,
      lang,
      category: category === 'sahabia' ? 'sahabia' : 'sahabi',
      name: text(own, 'name.short'),
      fullName: text(own, 'name.full'),
      tagline: text(own, 'tagline'),
      intro: isLines(intro) ? intro : [],
      minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      audio: findAudio(lang, slug, {
        intro: isLines(intro) ? intro.length : 0,
        story: blocks.length,
      }),
      bodyLang: translated ? lang : 'en',
      factsLang: hasFacts ? lang : 'en',
      facts: [
        {
          key: 'tribe',
          value: [text(facts, 'tribe'), at(facts.front, 'clan')]
            .filter(Boolean)
            .join(lang === 'ur' && hasFacts ? '، ' : ', '),
        },
        { key: 'born', value: `${text(facts, 'born.when')}. ${text(facts, 'born.where')}` },
        { key: 'acceptedIslam', value: text(facts, 'accepted_islam.when') },
        { key: 'died', value: `${text(facts, 'died.when')}. ${text(facts, 'died.where')}` },
      ],
      timeline: Array.isArray(events)
        ? events.map((e) => ({ year: String(at(e, 'year')), event: String(at(e, 'event')) }))
        : [],
      blocks,
      references,
    };
  };

  // Shelf order and the banner are decided once, from the English files.
  const rank = [...source.en].map(([slug, file]) => {
    const { order, published, banner_priority: priority } = file.front;
    if (typeof order !== 'number') errors.push(`${file.path}: "order" must be a number`);
    if (published != null && !/^\d{4}-\d{2}-\d{2}$/.test(String(published)))
      errors.push(`${file.path}: "published" must look like 2027-01-31, or null`);
    return {
      slug,
      order: Number(order),
      published: String(published ?? ''),
      priority: typeof priority === 'number' ? priority : Infinity,
    };
  });
  const shelf = rank.toSorted((a, b) => a.order - b.order).map((r) => r.slug);
  // Newest first. Stories with the same date fall back to banner_priority, then to shelf order.
  const compare = (a: number, b: number) => (a === b ? 0 : a < b ? -1 : 1);
  const latest = rank
    .toSorted(
      (a, b) =>
        b.published.localeCompare(a.published) || compare(a.priority, b.priority) || a.order - b.order,
    )
    .slice(0, BANNER_SIZE)
    .map((r) => r.slug);

  const stories: Record<Lang, Story[]> = { ur: [], en: [] };
  const catalogues = {} as Record<Lang, Catalogue>;
  for (const lang of LANGS) {
    for (const slug of shelf) {
      const english = source.en.get(slug);
      const own = source[lang].get(slug);
      if (!english) continue;
      if (!own) {
        errors.push(`contents/${lang}/${slug}.md is missing. It needs at least the name, tagline and intro.`);
        continue;
      }
      const story = convert(slug, english, lang, own);
      if (story.bodyLang !== lang)
        notes.push(`contents/${lang}/${slug}.md: no translation yet, the English story is shown`);
      stories[lang].push(story);
    }
    for (const story of stories[lang])
      for (const target of storyLinks(story.blocks))
        if (!source.en.has(target))
          errors.push(
            `contents/${story.bodyLang}/${story.slug}.md: links to "${target}.md", which does not exist`,
          );
    catalogues[lang] = { stories: stories[lang].map(toCard), latest };
  }

  const soundsPath = join(contentsDir, 'sounds.yaml');
  const sounds = new Set(
    existsSync(soundsPath) ? Object.keys(parseYaml(readFileSync(soundsPath, 'utf8')) as object) : [],
  );
  for (const lang of LANGS) {
    const dir = join(contentsDir, lang);
    for (const name of existsSync(dir) ? readdirSync(dir).sort() : []) {
      const script = scriptOf(name);
      if (!script) continue;
      const path = `contents/${lang}/${name}`;
      const story = stories[lang].find((s) => s.slug === script.slug);
      if (!story) {
        errors.push(`${path}: there is no story "${script.slug}"`);
        continue;
      }
      try {
        const { markdown } = splitFrontMatter(readFileSync(join(dir, name), 'utf8'));
        errors.push(...checkScript(markdown, sounds).map((problem) => `${path}: ${problem}`));
        const { intro, body } = toNarration(story);
        // The site is still right, so an edited story only warns. The recording is what needs attention.
        const difference = findDifference(markdown, script.kind === 'cover' ? intro : body, lang);
        if (difference) notes.push(`${path}: no longer matches the story. ${difference}`);
      } catch (error) {
        errors.push(`${path}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }
  return { catalogues, stories, audio, errors: [...new Set(errors)], notes: [...new Set(notes)] };
};

const toCard = ({ slug, category, name, tagline, intro, minutes, audio }: Story): StoryCard => ({
  slug,
  category,
  name,
  tagline,
  intro,
  minutes,
  audio,
});

const storyLinks = (blocks: Block[]): string[] => {
  const walk = (nodes: Inline[]): string[] =>
    nodes.flatMap((n) =>
      typeof n === 'string' || n.t === 'br' || n.t === 'ref'
        ? []
        : [...(n.t === 'story' ? [n.slug] : []), ...walk(n.c)],
    );
  return blocks.flatMap((b) => walk(b.c));
};
