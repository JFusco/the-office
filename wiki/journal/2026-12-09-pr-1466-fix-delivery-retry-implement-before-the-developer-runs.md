---
pr: 'https://github.com/jfusco/the-office/pull/1466'
issue: 'https://github.com/jfusco/the-office/issues/1459'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1459',
    'https://github.com/jfusco/the-office/issues/1513',
  ]
topics: []
plans: []
draft: github-reconciliation
---

# PR #1466: fix(delivery): retry implement before the developer runs

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): retry implement before the developer runs

## Files

- `docs/office-process.md`
- `server/delivery/attempts/delivery-retry.ts`
- `server/delivery/attempts/plan-delivery-retry.ts`
- `server/delivery/attempts/retry-binding.ts`
- `server/delivery/attempts/retry-entry.ts`
- `tests/unit/delivery/attempts/implement-retry.test.ts`
- `tests/unit/scheduling/read-retries.test.ts`
