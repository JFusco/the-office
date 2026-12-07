---
pr: 'https://github.com/jfusco/the-office/pull/430'
issue: 'https://github.com/jfusco/the-office/issues/428'
issues: ['https://github.com/jfusco/the-office/issues/428']
topics: []
plans: []
draft: github-reconciliation
---

# PR #430: feat(store): save only the parts of state that changed

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(store): save only the parts of state that changed
- docs(store): say what a save writes now
- fix(store): apply the read-only review's findings
- fix(store): apply the implementation review's repairs

## Files

- `README.md`
- `server/store/state-parts.ts`
- `server/store/store-schema.ts`
- `server/store/store.ts`
- `tests/unit/store/state-parts.test.ts`
- `tests/unit/store/store-parts-transaction.test.ts`
- `tests/unit/store/store-save-timings.test.ts`
