---
pr: 'https://github.com/jfusco/the-office/pull/1480'
issue: 'https://github.com/jfusco/the-office/issues/1478'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1478',
    'https://github.com/jfusco/the-office/issues/1513',
  ]
topics: []
plans: []
draft: github-reconciliation
---

# PR #1480: fix(delivery): fetch a moved target before draft

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): fetch a moved target before draft
- fix(delivery): import card wait from a leaf module

## Files

- `docs/office-process.md`
- `server/delivery/attempts/draft-retry.ts`
- `server/delivery/attempts/retryable-marker-stop.ts`
- `server/delivery/publication/fetch-missing-tips.ts`
- `server/delivery/publication/release-marker-check.ts`
- `server/delivery/stopped-card/schedule.ts`
- `server/delivery/stopped-card/waiting-for-card.ts`
- `server/scheduling/read-retries.ts`
- `tests/unit/delivery/attempts/draft-retry.test.ts`
- `tests/unit/delivery/attempts/retryable-marker-stop.test.ts`
- `tests/unit/delivery/publication/fetch-missing-tips.test.ts`
- `tests/unit/delivery/publication/release-marker-check.test.ts`
- `tests/unit/delivery/stopped-card/schedule.test.ts`
- `tests/unit/delivery/stopped-card/waiting-for-card.test.ts`
