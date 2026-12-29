---
pr: 'https://github.com/jfusco/the-office/pull/2526'
issue: 'https://github.com/jfusco/the-office/issues/2515'
issues: ['https://github.com/jfusco/the-office/issues/2515']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2526: fix(delivery): guard a final publisher base update

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): guard a final publisher base update
- fix(delivery): verify the original parked PR card
- fix(delivery): verify empty worktree refs

## Files

- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/harness/stage-instructions.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/approach.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/publication/publish-pr.ts`
- `server/delivery/recovery/publisher/checkout.ts`
- `server/delivery/recovery/publisher/park-revision.ts`
- `server/delivery/recovery/publisher/request.ts`
- `server/delivery/recovery/publisher/verify.ts`
- `server/delivery/recovery/stage-reconciliation.ts`
- `server/delivery/recovery/stale-base-update.ts`
- `server/delivery/repairs/refresh-conflicted.ts`
- `server/office/http/commands.ts`
- `server/scheduling/requests.ts`
- `src/contracts/work.ts`
- `src/shared.ts`
- `tests/unit/delivery/recovery/publisher/checkout.test.ts`
- `tests/unit/delivery/recovery/publisher/request.test.ts`
- `wiki/guides/office-process.md`
