---
pr: 'https://github.com/jfusco/the-office/pull/251'
topics: []
plans: []
draft: github-reconciliation
---

# PR #251: fix(maintenance): close a finished Brain checkpoint from git, not the worker's notes

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(maintenance): close a finished Brain checkpoint from git, not the worker's notes

## Files

- `docs/office-process.md`
- `server/maintenance/brain/brain-maintenance.ts`
- `server/maintenance/brain/brain-result-stop.ts`
- `server/maintenance/brain/checkpoint-completion.ts`
- `server/maintenance/brain/published-cleanup.ts`
- `server/maintenance/completed-checkpoints.ts`
- `server/scheduling/coordination-tick.ts`
- `tests/unit/maintenance/brain/brain-result-stop.test.ts`
- `tests/unit/maintenance/brain/checkpoint-completion.test.ts`
- `tests/unit/maintenance/brain/published-cleanup.test.ts`
- `tests/unit/maintenance/completed-checkpoints.test.ts`
