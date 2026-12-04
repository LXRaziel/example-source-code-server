import assert from 'node:assert/strict';
import { test } from 'node:test';
import { apiBaseFrom } from '../src/config/env.ts';
import { blobSha } from '../src/update/blobSha.ts';
import { safeTarget } from '../src/update/writeFiles.ts';
import { TimedCache } from '../src/cache/timedCache.ts';

test('blob hash matches git hash-object', () => {
  // printf 'hello\n' | git hash-object --stdin
  assert.equal(blobSha(Buffer.from('hello\n')), 'ce013625030ba8dba906f756967f9e9ca394464a');
});

test('server url becomes the api base', () => {
  assert.equal(apiBaseFrom('server.example.com'), 'https://server.example.com/api');
  assert.equal(apiBaseFrom('https://server.example.com/api/'), 'https://server.example.com/api');
  assert.equal(apiBaseFrom('localhost:3000'), 'http://localhost:3000/api');
});

test('update paths stay inside the root and skip secrets', () => {
  assert.equal(safeTarget('/app', '../etc/passwd'), null);
  assert.equal(safeTarget('/app', '.env'), null);
  assert.equal(safeTarget('/app', 'node_modules/x.js'), null);
  assert.equal(safeTarget('/app', 'src/index.ts'), '/app/src/index.ts');
});

test('the cache keeps an answer ten minutes and shares one call', async () => {
  let now = 0;
  let calls = 0;
  const cache = new TimedCache(async () => ++calls, () => -1, 1000, () => now);
  const [a, b] = await Promise.all([cache.get(), cache.get()]);
  assert.deepEqual([a, b, calls], [1, 1, 1]);
  now = 999;
  assert.equal(await cache.get(), 1);
  now = 1000;
  assert.equal(await cache.get(), 2);
});
