---
pr: 'https://github.com/jfusco/the-office/pull/228'
topics: []
plans: []
draft: github-reconciliation
---

# PR #228: fix(store): restore state in place on rollback and apply a stage result that never reached its ticket

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(store): restore state in place on rollback and apply a stage result that never reached its ticket
- test(features): a rollback restores the held feature in place

## Files

- `docs/office-process.md`
- `server/cec/pilot-delivery.ts`
- `server/cec/ticket-stage-runner.ts`
- `server/cec/unrecorded-result.ts`
- `server/store/restore-state.ts`
- `server/store/store.ts`
- `src/shared.ts`
- `tests/unit/cec/unrecorded-result.test.ts`
- `tests/unit/features/reader-attempts.test.ts`
- `tests/unit/features/review-run.test.ts`
- `tests/unit/store/restore-state.test.ts`
