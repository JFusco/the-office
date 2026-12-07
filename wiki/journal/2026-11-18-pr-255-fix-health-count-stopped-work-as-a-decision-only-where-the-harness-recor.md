---
pr: 'https://github.com/jfusco/the-office/pull/255'
topics: []
plans: []
draft: github-reconciliation
---

# PR #255: fix(health): count stopped work as a decision only where the harness recorded one

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(health): count stopped work as a decision only where the harness recorded one

## Files

- `docs/office-process.md`
- `server/office/blocked-causes.ts`
- `server/scheduling/scheduled-work.ts`
- `server/scheduling/stop-cause.ts`
- `server/scheduling/stopped-reason.ts`
- `src/contracts/work.ts`
- `src/health/blocked-summary.ts`
- `tests/unit/office/blocked-causes.test.ts`
- `tests/unit/scheduling/scheduled-work.test.ts`
- `tests/unit/scheduling/stop-cause.test.ts`
- `tests/unit/scheduling/stopped-reason.test.ts`
- `tests/unit/ui/health/blocked-summary.test.ts`
