import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { paths } from '../src/build.ts';
import { loadSite } from '../src/load.ts';
import { plainText } from '../src/markdown.ts';
import { toNarration } from '../src/narration.ts';
import { divide, toSentences } from '../src/sentences.ts';
import type { Inline } from '../src/types.ts';

type Files = Record<string, string>;

const english = (slug: string, extra: { front?: string; body?: string } = {}) => `---
slug: ${slug}
order: 1
language: en
${extra.front ?? 'published: null'}
category: sahabi
name: { short: Name, full: Full name }
tagline: A line
intro: [One., Two.]
tribe: Quraysh
clan: Banu Taym
born: { when: c. 573 CE, where: Makkah }
accepted_islam: { when: c. 610 CE }
died: { when: 13 AH, where: Madinah }
key_events: [{ year: 13 AH, event: Dies }]
---
${extra.body ?? '## Before\n\nA fact.[^a] The Prophet ﷺ spoke.[^a]\n\n## References\n\n[^a]: A book: https://example.org/1\n'}`;

const urdu = (slug: string, body = '<!-- later -->') => `---
slug: ${slug}
language: ur
name: { short: نام, full: پورا نام }
tagline: ایک سطر
intro: [ایک۔]
---
${body}
`;

const site = (files: Files) => {
  const dir = mkdtempSync(join(tmpdir(), 'siyar-'));
  mkdirSync(join(dir, 'en'));
  mkdirSync(join(dir, 'ur'));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return loadSite(dir);
};

test('numbers a repeated reference once and drops the References heading', () => {
  const { stories, errors } = site({ 'en/a.md': english('a'), 'ur/a.md': urdu('a') });
  assert.deepEqual(errors, []);
  const story = stories.en[0]!;
  assert.deepEqual(story.blocks[1]!.c, [
    'A fact.',
    { t: 'ref', n: 1 },
    ' The Prophet ﷺ spoke.',
    { t: 'ref', n: 1 },
  ]);
  assert.equal(story.references.length, 1);
  assert.equal(story.blocks.length, 2);
});

test('shows the English body on an Urdu page until there is a translation', () => {
  const before = site({ 'en/a.md': english('a'), 'ur/a.md': urdu('a') });
  assert.equal(before.stories.ur[0]!.bodyLang, 'en');
  assert.equal(before.stories.ur[0]!.name, 'نام');
  const after = site({ 'en/a.md': english('a'), 'ur/a.md': urdu('a', '## پہلے\n\nایک بات۔[^a]') });
  assert.deepEqual(after.errors, []);
  assert.equal(after.stories.ur[0]!.bodyLang, 'ur');
  assert.equal(after.stories.ur[0]!.references.length, 1, 'the reference comes from the English file');
});

test('reports broken references, links, HTML and missing files', () => {
  const body = '## Before\n\nA.[^x] [Umar](nobody.md)\n\n<b>no</b>\n\n<div>no</div>\n\n[^y]: Unused.\n';
  const { errors } = site({ 'en/a.md': english('a', { body }) });
  for (const part of [
    '[^x] has no entry',
    '[^y] is never used',
    'nobody.md',
    'HTML is not allowed',
    'contents/ur/a.md is missing',
  ])
    assert.ok(
      errors.some((e) => e.includes(part)),
      `expected an error about: ${part}\n${errors.join('\n')}`,
    );
});

test('fills the six places of the banner by banner_priority, then with the newest stories', () => {
  const files: Files = {};
  const priority: Record<number, number> = { 1: 2, 3: 1 };
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const chosen = priority[n] ? `\nbanner_priority: ${priority[n]}` : '';
    files[`en/s${n}.md`] = english(`s${n}`, { front: `published: 2027-01-0${n}${chosen}` });
    files[`ur/s${n}.md`] = urdu(`s${n}`);
  }
  assert.deepEqual(site(files).catalogues.ur.banner, ['s3', 's1', 's8', 's7', 's6', 's5']);
});

test('picks up a recording from the language folder', () => {
  const { stories, audio } = site({
    'en/a.md': english('a'),
    'ur/a.md': urdu('a'),
    'ur/audio/a/intro.mp3': 'x',
  });
  assert.equal(stories.ur[0]!.audio.intro, 'media/ur/a/intro.mp3');
  assert.equal(stories.en[0]!.audio.intro, undefined);
  assert.equal(audio.length, 1);
});

test('reads the line times of a recording and checks them', () => {
  const withTimes = (times: string) =>
    site({
      'en/a.md': english('a'),
      'ur/a.md': urdu('a'),
      'en/audio/a/intro.mp3': 'x',
      'en/audio/a/intro.times.json': times,
    });
  const lines = withTimes('[]').stories.en[0]!.intro.length;
  const good = Array.from({ length: lines }, (_, i) => i + 0.5);
  assert.deepEqual(withTimes(JSON.stringify(good)).stories.en[0]!.audio.introTimes, good);
  assert.deepEqual(withTimes(JSON.stringify(good)).errors, []);
  for (const bad of [[...good, 99], good.toReversed()])
    assert.match(withTimes(JSON.stringify(bad)).errors.join(), /intro\.times\.json: must be a list/);
});

test('narration has no reference marks and speaks ﷺ in full', () => {
  const { stories } = site({ 'en/a.md': english('a'), 'ur/a.md': urdu('a') });
  assert.match(toNarration(stories.en[0]!).body, /A fact\. The Prophet peace be upon him spoke\./);
});

test('checks a recording script against its story', () => {
  const script = (body: string) =>
    site({
      'en/a.md': english('a'),
      'ur/a.md': urdu('a'),
      'sounds.yaml': 'wind: {}',
      'en/a.cover.md': `---\nslug: a\n---\n${body}`,
    });
  const good = script(
    '{{SOUND wind start}}\n[warmly] One.\n\n{{SOUND wind stop}}\n{{SILENCE 2}}\n[pause] Two!',
  );
  assert.deepEqual([good.errors, good.notes.filter((n) => n.includes('cover'))], [[], []]);
  assert.equal(good.stories.en.length, 1, 'a script is not a story');
  assert.match(script('One.\n\nThree.').notes.join(), /no longer matches the story/);
  const bad = script('{{SOUND wind start}}\n{{SOUND drum once}}\n[laughs] One.\n\nTwo.').errors.join('\n');
  assert.match(bad, /"drum" is not in/);
  assert.match(bad, /\[laughs\] is not an approved/);
  assert.match(bad, /"wind" never ends/);
});

test('the real contents are valid', () => {
  const { errors, notes } = loadSite(paths.contents);
  assert.deepEqual(errors, []);
  // Correcting a story may leave its recording behind. Then make the word times again, or remove the file.
  assert.deepEqual(
    notes.filter((n) => n.includes('story.words.json')),
    [],
  );
});

test('sentences: speech stays with its speaker, and short ones stand alone', () => {
  assert.deepEqual(
    toSentences('"Why do you smile, Messenger of Allah?" she asked. He answered her at once. Gently.'),
    ['"Why do you smile, Messenger of Allah?" she asked.', 'He answered her at once.', 'Gently.'],
  );
  assert.deepEqual(toSentences('یہ کون ہے؟ وہ داؤد تھے۔'), ['یہ کون ہے؟', 'وہ داؤد تھے۔']);
});

test('sentences keep their formatting, and a reference stays with the one before it', () => {
  const nodes: Inline[] = [
    'He came.',
    { t: 'ref', n: 1 },
    ' He ',
    { t: 'em', c: ['sat down. Then he'] },
    ' slept.',
    { t: 'ref', n: 2 },
  ];
  assert.deepEqual(divide(nodes, toSentences(plainText(nodes))), [
    ['He came.', { t: 'ref', n: 1 }],
    ['He ', { t: 'em', c: ['sat down.'] }],
    [{ t: 'em', c: ['Then he'] }, ' slept.', { t: 'ref', n: 2 }],
  ]);
});

test('sentences of the real stories keep every word and reference, and rise in time', () => {
  const { stories } = loadSite(paths.contents);
  const marks = (nodes: Inline[]) => JSON.stringify(nodes).match(/"t":"(ref|br)"/g)?.length ?? 0;
  const tidy = (text: string) => text.replace(/\s+/g, ' ').trim();
  for (const story of [...stories.en, ...stories.ur]) {
    const name = `${story.lang}/${story.slug}`;
    story.blocks.forEach((block, i) => {
      const sentences = story.sentences[i]!;
      assert.equal(
        sentences.map((s) => tidy(plainText(s.c))).join(' '),
        tidy(plainText(block.c)),
        `${name} block ${i}`,
      );
      assert.equal(marks(sentences.flatMap((s) => s.c)), marks(block.c), `${name} block ${i}`);
    });
    const times = story.sentences.flat().flatMap((s) => (s.at === undefined ? [] : [s.at]));
    assert.ok(
      times.every((t, i) => i === 0 || t > times[i - 1]!),
      name,
    );
  }
});

test('sentences without word times are spread by length, and wrong word times are reported', () => {
  const files = {
    'en/a.md': english('a'),
    'ur/a.md': urdu('a'),
    'en/audio/a/story.mp3': '',
    'en/audio/a/story.times.json': '[1, 3]',
  };
  assert.equal(site(files).stories.en[0]!.sentences[1]![0]!.at, 3);
  // "The Prophet ﷺ spoke." is spoken as seven words.
  const right = site({ ...files, 'en/audio/a/story.words.json': '[[1], [3, 4, 5, 6, 7, 8, 9, 10, 11]]' });
  assert.deepEqual(
    right.notes.filter((n) => n.includes('words')),
    [],
  );
  const wrong = site({ ...files, 'en/audio/a/story.words.json': '[[1], [3, 4]]' });
  assert.deepEqual(wrong.errors, []);
  assert.ok(wrong.notes.some((n) => n.includes('story.words.json') && n.includes('paragraph 2')));
});

test('a foundation says what it is about and needs no life dates or timeline', () => {
  const article = english('a')
    .replace('category: sahabi', 'category: foundation\nabout: An idea\nmain_sources: The Quran')
    .replace(/^(tribe|clan|born|died|accepted_islam):.*\n/gm, '')
    .replace(/^key_events:.*\n(?: +-.*\n)*/m, '');
  assert.ok(!article.includes('key_events'));
  const { stories, errors } = site({ 'en/a.md': article, 'ur/a.md': urdu('a') });
  assert.deepEqual(errors, []);
  assert.deepEqual(
    stories.en[0]!.facts.map((f) => f.key),
    ['about', 'mainSources'],
  );
  assert.deepEqual(stories.en[0]!.timeline, []);
  assert.equal(stories.ur[0]!.factsLang, 'en');
  const translated = urdu('a').replace('language: ur', 'language: ur\nabout: x\nmain_sources: y');
  assert.equal(site({ 'en/a.md': article, 'ur/a.md': translated }).stories.ur[0]!.factsLang, 'ur');
});

test('a prophet has his people and what he is known for, and no dates', () => {
  const story = english('a')
    .replace(
      'category: sahabi',
      'category: prophet\npeople: A people\nknown_for: Patience\nmain_sources: The Quran',
    )
    .replace(/^(tribe|clan|born|died|accepted_islam):.*\n/gm, '')
    .replace(/^key_events:.*\n(?: +-.*\n)*/m, '');
  const { stories, errors } = site({ 'en/a.md': story, 'ur/a.md': urdu('a') });
  assert.deepEqual(errors, []);
  assert.deepEqual(
    stories.en[0]!.facts.map((f) => f.key),
    ['people', 'knownFor', 'mainSources'],
  );
  assert.equal(stories.ur[0]!.factsLang, 'en');
  const translated = urdu('a').replace(
    'language: ur',
    'language: ur\npeople: x\nknown_for: y\nmain_sources: z',
  );
  assert.equal(site({ 'en/a.md': story, 'ur/a.md': translated }).stories.ur[0]!.factsLang, 'ur');
});

test('a scholar has a known_for fact and needs no tribe or acceptance of Islam', () => {
  const scholar = english('a')
    .replace('category: sahabi', 'category: scholar\nknown_for: A book')
    .replace(/^(tribe|clan|accepted_islam):.*\n/gm, '');
  const { stories, errors } = site({ 'en/a.md': scholar, 'ur/a.md': urdu('a') });
  assert.deepEqual(errors, []);
  assert.equal(stories.en[0]!.category, 'scholar');
  assert.deepEqual(
    stories.en[0]!.facts.map((f) => f.key),
    ['knownFor', 'born', 'died'],
  );
  assert.equal(stories.ur[0]!.factsLang, 'en');
});
