---
pr: 'https://github.com/jfusco/the-office/pull/484'
issue: 'https://github.com/jfusco/the-office/issues/480'
issues: ['https://github.com/jfusco/the-office/issues/480']
topics: []
plans: []
draft: github-reconciliation
---

# PR #484: fix(incidents): bound a storm of failed runs

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(incidents): bound a storm of failed runs
- Merge remote-tracking branch 'origin/main' into codex/480-failure-cap

## Files

- `docs/overseer.md`
- `server/incidents/candidates.ts`
- `server/incidents/sources/worker-failures.ts`
- `src/contracts/incidents.ts`
- `tests/unit/incidents/candidates.test.ts`
- `tests/unit/incidents/sources/worker-failures.test.ts`
- `tests/unit/incidents/sync-incidents.test.ts`
