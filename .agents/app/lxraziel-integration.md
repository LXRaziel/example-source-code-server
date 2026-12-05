---
name: LXRaziel Integration
description: Which LXRaziel endpoints this repository calls, with which fields and environment variables.
tags:
  - agents/domain
  - area/integration
related:
  - "[[app-structure]]"
source-paths:
  - src/license/
  - src/version/
  - src/update/
  - .github/workflows/
updated: 2026-12-04
---

# LXRaziel Integration

Contract level only. Base URL is `{SERVER_URL}/api` (`apiBaseFrom` in `src/config/env.ts`).

| Endpoint | Caller | Sends | Reads |
|----------|--------|-------|-------|
| `POST /verify` | `src/license/verify.ts` | `token` (`LICENSE_KEY`), `org_slug`, `repo_slug` | `valid`, `code`, `message`, `checked_at` |
| `POST /version` | `src/version/check.ts` | `org_slug`, `repo_slug`, `version` (package.json) | `update_available`, `code`, `message`, `latest_version` |
| `POST /update/source_code` | `src/update/sourceUpdate.ts` | `org_slug`, `repo_slug`, `version`, `token`, `files[{path, sha}]` | `files[{path, content}]`, `removed`, `too_large`, `complete`, `message` |

Errors are `{ error: { code, message, retry_after_seconds? } }` with a non 2xx status. `POST /verify` answers 200 even for an invalid license.
