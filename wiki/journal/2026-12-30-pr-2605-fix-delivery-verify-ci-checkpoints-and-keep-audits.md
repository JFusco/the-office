---
pr: 'https://github.com/jfusco/the-office/pull/2605'
issue: 'https://github.com/jfusco/the-office/issues/2511'
issues: ['https://github.com/jfusco/the-office/issues/2511']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2605: fix(delivery): verify CI checkpoints and keep audits

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): verify CI checkpoints and keep audits

## Files

- `server/delivery/closeout/closeout.ts`
- `server/delivery/closeout/successor-publication/recover.ts`
- `server/delivery/repairs/ci-audit-history.ts`
- `server/delivery/repairs/reconcile-ci-diagnosis.ts`
- `server/store/store-schema.ts`
- `server/workers/ci-checkpoint.ts`
- `server/workers/worker-runtime.ts`
- `src/shared.ts`
- `tests/fixtures/ci-diagnosis.ts`
- `tests/unit/delivery/closeout/successor-publication/recover.test.ts`
- `tests/unit/delivery/repairs/ci-audit-history.test.ts`
- `tests/unit/delivery/repairs/reconcile-ci-diagnosis.test.ts`
- `tests/unit/workers/ci-checkpoint.test.ts`
- `wiki/guides/office-process.md`
