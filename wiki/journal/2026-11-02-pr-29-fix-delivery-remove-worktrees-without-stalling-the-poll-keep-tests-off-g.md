---
pr: 'https://github.com/jfusco/the-office/pull/29'
topics: []
plans: []
draft: github-reconciliation
---

# PR #29: fix(delivery): remove worktrees without stalling the poll; keep tests off git remotes

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): remove worktrees without stalling the poll; keep tests off git remotes

## Files

- `server/delivery/candidate/move-aside.ts`
- `server/delivery/candidate/remove-candidate.ts`
- `server/workers/live-reach.ts`
- `server/workers/process.ts`
- `tests/unit/delivery/candidate/remove-candidate.test.ts`
- `tests/unit/delivery/support/fake-github.ts`
- `tests/unit/workers/live-provider-guard.test.ts`
