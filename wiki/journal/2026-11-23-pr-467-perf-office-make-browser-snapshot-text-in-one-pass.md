---
pr: 'https://github.com/jfusco/the-office/pull/467'
issue: 'https://github.com/jfusco/the-office/issues/464'
issues: ['https://github.com/jfusco/the-office/issues/464']
topics: []
plans: []
draft: github-reconciliation
---

# PR #467: perf(office): make browser snapshot text in one pass

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- perf(office): make browser snapshot text in one pass
- perf(office): hand routes redacted snapshot text only

## Files

- `server/index.ts`
- `server/office/http/api-routes.ts`
- `server/office/http/commands.ts`
- `server/office/http/context.ts`
- `server/office/http/serialised-snapshot.ts`
- `server/office/http/snapshot-text.ts`
- `server/office/http/static-files.ts`
- `server/office/security.ts`
- `server/scheduling/offices.ts`
- `tests/unit/features/questions/question-transport.test.ts`
- `tests/unit/office/http/serialised-snapshot.test.ts`
- `tests/unit/office/http/snapshot-text.test.ts`
- `tests/unit/scheduling/office-snapshot.test.ts`
- `tests/unit/store/store-timings.test.ts`
