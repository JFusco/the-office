---
pr: 'https://github.com/jfusco/the-office/pull/2569'
issue: 'https://github.com/jfusco/the-office/issues/2531'
issues: ['https://github.com/jfusco/the-office/issues/2531']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2569: feat(delivery): verify owner-merged upgrades

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(delivery): verify owner-merged upgrades
- chore(delivery): integrate reviewed prerequisite
- fix(delivery): bind landing evidence to the exact reservation
- chore(delivery): integrate the reservation observer

## Files

- `server/delivery/closeout/closeout.ts`
- `server/delivery/closeout/target-push.ts`
- `server/delivery/intake/dependency-bots/landing-explanation.ts`
- `server/delivery/intake/dependency-bots/landing-integration.ts`
- `server/delivery/intake/dependency-bots/observe-reservations.ts`
- `server/delivery/intake/dependency-bots/owner-landing.ts`
- `server/delivery/recovery/owner-completion/closing-merge.ts`
- `src/contracts/major-reservation.ts`
- `tests/unit/delivery/closeout/closeout.test.ts`
- `tests/unit/delivery/intake/dependency-bots/owner-landing.test.ts`
- `wiki/guides/office-process.md`
