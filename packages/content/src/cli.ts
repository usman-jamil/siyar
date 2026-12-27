import { buildContent, buildNarration, ContentError, loadValidSite, paths } from './build.ts';

const commands = {
  build: () => ({ site: buildContent(), done: 'Content written to packages/content/dist' }),
  validate: () => ({ site: loadValidSite(), done: 'All stories are valid' }),
  narration: () => ({ site: buildNarration(), done: `Narration scripts written to ${paths.narration}` }),
};

const name = process.argv[2] ?? '';
if (!Object.hasOwn(commands, name)) {
  console.error(`Usage: node cli.ts <${Object.keys(commands).join('|')}>`);
  process.exit(2);
}
try {
  const { site, done } = commands[name as keyof typeof commands]();
  for (const note of site.notes) console.log(`note: ${note}`);
  console.log(`${done} (${site.catalogues.en.stories.length} stories, ${site.audio.length} recordings)`);
} catch (error) {
  if (!(error instanceof ContentError)) throw error;
  console.error(error.message);
  process.exit(1);
}
