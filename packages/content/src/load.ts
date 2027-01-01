import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { definitionToInline, parseBody, plainText, toBlocks } from './markdown.ts';
import { toNarration, toSpoken } from './narration.ts';
import { checkScript, findDifference, scriptOf } from './script.ts';
import { divide, toSentences } from './sentences.ts';
import type { Block, Catalogue, Inline, Lang, Story, StoryAudio, StoryCard } from './types.ts';
import { CATEGORIES, LANGS } from './types.ts';

/** A calm narrator. Used to work out listening time. */
const WORDS_PER_MINUTE = 130;
const BANNER_SIZE = 6;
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

  /** `story.words.json` beside a recording: the start of every word, one list for each heading or paragraph. */
  const readWordTimes = (path: string, lang: Lang, blocks: Block[], starts: number[] | undefined) => {
    const file = join(contentsDir, path);
    if (!existsSync(file)) return undefined;
    try {
      const times: unknown = JSON.parse(readFileSync(file, 'utf8'));
      const wrong = blocks.findIndex((block, i) => {
        const list: unknown = Array.isArray(times) ? times[i] : undefined;
        return !(
          Array.isArray(list) &&
          list.length === countWords(plainText(block.c), lang) &&
          list.every((t, n) => typeof t === 'number' && t >= 0 && (n === 0 || t >= list[n - 1])) &&
          (!starts || Math.abs(list[0] - (starts[i] ?? 0)) < 0.05)
        );
      });
      if (wrong < 0) return times as number[][];
      // The words on the page may be corrected before the recording is, so this does not stop the build.
      notes.push(
        `contents/${path}: does not fit paragraph ${wrong + 1}. Sentences are timed by length until it is made again.`,
      );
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

    const named = text(english, 'category');
    const category = CATEGORIES.find((c) => c === named);
    if (named && !category)
      errors.push(`${english.path}: "category" must be one of ${CATEGORIES.join(', ')}`);
    const scholar = category === 'scholar';
    // An article about an idea has no birth, death or tribe, and often no dates.
    const foundation = category === 'foundation';

    // The years of the prophets are not known, so their stories have no dates either.
    const prophet = category === 'prophet';

    const needed = foundation
      ? ['about', 'main_sources']
      : prophet
        ? ['people', 'known_for', 'main_sources']
        : [scholar ? 'known_for' : 'tribe', 'key_events'];
    const hasFacts = lang === 'en' || needed.every((key) => at(own.front, key) !== undefined);
    const facts = hasFacts ? own : english;
    const events = facts.front.key_events ?? (foundation || prophet ? [] : undefined);
    if (!Array.isArray(events) || !events.every((e) => at(e, 'year') && at(e, 'event')))
      errors.push(`${facts.path}: "key_events" must be a list of {year, event}`);

    const words = blocks.reduce((sum, b) => sum + plainText(b.c).split(/\s+/).filter(Boolean).length, 0);

    return {
      slug,
      lang,
      category: category ?? 'sahabi',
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
      facts: foundation
        ? [
            { key: 'about', value: text(facts, 'about') },
            { key: 'mainSources', value: text(facts, 'main_sources') },
          ]
        : prophet
          ? [
              { key: 'people', value: text(facts, 'people') },
              { key: 'knownFor', value: text(facts, 'known_for') },
              { key: 'mainSources', value: text(facts, 'main_sources') },
            ]
          : [
              scholar
                ? { key: 'knownFor', value: text(facts, 'known_for') }
                : {
                    key: 'tribe',
                    value: [text(facts, 'tribe'), at(facts.front, 'clan')]
                      .filter(Boolean)
                      .join(lang === 'ur' && hasFacts ? '، ' : ', '),
                  },
              { key: 'born', value: `${text(facts, 'born.when')}. ${text(facts, 'born.where')}` },
              ...(scholar
                ? []
                : [{ key: 'acceptedIslam' as const, value: text(facts, 'accepted_islam.when') }]),
              { key: 'died', value: `${text(facts, 'died.when')}. ${text(facts, 'died.where')}` },
            ],
      timeline: Array.isArray(events)
        ? events.map((e) => ({ year: String(at(e, 'year')), event: String(at(e, 'event')) }))
        : [],
      blocks,
      sentences: [],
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
  // The owner chooses the banner with banner_priority. Places left over go to the newest stories.
  const compare = (a: number, b: number) => (a === b ? 0 : a < b ? -1 : 1);
  const banner = rank
    .toSorted(
      (a, b) =>
        compare(a.priority, b.priority) || b.published.localeCompare(a.published) || a.order - b.order,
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
    catalogues[lang] = { stories: stories[lang].map(toCard), banner };
  }

  for (const lang of LANGS)
    for (const story of stories[lang]) {
      const { story: recording, storyTimes: starts } = story.audio;
      const words =
        recording && story.bodyLang === lang
          ? readWordTimes(`${lang}/audio/${story.slug}/story.words.json`, lang, story.blocks, starts)
          : undefined;
      story.sentences = story.blocks.map((block, i) => {
        const texts = toSentences(plainText(block.c));
        const times = starts && timesOf(texts, lang, starts[i] ?? 0, starts[i + 1], words?.[i]);
        return divide(block.c, texts).map((c, n) => {
          const at = times?.[n];
          return at === undefined ? { c } : { c, at };
        });
      });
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

/** Counted as the voice says them: ﷺ is one sign, but several words. */
const countWords = (text: string, lang: Lang) => toSpoken(text, lang).split(' ').filter(Boolean).length;

/** When each sentence starts. Without word times, it gets the share of the paragraph that its length suggests. */
const timesOf = (
  sentences: string[],
  lang: Lang,
  start: number,
  end: number | undefined,
  words?: number[],
): number[] => {
  const total = sentences.reduce((sum, s) => sum + s.length, 0);
  // The last paragraph has no next one. A narrator says about 14 letters a second.
  const span = (end ?? start + total / 14) - start;
  let letters = 0;
  let word = 0;
  return sentences.map((sentence) => {
    const time = words?.[word] ?? Math.round((start + (span * letters) / total) * 100) / 100;
    letters += sentence.length;
    word += countWords(sentence, lang);
    return time;
  });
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
