// Per IP rate limit on every route, so nobody can flood this server (or, through
// it, the license server). Answers 429 with Retry-After.

import { rateLimit } from 'express-rate-limit';

export function perIpLimit(perMinute: number) {
  return rateLimit({
    windowMs: 60_000,
    limit: perMinute,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: { code: 'RATE_LIMITED', message: 'Too many requests. Slow down and try again shortly.' } },
  });
}
