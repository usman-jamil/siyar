/**
 * Draws the pictures of shared links (src/share) and the PNG icons (src/*.png).
 * It needs Chrome, so it is run by hand and its files are committed. The build only uses them.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const root = resolve(import.meta.dirname, '..');
const browser = [
  process.env['CHROME_PATH'],
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('Chrome was not found. Set CHROME_PATH to its program file.');

const icon = readFileSync(join(root, 'src/favicon.svg'), 'utf8');
const dataUrl = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

const vite = await createServer({ root, server: { middlewareMode: true, ws: false }, appType: 'custom' });
const { cards } = (await vite.ssrLoadModule(
  '/scripts/share-cards.tsx',
)) as typeof import('./share-cards.tsx');
// Vite names picture files outside apps/web by their full path. The page drawn below is itself a file.
const pictures = cards(dataUrl(icon)).map(({ name, html }) => ({
  name,
  html: html.replaceAll('"/@fs/', '"file:///'),
}));
await vite.close();

const styles = [
  '@fontsource/noto-nastaliq-urdu/arabic-500.css',
  '@fontsource/noto-nastaliq-urdu/arabic-700.css',
  '@fontsource/reem-kufi/latin-700.css',
  '@fontsource/source-sans-3/latin-600.css',
  '@siyar/scenes/scenes.css',
].map((name) => import.meta.resolve(name));
styles.push(pathToFileURL(join(import.meta.dirname, 'share-cards.css')).href);

const temporary = mkdtempSync(join(tmpdir(), 'siyar-share-'));
const chrome = spawn(
  browser,
  ['--headless=new', '--remote-debugging-port=0', '--no-first-run', `--user-data-dir=${temporary}/profile`],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);

/** Chrome's own remote control, so that no extra package is needed. */
const connect = async () => {
  const address = await new Promise<string>((found, failed) => {
    let output = '';
    chrome.stderr.on('data', (text) => {
      output += String(text);
      const url = /ws:\/\/\S+/.exec(output)?.[0];
      if (url) found(url);
    });
    chrome.on('error', failed);
    chrome.on('exit', () => failed(new Error(`Chrome stopped. ${output}`)));
  });
  const socket = new WebSocket(address);
  await new Promise((open, failed) => {
    socket.onopen = open;
    socket.onerror = () => failed(new Error('No connection to Chrome.'));
  });
  type Answer = { id?: number; result?: Record<string, unknown>; error?: { message: string } };
  const waiting = new Map<number, (answer: Answer) => void>();
  socket.onmessage = ({ data }) => {
    const answer = JSON.parse(String(data)) as Answer;
    if (answer.id !== undefined) waiting.get(answer.id)?.(answer);
  };
  let last = 0;
  const send = async (method: string, params: object = {}, sessionId?: string) => {
    const id = ++last;
    const answer = await new Promise<Answer>((done) => {
      waiting.set(id, done);
      socket.send(JSON.stringify({ id, method, params, sessionId }));
    });
    waiting.delete(id);
    if (answer.error) throw new Error(`${method}: ${answer.error.message}`);
    return answer.result ?? {};
  };
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  return (method: string, params?: object) => send(method, params, String(sessionId));
};

try {
  const send = await connect();
  const draw = async (body: string, width: number, height: number, format: 'jpeg' | 'png', to: string) => {
    const page = join(temporary, 'page.html');
    const links = styles.map((href) => `<link rel="stylesheet" href="${href}">`).join('');
    writeFileSync(page, `<!doctype html><meta charset="utf-8">${links}${body}`);
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: `${pathToFileURL(page).href}?${to}` });
    const { result } = await send('Runtime.evaluate', {
      awaitPromise: true,
      returnByValue: true,
      // Resolves with the names of fonts and pictures that did not load.
      expression: `(async () => {
        if (document.readyState !== 'complete') await new Promise((done) => addEventListener('load', done));
        await document.fonts.ready;
        return [
          ...[...document.fonts].filter((f) => f.status === 'error').map((f) => f.family),
          ...[...document.images].filter((i) => !i.naturalWidth).map(() => 'icon'),
        ].join();
      })()`,
    });
    const failed = (result as { value?: string }).value;
    if (failed !== '') throw new Error(`${to}: not loaded: ${failed}`);
    const { data } = await send('Page.captureScreenshot', {
      format,
      ...(format === 'jpeg' && { quality: 84 }),
    });
    const file = join(root, 'src', to);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(String(data), 'base64'));
  };

  rmSync(join(root, 'src/share'), { recursive: true, force: true });
  for (const { name, html } of pictures) await draw(html, 1200, 630, 'jpeg', `share/${name}.jpg`);

  // Phones round the corners themselves.
  const square = dataUrl(icon.replace(' rx="14"', ''));
  const image = (size: number) =>
    `<img src="${square}" width="${size}" height="${size}" style="display:block">`;
  await draw(image(180), 180, 180, 'png', 'apple-touch-icon.png');
  await draw(image(192), 192, 192, 'png', 'icon-192.png');
  console.log(`${pictures.length} pictures and 2 icons written to apps/web/src`);
} finally {
  const gone = new Promise((done) => chrome.once('exit', done));
  if (chrome.kill()) await gone;
  rmSync(temporary, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
