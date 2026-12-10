---
pr: 'https://github.com/jfusco/the-office/pull/1499'
issue: 'https://github.com/jfusco/the-office/issues/1493'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1493',
    'https://github.com/jfusco/the-office/issues/1513',
  ]
topics: []
plans: []
draft: github-reconciliation
---

# PR #1499: fix(delivery): make stop texts true

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): make stop texts true
- fix(delivery): read pickup lane only for parks
- fix(delivery): tighten stop texts after review

## Files

- `server/conversations/outbox.ts`
- `server/conversations/stopped-delivery-title.ts`
- `server/delivery/parking/park.ts`
- `server/scheduling/stopped-reason.ts`
- `src/conversations/outbox-action.ts`
- `src/office/without-identifiers.ts`
- `src/work/readable-blocker.ts`
- `src/work/work-summary.ts`
- `tests/unit/conversations/outbox-retry-pending.test.ts`
- `tests/unit/conversations/stopped-delivery-title.test.ts`
- `tests/unit/delivery/parking/parking.test.ts`
- `tests/unit/scheduling/stopped-reason.test.ts`
- `tests/unit/ui/conversations/outbox-next-action.test.ts`
- `tests/unit/ui/office/without-identifiers.test.ts`
- `tests/unit/ui/pm-queue.test.ts`
- `tests/unit/ui/work/readable-blocker.test.ts`
