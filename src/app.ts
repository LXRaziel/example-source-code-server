// The Express app: rate limit first, then the license gate, then the routes.

import express from 'express';
import type { Config } from './config/env.ts';
import { perIpLimit } from './http/rateLimit.ts';
import { requireLicense } from './http/requireLicense.ts';
import { routes } from './http/routes.ts';
import type { AppStatus } from './status.ts';

export function createApp(config: Config, status: AppStatus, current: string) {
  const app = express();
  app.disable('x-powered-by');
  // Behind one reverse proxy (Render, nginx), so req.ip is the client's IP.
  app.set('trust proxy', 1);
  app.use(perIpLimit(config.rateLimitPerMinute));
  app.use(requireLicense(status.license));
  app.use(routes(status, current));
  return app;
}
