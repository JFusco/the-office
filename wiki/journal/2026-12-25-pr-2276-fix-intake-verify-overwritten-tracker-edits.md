---
pr: 'https://github.com/jfusco/the-office/pull/2276'
issue: 'https://github.com/jfusco/the-office/issues/2275'
issues: ['https://github.com/jfusco/the-office/issues/2275']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2276: fix(intake): verify overwritten tracker edits

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(intake): verify overwritten tracker edits
- fix(intake): check pending edits on linked pulls
- fix(intake): bind tracker proof to observed head

## Files

- `docs/office-process.md`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/intake/dependency-bots/historical-link-edit.ts`
- `server/delivery/intake/dependency-bots/relink-pin-courier.ts`
- `tests/unit/delivery/intake/dependency-bots/historical-link-edit.test.ts`
- `tests/unit/delivery/intake/dependency-bots/pin-courier.test.ts`
