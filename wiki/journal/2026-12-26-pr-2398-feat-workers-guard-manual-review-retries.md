---
pr: 'https://github.com/jfusco/the-office/pull/2398'
issue: 'https://github.com/jfusco/the-office/issues/2395'
issues: ['https://github.com/jfusco/the-office/issues/2395']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2398: feat(workers): guard manual review retries

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(workers): guard manual review retries

## Files

- `docs/manual-subscription.md`
- `docs/office-process.md`
- `docs/subscription-review.md`
- `scripts/model-launches/inventory.tsv`
- `scripts/model-launches/manual.ts`
- `scripts/model-launches/report-recovery.ts`
- `server/workers/subscription/admit.ts`
- `server/workers/subscription/approval.ts`
- `server/workers/subscription/codex-result.ts`
- `server/workers/subscription/result.ts`
- `server/workers/subscription/review/read-recovery.ts`
- `server/workers/subscription/review/recovery-ledger.ts`
- `server/workers/subscription/review/recovery-revision.ts`
- `server/workers/subscription/review/rejection.ts`
- `server/workers/subscription/review/selection.ts`
- `server/workers/subscription/review/verified-choice.ts`
- `server/workers/subscription/slot.ts`
- `tests/unit/tooling/model-launches/inventory.test.ts`
- `tests/unit/workers/subscription/fixture.ts`
- `tests/unit/workers/subscription/review/recovery-ledger.test.ts`
