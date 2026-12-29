---
pr: 'https://github.com/jfusco/the-office/pull/2553'
issue: 'https://github.com/jfusco/the-office/issues/2537'
issues: ['https://github.com/jfusco/the-office/issues/2537']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2553: fix(qa): preserve paired test failure evidence

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(qa): preserve paired test failure evidence
- fix(qa): keep test failures and write identities

## Files

- `scripts/model-launches/inventory.tsv`
- `server/conversations/stopped-delivery-title.ts`
- `server/delivery/pipeline/stop-reason.ts`
- `server/delivery/readiness/automation-effects.ts`
- `server/delivery/readiness/major-upgrades/assignment.ts`
- `server/delivery/readiness/major-upgrades/paired-tests.ts`
- `server/delivery/readiness/major-upgrades/qa-command.ts`
- `server/delivery/readiness/major-upgrades/qa-diagnostics.ts`
- `server/delivery/readiness/major-upgrades/qa-process.ts`
- `server/delivery/readiness/major-upgrades/qa-stop.ts`
- `server/scheduling/stop-cause.ts`
- `server/workers/process.ts`
- `server/workers/spawn-command.ts`
- `src/contracts/work.ts`
- `tests/unit/delivery/readiness/major-upgrades/evidence.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/paired-fixture.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/pipeline.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/qa-command.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/qa-diagnostics.test.ts`
- `tests/unit/delivery/readiness/major-upgrades/qa-process.test.ts`
