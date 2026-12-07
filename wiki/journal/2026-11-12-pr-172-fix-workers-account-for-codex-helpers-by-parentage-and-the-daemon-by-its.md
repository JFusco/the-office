---
pr: 'https://github.com/jfusco/the-office/pull/172'
topics: []
plans: []
draft: github-reconciliation
---

# PR #172: fix(workers): account for Codex helpers by parentage and the daemon by its runtime

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): account for Codex helpers by parentage and the daemon by its runtime
- fix(workers): verify the registered daemon by start time and cover its helpers
- refactor(workers): give the process table parser its own module and test

## Files

- `server/workers/codex-daemon-processes.ts`
- `server/workers/codex-process-inventory.ts`
- `server/workers/process-table.ts`
- `server/workers/session-bridge.ts`
- `server/workers/session-coverage.ts`
- `tests/unit/workers/codex-daemon-processes.test.ts`
- `tests/unit/workers/codex-process-inventory.test.ts`
- `tests/unit/workers/process-table.test.ts`
- `tests/unit/workers/session-coverage.test.ts`
