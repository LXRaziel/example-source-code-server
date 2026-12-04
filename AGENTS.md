---
name: Agent Entry File
description: Entry point for AI agents working in example-source-code-server. Summarizes the repository and links to detailed docs, skills, current state, and history.
tags:
  - agents/entry
updated: 2026-12-04
---

# Agent Entry File

> [!info] Audience
> This file and everything under `.agents/` are written for AI agents working in this repository. Human-facing documentation lives in `README.md`.

Example Express server written in TypeScript that shows how a program sold on LXRaziel verifies its license, checks for a new version and updates its own source code through the LXRaziel developer API. Page `/` says "This is server page."

## Tech Stack

- TypeScript 5.9 on Node 20 or later, run with `tsx` (`package.json`).
- Express 5 with `express-rate-limit` 8.
- Tests: `node:test` through `tsx --test`.

## Repository Map

| Path | Purpose |
|------|---------|
| `src/` | The server, one responsibility per file. |
| `test/` | Test suites. |
| `.github/workflows/` | Checks and release sync CI. |
| `.env.example` | Environment variables the server reads. |
| `wiki/logs/` | Changelog per release (`wiki/logs/{major}/{minor}/{patch}/CHANGELOG.md`). |
| `README.md` | Human-facing overview. |

## Key Boundaries

- This repository is an example consumer of the LXRaziel developer API. It integrates with LXRaziel only through the HTTP endpoints under `{SERVER_URL}/api`.

## Documentation

- [Application Structure](.agents/app/app-structure.md): files, request flow and invariants.
- [LXRaziel Integration](.agents/app/lxraziel-integration.md): endpoints called and fields used.
- [Release Sync Pipeline](.agents/ci/release-sync.md): workflows, secrets and the sync call.

## Skills

- [Run the Server](.agents/skills/app/run-the-server.md): start it locally.
- [Update Source Code](.agents/skills/app/update-source-code.md): `npm run update`.
- [Run Tests](.agents/skills/app/run-tests.md): type check and tests.
- [Set Up Release Sync](.agents/skills/ci/set-up-release-sync.md): secrets, variables and a first run.
- [Maintain Agent Docs](.agents/skills/agent-docs/maintain-agent-docs.md): how to keep `AGENTS.md` and `.agents/` current after any change.

## State and History

- [Project Status](.agents/state/project-status.md): current state of the repository
- [Open Work](.agents/state/open-work.md): in-progress and planned work
- [Known Issues](.agents/state/known-issues.md): known bugs and limitations
- [History Index](.agents/history/history-index.md): chronological record of changes
- [Decisions Index](.agents/decisions/decisions-index.md): significant technical decisions

## Working Rules

- Before starting a task, read Project Status and Open Work.
- After changing the repository, update the affected `.agents/` files and add a history entry, as described in [Maintain Agent Docs](.agents/skills/agent-docs/maintain-agent-docs.md).
