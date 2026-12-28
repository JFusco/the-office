---
pr: 'https://github.com/jfusco/the-office/pull/2506'
issue: 'https://github.com/jfusco/the-office/issues/2501'
issues: ['https://github.com/jfusco/the-office/issues/2501']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2506: fix(delivery): recheck stopped major validation

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): recheck stopped major validation

## Files

- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/automation-merge.ts`
- `server/delivery/readiness/major-upgrades/assignment.ts`
- `server/delivery/readiness/major-upgrades/recheck.ts`
- `server/delivery/readiness/major-upgrades/validation-recheck.ts`
- `server/delivery/readiness/major-upgrades/validation-return.ts`
- `server/delivery/stopped-card/reconcile.ts`
- `server/delivery/stopped-card/schedule.ts`
- `server/scheduling/operator-commands.ts`
- `src/contracts/stopped-card.ts`
- `tests/unit/delivery/readiness/major-upgrades/recheck.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/stopped-major.ts`
- `tests/unit/delivery/readiness/major-upgrades/validation-recheck.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/validation-return.test.ts`
- `tests/unit/delivery/stopped-card/reconcile.test.ts`
- `wiki/guides/office-process.md`
