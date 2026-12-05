---
name: 2026-12-04 Add Release Sync CI
description: "Added GitHub Actions workflows: checks on every push and pull request, and a release sync to LXRaziel with an org token."
tags:
  - agents/history
  - area/ci
date: 2026-12-04
related:
  - "[[project-status]]"
---

# 2026-12-04 Add Release Sync CI

## Summary

`checks.yml` type checks and tests. `release-sync.yml` calls `POST {SERVER_URL}/api/sync` with the `ORG_TOKEN` secret when a release is published, sending CI headers for the org token usage log.

## Changes

- `.github/workflows/checks.yml`: new.
- `.github/workflows/release-sync.yml`: new.

## Verification

- The sync step's script was run locally against a LXRaziel server with an org token: the call was authorized, retried the 429 cooldown and logged the CI headers in the org token usage log.
- Both workflow files parse as YAML.

## Agent Docs Updated

- [[release-sync]], [[set-up-release-sync]]: new.
- [[project-status]], [[open-work]]: updated.
