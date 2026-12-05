---
name: Run the Server
description: Start the example server locally against an LXRaziel server.
tags:
  - agents/skill
  - area/app
related:
  - "[[app-structure]]"
updated: 2026-12-04
---

# Run the Server

Start the server on `PORT` with the license and version checks.

## Prerequisites

- Node 20 or later. `.env` copied from `.env.example` with `SERVER_URL`, `ORG_SLUG`, `REPO_SLUG`, `LICENSE_KEY`.

## Steps

1. `npm install`
2. `npm start` (or `npm run dev` to restart on changes)

## Verification

- The console prints `License: ...`, the version line and `Listening on http://localhost:{PORT}`.
- `curl -i localhost:4000/` answers 200 with "This is server page." for a valid license, 403 otherwise.
