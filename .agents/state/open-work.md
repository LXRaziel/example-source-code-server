---
name: Open Work
description: Work that is in progress or planned for this repository, with the evidence for each item.
tags:
  - agents/state
updated: 2026-12-04
---

# Open Work

This list is the task record for the example application, decided on 2026-12-04. Each task is one branch and one pull request, merged in order.

## Planned

- [ ] Task 1, `plan/example-app`: agent docs and this plan.
- [ ] Task 2, `feat/example-app`: Express + TypeScript server. `/` shows "This is server page." with license and version status. License check against `POST /api/verify` (key from `LICENSE_KEY`, cached), per IP rate limit on every route, version check against `POST /api/version`, `npm run update` source update through `POST /api/update/source_code`. One responsibility per file.
- [ ] Task 3, `ci/release-sync`: GitHub Actions workflow that calls `POST {SERVER_URL}/api/sync` with the `ORG_TOKEN` secret when a release is published.
- [ ] Task 4, `release/1.0.0`: version 1.0.0, `wiki/logs/1/0/0/CHANGELOG.md`, closing history entry.
