---
pr: 'https://github.com/jfusco/the-office/pull/424'
issue: 'https://github.com/jfusco/the-office/issues/423'
issues: ['https://github.com/jfusco/the-office/issues/423']
topics: []
plans: []
draft: github-reconciliation
---

# PR #424: feat(store): count what saves and snapshots cost

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(store): count what saves and snapshots cost
- feat(store): time every statement on the connection
- fix(store): apply the implementation review's repairs

## Files

- `server/index.ts`
- `server/office/http/api-routes.ts`
- `server/office/http/responses.ts`
- `server/office/http/serialised-snapshot.ts`
- `server/store/store-timings.ts`
- `server/store/store.ts`
- `server/store/timed-statements.ts`
- `tests/unit/office/http/serialised-snapshot.test.ts`
- `tests/unit/store/store-save-timings.test.ts`
- `tests/unit/store/store-timings.test.ts`
- `tests/unit/store/timed-statements.test.ts`
