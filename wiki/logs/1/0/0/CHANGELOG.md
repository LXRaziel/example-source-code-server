# 1.0.0

First release of the example Express server for the LXRaziel developer API.

## Added

- Page `/` says "This is server page." and `GET /status` reports the license and
  version check results as JSON.
- License check: every request is gated by `POST {SERVER_URL}/api/verify` with
  `LICENSE_KEY` (default `lic-test`). Results are cached for ten minutes and a refused
  license answers 403 with the reason.
- Per IP rate limit on every route (`RATE_LIMIT_PER_MINUTE`, default 60), answering 429.
- Version check against `POST {SERVER_URL}/api/version` with the `package.json` version.
- Source update: `npm run update` calls `POST {SERVER_URL}/api/update/source_code` with
  the Git blob hashes of local files and writes the changed files it returns.
- CI: `checks.yml` type checks and tests on every push and pull request.
  `release-sync.yml` syncs releases to LXRaziel with the `ORG_TOKEN` secret and
  `SERVER_URL`.
