---
pr: 'https://github.com/jfusco/the-office/pull/413'
issue: 'https://github.com/jfusco/the-office/issues/411'
issues: ['https://github.com/jfusco/the-office/issues/411']
topics: []
plans: []
draft: github-reconciliation
---

# PR #413: fix(delivery): settle reviews of resolved tickets

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): settle reviews of resolved tickets
- fix(delivery): bound and report the confirming read

## Files

- `docs/office-process.md`
- `server/delivery/intake/confirm-gone.ts`
- `server/delivery/intake/settle-stopped-reviews.ts`
- `server/scheduling/assignment-poll.ts`
- `server/scheduling/coordination.ts`
- `tests/unit/delivery/intake/confirm-gone.test.ts`
- `tests/unit/delivery/intake/settle-stopped-reviews.test.ts`
- `tests/unit/scheduling/read-gone-tickets.test.ts`
