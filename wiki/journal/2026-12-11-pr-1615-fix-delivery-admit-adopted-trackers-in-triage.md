---
pr: 'https://github.com/jfusco/the-office/pull/1615'
issue: 'https://github.com/jfusco/the-office/issues/1607'
issues: ['https://github.com/jfusco/the-office/issues/1607']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1615: fix(delivery): admit adopted trackers in triage

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): admit adopted trackers in triage

## Files

- `docs/office-process.md`
- `server/delivery/intake/dependency-bots/adopted-tracker.ts`
- `server/delivery/intake/dependency-bots/dependabot-tracker-progress.ts`
- `server/delivery/intake/dependency-bots/pending-tracker-link.ts`
- `server/delivery/intake/linked-pickup.ts`
- `server/delivery/intake/pickup-owners.ts`
- `server/scheduling/assignment-poll.ts`
- `tests/unit/delivery/intake/adopted-tracker-pickup.test.ts`
- `tests/unit/delivery/intake/dependency-bots/adopted-tracker.test.ts`
- `tests/unit/delivery/intake/dependency-bots/pending-tracker-link.test.ts`
- `tests/unit/delivery/intake/dependency-bots/pin-courier.test.ts`
- `tests/unit/scheduling/assignment-poll-adopted-tracker.test.ts`
