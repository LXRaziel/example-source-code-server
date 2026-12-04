import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import { createApp } from '../src/app.ts';
import { TimedCache } from '../src/cache/timedCache.ts';
import type { Config } from '../src/config/env.ts';
import type { LicenseStatus } from '../src/license/verify.ts';
import type { AppStatus } from '../src/status.ts';

const config: Config = { apiBase: 'http://unused/api', orgSlug: 'acme', repoSlug: 'demo', licenseKey: 'lic-test', port: 0, rateLimitPerMinute: 3 };

function statusWith(license: LicenseStatus): AppStatus {
  return {
    license: new TimedCache(async () => license, () => license),
    version: new TimedCache(
      async () => ({ updateAvailable: true, code: 426, message: 'A new version is available: v1.1.0.', current: '1.0.0', latest: 'v1.1.0' }),
      () => null,
    ),
  };
}

async function get(status: AppStatus, times: number): Promise<{ codes: number[]; body: string }> {
  const server = createApp(config, status, '1.0.0').listen(0);
  const { port } = server.address() as AddressInfo;
  const codes: number[] = [];
  let body = '';
  for (let i = 0; i < times; i++) {
    const res = await fetch(`http://127.0.0.1:${port}/`);
    codes.push(res.status);
    if (i === 0) body = await res.text();
  }
  server.close();
  return { codes, body };
}

test('a valid license shows the server page with its version status', async () => {
  const { codes, body } = await get(statusWith({ valid: true, code: 200, message: 'License verified.', checkedAt: '' }), 1);
  assert.equal(codes[0], 200);
  assert.match(body, /This is server page\./);
  assert.match(body, /A new version is available: v1\.1\.0\./);
});

test('an invalid license is refused and each IP is rate limited', async () => {
  const { codes, body } = await get(statusWith({ valid: false, code: 404, message: 'the token was not found', checkedAt: '' }), 4);
  assert.deepEqual(codes, [403, 403, 403, 429]);
  assert.match(body, /the token was not found/);
});
