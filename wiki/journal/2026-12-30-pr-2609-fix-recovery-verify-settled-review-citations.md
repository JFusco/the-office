---
pr: 'https://github.com/jfusco/the-office/pull/2609'
issue: 'https://github.com/jfusco/the-office/issues/2204'
issues: ['https://github.com/jfusco/the-office/issues/2204']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2609: fix(recovery): verify settled review citations

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(recovery): verify settled review citations

## Files

- `server/delivery/attempts/quota/original-receipts.ts`
- `server/delivery/attempts/quota/original.ts`
- `server/delivery/recovery/review-citation/original.ts`
- `server/delivery/recovery/review-citation/reconcile.ts`
- `server/delivery/recovery/review-citation/settlement.ts`
- `server/delivery/recovery/stage-reconciliation.ts`
- `server/it/investigations/approved-refusal-resolution.ts`
- `server/it/investigations/evidence.ts`
- `server/it/investigations/ledger.ts`
- `server/knowledge/blocker-followups.ts`
- `server/scheduling/inventory-startup-wait.ts`
- `server/scheduling/requests.ts`
- `src/shared.ts`
- `tests/unit/delivery/recovery/review-citation/fixture.ts`
- `tests/unit/delivery/recovery/review-citation/original.test.ts`
- `tests/unit/delivery/recovery/review-citation/reconcile.test.ts`
- `tests/unit/delivery/recovery/review-citation/settlement.test.ts`
- `tests/unit/it/investigations/approved-refusal-resolution.test.ts`
- `tests/unit/it/investigations/approved-refusal.ts`
- `tests/unit/scheduling/inventory-startup-wait.test.ts`
