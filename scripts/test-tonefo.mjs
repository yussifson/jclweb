// Run after a production build. No changes to the real catalogue.
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { setTimeout as sleep } from 'node:timers/promises';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const dir = mkdtempSync(join(tmpdir(), 'tonefo-test-'));
const env = { ...process.env, TONEFO_DATA_DIR: dir };
const port = '41879';
const origin = 'http://127.0.0.1:' + port;
let cookie = '';
async function send(action, data, status = 200) {
  const body = new FormData();
  for (const [k, v] of Object.entries(data)) {
    if (k === 'photos') {
      for (const photo of v) body.append(k, photo);
    } else body.set(k, v);
  }
  const r = await fetch(origin + '/api/tonefo?action=' + action, {
    method: 'POST',
    body,
    headers: { origin, cookie, 'x-tonefo': '1' },
  });
  const json = await r.json();
  assert.equal(r.status, status, JSON.stringify(json));
  if (action === 'login' && r.ok)
    cookie = r.headers.get('set-cookie').split(';')[0];
  return json.products;
}
const server = spawn(
  process.execPath,
  [
    require.resolve('next/dist/bin/next'),
    'start',
    '-H',
    '127.0.0.1',
    '-p',
    port,
  ],
  { env, stdio: 'inherit' },
);
try {
  for (let n = 0; n < 50; n++) {
    if (server.exitCode !== null) throw Error('Server exited early');
    try {
      const r = await fetch(origin + '/admin');
      assert.equal(r.status, 200);
      break;
    } catch (e) {
      if (n === 49) throw e;
      await sleep(300);
    }
  }
  const key = execFileSync(
    process.execPath,
    ['scripts/staff.mjs', 'add', 'test'],
    { env, encoding: 'utf8' },
  )
    .trim()
    .split('\n')
    .pop();
  const page = async () => {
    const r = await fetch(origin + '/tonefo');
    assert.equal(r.status, 200);
    return r.text();
  };
  await send('save', { name: 'hidden' }, 401);
  await send('login', { key: 'wrong' }, 401);
  await send('login', { key });
  assert.match(
    await (await fetch(origin + '/admin', { headers: { cookie } })).text(),
    /Add product/,
  );
  const base = {
    name: 'TonefoTest987',
    brand: 'TEST',
    stock: 'In stock',
    category: 'Home appliances',
    description: 'Test product',
    price: '123.45',
  };
  await send('save', { ...base, published: true }, 400);
  await send('save', { ...base, photos: [new Blob(['invalid'])] }, 400);
  const [draft] = await send('save', {
    ...base,
    photos: [
      new Blob([readFileSync('public/images/projects/project-01.jpg')], {
        type: 'image/jpeg',
      }),
    ],
  });
  const photo = origin + '/api/tonefo/photos/' + draft.photos[0];
  assert.equal((await fetch(photo)).status, 404);
  assert.equal((await fetch(photo, { headers: { cookie } })).status, 200);
  assert.doesNotMatch(await page(), /TonefoTest987/);
  const [live] = await send('save', { ...draft, published: true });
  assert.match(await page(), /TonefoTest987/);
  assert.equal((await fetch(photo)).headers.get('content-type'), 'image/webp');
  await send('save', draft, 409);
  const [copy] = await send('save', {
    ...live,
    id: '',
    version: 0,
    published: false,
    name: 'Duplicate987',
  });
  assert.notEqual(copy.id, live.id);
  assert.doesNotMatch(await page(), /Duplicate987/);
  await send('delete', copy);
  assert.equal((await fetch(photo)).status, 200);
  const [hidden] = await send('save', { ...live, published: false });
  assert.doesNotMatch(await page(), /TonefoTest987/);
  assert.deepEqual(await send('delete', hidden), []);
  await send('logout', { staff: 'test' });
  await send('save', base, 401);
  console.log('Tonefo publishing checks passed.');
} finally {
  if (server.exitCode === null) {
    server.kill();
    await once(server, 'exit');
  }
  rmSync(dir, { recursive: true, force: true });
}
