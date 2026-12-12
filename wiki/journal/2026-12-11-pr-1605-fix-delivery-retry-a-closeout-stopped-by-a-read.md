---
pr: 'https://github.com/jfusco/the-office/pull/1605'
issue: 'https://github.com/jfusco/the-office/issues/1604'
issues: ['https://github.com/jfusco/the-office/issues/1604']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1605: fix(delivery): retry a closeout stopped by a read

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): retry a closeout stopped by a read
- fix(delivery): check closeout SHAs before policy

## Files

- `docs/office-process.md`
- `server/delivery/attempts/delivery-retry.ts`
- `server/delivery/attempts/plan-delivery-retry.ts`
- `server/delivery/attempts/retry-binding.ts`
- `server/delivery/attempts/retry-entry.ts`
- `tests/unit/delivery/attempts/closeout-retry.test.ts`
