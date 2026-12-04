// Refuses every request with 403 while the license is not valid.

import type { NextFunction, Request, Response } from 'express';
import type { TimedCache } from '../cache/timedCache.ts';
import type { LicenseStatus } from '../license/verify.ts';

export function requireLicense(license: TimedCache<LicenseStatus>) {
  return async (_req: Request, res: Response, next: NextFunction) => {
    const status = await license.get();
    if (status.valid) return next();
    res.status(403).type('html').send(`<!doctype html><title>License required</title><h1>License required</h1><p>${escapeHtml(status.message)}</p>`);
  };
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);
}
