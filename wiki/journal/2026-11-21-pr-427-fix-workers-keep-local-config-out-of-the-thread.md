---
pr: 'https://github.com/jfusco/the-office/pull/427'
issue: 'https://github.com/jfusco/the-office/issues/426'
issues: ['https://github.com/jfusco/the-office/issues/426']
topics: []
plans: []
draft: github-reconciliation
---

# PR #427: fix(workers): keep local config out of the thread

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): keep local config out of the thread
- fix(workers): name an unbound project in the failure

## Files

- `docs/session-awareness.md`
- `server/workers/session-inventory-failure.ts`
- `server/workers/session-scope.ts`
- `tests/unit/cec/two-projects.test.ts`
- `tests/unit/workers/session-context-client.test.ts`
- `tests/unit/workers/session-context-thread.test.ts`
- `tests/unit/workers/session-coverage.test.ts`
- `tests/unit/workers/session-inventory-failure.test.ts`
- `tests/unit/workers/session-scope.test.ts`
