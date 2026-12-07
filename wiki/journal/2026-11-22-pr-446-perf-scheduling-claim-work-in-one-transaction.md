---
pr: 'https://github.com/jfusco/the-office/pull/446'
issue: 'https://github.com/jfusco/the-office/issues/445'
issues: ['https://github.com/jfusco/the-office/issues/445']
topics: []
plans: []
draft: github-reconciliation
---

# PR #446: perf(scheduling): claim work in one transaction

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- perf(scheduling): claim work in one transaction
- test(scheduling): cover rollback of a failed claim

## Files

- `server/scheduling/scheduler.ts`
- `tests/unit/scheduling/scheduler.test.ts`
