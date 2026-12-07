---
pr: 'https://github.com/jfusco/the-office/pull/398'
issue: 'https://github.com/jfusco/the-office/issues/397'
issues: ['https://github.com/jfusco/the-office/issues/397']
topics: []
plans: []
draft: github-reconciliation
---

# PR #398: feat(maintenance): keep one missed night off the outbox

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(maintenance): keep one missed night off the outbox
- fix(maintenance): bound the single-miss rule
- fix(maintenance): tolerate a run with no request time

## Files

- `docs/office-process.md`
- `server/maintenance/follow-up-alerts.ts`
- `server/maintenance/single-missed-run.ts`
- `server/maintenance/superseded.ts`
- `tests/unit/maintenance/single-missed-run.test.ts`
