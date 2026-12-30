// Runs the Worker as `wrangler dev` does: the real runtime, the real migrations
// and a real D1 database, in a folder that is thrown away afterwards.
import assert from 'node:assert/strict';
import { execFileSync, spawn, type ChildProcess } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';

const SITE = 'https://siyar.logfn.io';
const cwd = join(import.meta.dirname, '..');
const wrangler = join(cwd, '../../node_modules/wrangler/bin/wrangler.js');
const env = { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' };
const state = mkdtempSync(join(tmpdir(), 'siyar-api-'));
let address = '';
let worker: ChildProcess | undefined;

const freePort = () =>
  new Promise<number>((resolve, reject) => {
    const server = createServer().once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const found = server.address();
      server.close(() =>
        found && typeof found === 'object' ? resolve(found.port) : reject(new Error('no port')),
      );
    });
  });

const call = (path: string, method = 'GET', origin: string | null = SITE) =>
  fetch(address + path, { method, headers: origin ? { Origin: origin } : {} });
const json = async (path: string, method?: string) => (await call(path, method)).json();

before(async () => {
  execFileSync(
    process.execPath,
    [wrangler, 'd1', 'migrations', 'apply', 'siyar', '--local', '--persist-to', state],
    {
      cwd,
      env,
    },
  );
  const port = await freePort();
  address = `http://127.0.0.1:${port}`;
  const options = ['--ip', '127.0.0.1', '--port', `${port}`, '--inspector-port', `${await freePort()}`];
  worker = spawn(process.execPath, [wrangler, 'dev', ...options, '--persist-to', state], {
    cwd,
    env,
    stdio: 'ignore',
  });
  for (let i = 0; i < 100; i++) {
    if (worker.exitCode !== null) throw new Error('wrangler dev stopped');
    const ready = await fetch(`${address}/api/likes`).then(
      (response) => response.ok,
      () => false,
    );
    if (ready) return;
    await wait(200);
  }
  throw new Error('the Worker did not start');
});

after(async () => {
  if (worker && worker.exitCode === null) {
    const stopped = new Promise((resolve) => worker?.once('exit', resolve));
    worker.kill('SIGTERM');
    await stopped;
  }
  rmSync(state, { recursive: true, force: true });
});

test('counts likes, takes them back and never goes below 0', async () => {
  assert.deepEqual(await json('/api/likes'), {});
  assert.deepEqual(await json('/api/likes/al-khansa', 'POST'), { likes: 1 });
  assert.deepEqual(await json('/api/likes/al-khansa', 'POST'), { likes: 2 });
  assert.deepEqual(await json('/api/likes/the-prophets', 'POST'), { likes: 1 });
  assert.deepEqual(await json('/api/likes'), { 'al-khansa': 2, 'the-prophets': 1 });
  assert.deepEqual(await json('/api/likes/al-khansa', 'DELETE'), { likes: 1 });
  assert.deepEqual(await json('/api/likes/al-khansa', 'DELETE'), { likes: 0 });
  assert.deepEqual(await json('/api/likes/al-khansa', 'DELETE'), { likes: 0 });
  // A story without likes is not in the list, so the site cannot show a 0.
  assert.deepEqual(await json('/api/likes'), { 'the-prophets': 1 });
});

test('refuses what it does not know', async () => {
  assert.equal((await call('/api/likes/no-such-story', 'POST')).status, 404);
  assert.equal((await call('/api/likes/al-khansa/more', 'POST')).status, 404);
  assert.equal((await call('/')).status, 404);
  assert.equal((await call('/api/likes', 'POST')).status, 405);
  assert.equal((await call('/api/likes/al-khansa')).status, 405);
});

test('counts only for the site itself', async () => {
  const before = await json('/api/likes');
  for (const origin of ['https://example.com', 'http://localhost:5173', 'null', null]) {
    const response = await call('/api/likes/al-khansa', 'POST', origin);
    assert.equal(response.status, 403, `${origin}`);
    assert.equal(response.headers.get('access-control-allow-origin'), null);
  }
  assert.deepEqual(await json('/api/likes'), before);

  const preflight = await call('/api/likes/al-khansa', 'OPTIONS');
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), SITE);
  assert.match(preflight.headers.get('access-control-allow-methods') ?? '', /DELETE/);
});

// Last, because it uses up the allowance of this address.
test('slows down one address that sends too many likes', async () => {
  const statuses = new Set<number>();
  for (let i = 0; i < 130 && !statuses.has(429); i++)
    statuses.add((await call('/api/likes/al-khansa', i % 2 ? 'DELETE' : 'POST')).status);
  assert.deepEqual([...statuses], [200, 429]);
  // Reading the counts still works.
  assert.equal((await call('/api/likes')).status, 200);
});
