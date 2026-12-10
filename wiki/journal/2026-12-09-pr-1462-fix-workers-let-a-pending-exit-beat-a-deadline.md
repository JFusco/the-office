---
pr: 'https://github.com/jfusco/the-office/pull/1462'
issue: 'https://github.com/jfusco/the-office/issues/1457'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1457',
    'https://github.com/jfusco/the-office/issues/1513',
  ]
topics: []
plans: []
draft: github-reconciliation
---

# PR #1462: fix(workers): let a pending exit beat a deadline

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): let a pending exit beat a deadline

## Files

- `server/workers/exit-aware-deadline.ts`
- `server/workers/spawn-command.ts`
- `tests/unit/workers/exit-aware-deadline.test.ts`
- `tests/unit/workers/spawn-command.test.ts`
