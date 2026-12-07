---
pr: 'https://github.com/jfusco/the-office/pull/463'
issue: 'https://github.com/jfusco/the-office/issues/461'
issues: ['https://github.com/jfusco/the-office/issues/461']
topics: []
plans: []
draft: github-reconciliation
---

# PR #463: fix(store): keep a finished run's checkpoint on restart

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(store): keep a finished run's checkpoint on restart
- fix(store): end a recovered checkpoint when its run did

## Files

- `docs/office-process.md`
- `server/maintenance/checkpoint-outcome.ts`
- `server/scheduling/coordination-tick.ts`
- `server/store/interrupted-work-recovery.ts`
- `tests/unit/maintenance/checkpoint-outcome.test.ts`
- `tests/unit/store/recover-finished-checkpoint.test.ts`
