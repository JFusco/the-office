---
pr: 'https://github.com/jfusco/the-office/pull/2502'
issue: 'https://github.com/jfusco/the-office/issues/2495'
issues: ['https://github.com/jfusco/the-office/issues/2495']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2502: fix(delivery): verify retries before CI closeout

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): verify retries before CI closeout

## Files

- `server/delivery/closeout/closeout.ts`
- `server/delivery/repairs/queue-repairs.ts`
- `server/delivery/repairs/reconcile-ci-diagnosis.ts`
- `server/delivery/repairs/retry-publication.ts`
- `server/delivery/repairs/verified-ci-retry.ts`
- `tests/fixtures/merge-retry.ts`
- `tests/unit/delivery/repairs/reconcile-ci-diagnosis.test.ts`
- `tests/unit/delivery/repairs/retry-publication.test.ts`
- `tests/unit/delivery/repairs/verified-ci-retry.test.ts`
- `wiki/guides/office-process.md`
