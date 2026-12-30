---
pr: 'https://github.com/jfusco/the-office/pull/2588'
issue: 'https://github.com/jfusco/the-office/issues/2541'
issues: ['https://github.com/jfusco/the-office/issues/2541']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2588: fix(delivery): respect active checkout ownership

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): recheck checkout and claim ownership
- chore(delivery): integrate saved card recovery
- fix(delivery): respect active checkout ownership
- chore(delivery): integrate link and settlement receipt checks
- fix(delivery): yield after slow checkout refusals
- chore(delivery): bind comment checks to original claims
- fix(delivery): wait for unconfirmed stop comments
- test(delivery): model checkout timing and ownership
- fix(delivery): preserve unused pickup after conflict

## Files

- `scripts/model-launches/inventory.tsv`
- `server/delivery/candidate/checkout-ownership.ts`
- `server/delivery/candidate/competing-checkout.ts`
- `server/delivery/intake/backlog-promotion.ts`
- `server/delivery/intake/pickup-owners.ts`
- `server/delivery/intake/verified-pickup.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/recovery/owner-completion/settled-writes.ts`
- `server/delivery/stopped-card/board-write.ts`
- `server/delivery/stopped-card/checkout.ts`
- `server/delivery/stopped-card/comment.ts`
- `server/delivery/stopped-card/move.ts`
- `server/delivery/stopped-card/reconcile.ts`
- `server/delivery/stopped-card/schedule.ts`
- `server/scheduling/checkout-claim.ts`
- `server/scheduling/coordination-tick.ts`
- `server/scheduling/offices.ts`
- `server/scheduling/requests.ts`
- `server/scheduling/scheduled-work.ts`
- `server/scheduling/scheduler.ts`
