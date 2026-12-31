---
pr: 'https://github.com/jfusco/the-office/pull/2630'
issue: 'https://github.com/jfusco/the-office/issues/2629'
issues: ['https://github.com/jfusco/the-office/issues/2629']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2630: fix(delivery): return incomplete major coverage to QA

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): return incomplete major coverage to QA
- test(delivery): verify automatic QA returns

## Files

- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/major-upgrades/assignment.ts`
- `server/delivery/readiness/major-upgrades/evidence.ts`
- `server/delivery/readiness/major-upgrades/offline-git.ts`
- `server/delivery/readiness/major-upgrades/paired-receipt.ts`
- `server/delivery/readiness/major-upgrades/paired-tests.ts`
- `server/delivery/readiness/major-upgrades/proposal-runtime.ts`
- `server/delivery/readiness/major-upgrades/qa-diagnostics.ts`
- `server/delivery/readiness/major-upgrades/selection-return.ts`
- `server/delivery/readiness/major-upgrades/supplemental-assignment.ts`
- `server/delivery/readiness/major-upgrades/supplemental-evidence.ts`
- `server/delivery/readiness/major-upgrades/supplemental-files.ts`
- `server/delivery/readiness/major-upgrades/validation-recheck.ts`
- `server/delivery/readiness/major-upgrades/validation-return.ts`
- `server/delivery/stopped-card/automation-return.ts`
- `tests/unit/delivery/readiness/major-upgrades/offline-git.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/proposal-runtime.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/selection-return.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/supplemental-evidence.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/validation-return.test.ts`
