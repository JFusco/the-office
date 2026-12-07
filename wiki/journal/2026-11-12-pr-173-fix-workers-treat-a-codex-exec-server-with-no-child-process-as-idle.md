---
pr: 'https://github.com/jfusco/the-office/pull/173'
topics: []
plans: []
draft: github-reconciliation
---

# PR #173: fix(workers): treat a Codex exec-server with no child process as idle

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): treat a Codex exec-server with no child process as idle
- fix(workers): recognise exec-server only as the subcommand followed by a flag

## Files

- `server/workers/codex-process-inventory.ts`
- `server/workers/idle-exec-servers.ts`
- `server/workers/process-table.ts`
- `server/workers/session-bridge.ts`
- `tests/unit/workers/idle-exec-servers.test.ts`
- `tests/unit/workers/process-table.test.ts`
