---
pr: 'https://github.com/jfusco/the-office/pull/2489'
issue: 'https://github.com/jfusco/the-office/issues/2488'
issues: ['https://github.com/jfusco/the-office/issues/2488']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2489: fix(delivery): stop repeated stale major merges

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): stop repeated stale major merges

## Files

- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/automation-merge.ts`
- `server/delivery/readiness/major-upgrades/candidate-proof.ts`
- `server/delivery/readiness/major-upgrades/candidate.ts`
- `server/delivery/readiness/major-upgrades/recheck.ts`
- `server/delivery/stopped-card/schedule.ts`
- `src/contracts/work.ts`
- `tests/unit/delivery/readiness/major-upgrades/candidate-proof.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/recheck.test.ts`
- `wiki/guides/office-process.md`
