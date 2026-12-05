---
name: Application Structure
description: How the example server is laid out, one responsibility per file, and how a request flows through it.
tags:
  - agents/domain
  - area/app
related:
  - "[[lxraziel-integration]]"
source-paths:
  - src/
  - test/
updated: 2026-12-04
---

# Application Structure

An Express 5 server in TypeScript, run with `tsx` (no build step). Every file holds one responsibility.

## Structure

| Path | Role |
|------|------|
| `src/index.ts` | Entry: load config, run the first license and version check, listen. |
| `src/app.ts` | Express app: per IP rate limit, then license gate, then routes. |
| `src/config/env.ts` | Reads `SERVER_URL`, `ORG_SLUG`, `REPO_SLUG`, `LICENSE_KEY`, `PORT`, `RATE_LIMIT_PER_MINUTE`; builds the API base. |
| `src/cache/timedCache.ts` | Ten minute cache shared by both remote checks; one call in flight at a time. |
| `src/status.ts` | The license and version caches the app reads. |
| `src/license/verify.ts` | One `POST /api/verify` call. |
| `src/version/current.ts`, `src/version/check.ts` | The running version (from `package.json`) and one `POST /api/version` call. |
| `src/lxraziel/client.ts` | The only HTTP client; throws `LxrazielError` on non 2xx. |
| `src/http/rateLimit.ts` | `express-rate-limit`, per IP, 429 `RATE_LIMITED`. |
| `src/http/requireLicense.ts` | 403 page while the license is not valid; `escapeHtml`. |
| `src/http/routes.ts` | `GET /` (HTML) and `GET /status` (JSON). |
| `src/views/homePage.ts` | HTML of `/`: "This is server page." plus status lines. |
| `src/update/` | Source update: `blobSha.ts`, `localFiles.ts`, `writeFiles.ts`, `sourceUpdate.ts`, `cli.ts`. |
| `test/` | `node:test` suites run through `tsx --test`. |

## Rules and Invariants

- Only `src/lxraziel/client.ts` calls `fetch`.
- Never call LXRaziel per visitor request: read through `TimedCache`.
- The update never writes outside the repository root nor into `.git`, `node_modules`, `dist` or `.env` (`safeTarget` in `src/update/writeFiles.ts`).
- `app.set('trust proxy', 1)` assumes exactly one reverse proxy in front; change it if that is not true, or the rate limit keys on the proxy IP.
