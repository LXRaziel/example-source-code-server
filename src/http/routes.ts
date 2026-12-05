// Page "/" and a JSON status endpoint.

import { Router } from 'express';
import type { AppStatus } from '../status.ts';
import { homePage } from '../views/homePage.ts';

export function routes(status: AppStatus, current: string): Router {
  const r = Router();
  r.get('/', async (_req, res) => {
    const [license, version] = await Promise.all([status.license.get(), status.version.get()]);
    res.type('html').send(homePage(license, version, current));
  });
  r.get('/status', async (_req, res) => {
    const [license, version] = await Promise.all([status.license.get(), status.version.get()]);
    res.json({ version: current, license, update: version });
  });
  return r;
}
