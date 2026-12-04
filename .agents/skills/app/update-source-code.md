---
name: Update Source Code
description: Bring this copy's source code to the latest release with npm run update.
tags:
  - agents/skill
  - area/app
related:
  - "[[lxraziel-integration]]"
updated: 2026-12-04
---

# Update Source Code

Write only the changed files of the latest release into this checkout.

## Prerequisites

- `.env` as in [[run-the-server]] with a valid `LICENSE_KEY` (unless the repository is free).

## Steps

1. `npm run update`
2. If `package.json` changed, run `npm install`.
3. Restart the server.

## Verification

- The command prints the server's message, then one `updated {path}` line per written file.

## Troubleshooting

> [!failure] Exits with "License: You can't be authorized: ..."
> `LICENSE_KEY` is wrong, revoked or for another repository.
