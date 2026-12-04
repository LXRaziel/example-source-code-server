# example-source-code-server

An example Express server written in TypeScript. It shows how software sold on
LXRaziel checks its license, checks for a new version and updates its own source code.

Page `/` says "This is server page." with the license and version status.

## Run

```bash
cp .env.example .env   # then fill in SERVER_URL, ORG_SLUG, REPO_SLUG and LICENSE_KEY
npm install
npm start              # http://localhost:4000
```

| Variable | Meaning |
|---|---|
| `SERVER_URL` | The LXRaziel server's domain, for example `https://server.example.com`. |
| `ORG_SLUG`, `REPO_SLUG` | This repository on LXRaziel: `/org/{ORG_SLUG}/repo/{REPO_SLUG}`. |
| `LICENSE_KEY` | The buyer's license token (`lic-test` in the example env). |
| `PORT` | Port to listen on (4000). |
| `RATE_LIMIT_PER_MINUTE` | Requests per minute each IP may make (60). |

## What it does

- **License:** on start and then at most every ten minutes it calls `POST /api/verify`.
  While the license is not valid every page answers 403 with the reason.
- **Rate limit:** every route is limited per IP, so visitors cannot flood the server.
- **Version:** it calls `POST /api/version` with the version in `package.json` and shows
  whether a newer release exists. `GET /status` returns both checks as JSON.
- **Update:** `npm run update` sends the Git blob hash of every file to
  `POST /api/update/source_code` and writes only the files that changed. Restart after.
- **Release sync:** when a release is published, `.github/workflows/release-sync.yml`
  calls `POST /api/sync` with the `SERVER_URL` and `ORG_TOKEN` repository secrets
  (variables `ORG_SLUG` and `REPO_SLUG` default to the GitHub names).

## Test

```bash
npm run typecheck
npm test
```
