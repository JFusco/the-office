---
pr: 'https://github.com/jfusco/the-office/pull/24'
topics: []
plans: []
draft: github-reconciliation
---

# PR #24: feat(delivery): remove candidate worktrees and branches after closeout or retirement

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(delivery): remove candidate worktrees and branches after closeout or retirement

## Files

- `server/conversations/outbox.ts`
- `server/delivery/candidate/cleanup-status.ts`
- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/candidate/retry-candidate-cleanup.ts`
- `server/delivery/closeout/closeout.ts`
- `server/delivery/parking/retire-backlogged.ts`
- `server/scheduling/assignment-poll.ts`
- `src/shared.ts`
- `tests/unit/delivery/candidate/remove-candidate.test.ts`
- `tests/unit/delivery/closeout/closeout.test.ts`
- `tests/unit/delivery/parking/retire-backlogged.test.ts`
- `tests/unit/delivery/support/fake-github.ts`
