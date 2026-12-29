import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

type Server = typeof import('../src/entry-server.tsx');

const dist = resolve(import.meta.dirname, '../../../dist');
const site = join(dist, 'web');
const server = (await import(pathToFileURL(join(dist, '.ssr/entry-server.js')).href)) as Server;
const template = readFileSync(join(site, 'index.html'), 'utf8');

/** React puts the tags that belong in <head> at the start of its output. */
const HEAD_TAGS = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)+/;

const save = (path: string, text: string) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
};

const page = async (path: string) => {
  const { html, lang, dir } = await server.render(path);
  const head = HEAD_TAGS.exec(html)?.[0] ?? '';
  if (!head.includes('<title>')) throw new Error(`${path} has no title`);
  return template
    .replace(/<html [^>]*>/, `<html lang="${lang}" dir="${dir}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => html.slice(head.length));
};

for (const { lang, slug } of server.missingShareImages)
  console.warn(`No link preview for ${lang}/${slug}. Run: npx nx share-images web`);
for (const path of server.pages) save(join(site, path, 'index.html'), await page(path));
save(join(site, '404.html'), await page('/404'));
save(
  join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${server.pages
    .map((path) => `  <url><loc>${server.siteUrl}${path}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
save(join(site, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${server.siteUrl}/sitemap.xml\n`);
rmSync(join(dist, '.ssr'), { recursive: true });
console.log(`${server.pages.length} pages and 404.html written to dist/web`);
