---
pr: 'https://github.com/jfusco/the-office/pull/358'
issue: 'https://github.com/jfusco/the-office/issues/357'
issues: ['https://github.com/jfusco/the-office/issues/357']
topics: []
plans: []
draft: github-reconciliation
---

# PR #358: fix(maintenance): retry a run that never started

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(maintenance): retry a run that never started

## Files

- `docs/office-process.md`
- `server/maintenance/brain/brain-maintenance.ts`
- `server/maintenance/brain/not-started.ts`
- `server/office/http/api-routes.ts`
- `server/scheduling/coordination-pump.ts`
- `server/workers/bounded-session-refresh.ts`
- `src/shared.ts`
- `tests/unit/maintenance/brain/brain-checkpoint.test.ts`
- `tests/unit/maintenance/brain/not-started.test.ts`
- `tests/unit/workers/bounded-session-refresh.test.ts`
