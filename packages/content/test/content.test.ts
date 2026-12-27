import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { paths } from '../src/build.ts';
import { loadSite } from '../src/load.ts';
import { toNarration } from '../src/narration.ts';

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

test('puts the five newest stories in the banner', () => {
  const files: Files = {};
  for (const n of [1, 2, 3, 4, 5, 6]) {
    files[`en/s${n}.md`] = english(`s${n}`, { front: `published: 2027-01-0${n}` });
    files[`ur/s${n}.md`] = urdu(`s${n}`);
  }
  assert.deepEqual(site(files).catalogues.ur.latest, ['s6', 's5', 's4', 's3', 's2']);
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
  assert.deepEqual(loadSite(paths.contents).errors, []);
});
