---
pr: 'https://github.com/jfusco/the-office/pull/1980'
issue: 'https://github.com/jfusco/the-office/issues/1978'
issues: ['https://github.com/jfusco/the-office/issues/1978']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1980: fix(delivery): resume stale base updates

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): resume stale base updates
- fix(delivery): keep resumed work claimable
- fix(delivery): wait for base recovery ownership

## Files

- `docs/office-process.md`
- `server/delivery/attempts/restart-writer.ts`
- `server/delivery/attempts/salvage-worktree.ts`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/harness/stage-instructions.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/recovery/stale-base-update.ts`
- `server/incidents/repair/route-head.ts`
- `server/office/http/commands.ts`
- `server/scheduling/inventory-startup-wait.ts`
- `server/scheduling/requests.ts`
- `src/shared.ts`
- `tests/unit/delivery/recovery/stale-base-update.test.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
