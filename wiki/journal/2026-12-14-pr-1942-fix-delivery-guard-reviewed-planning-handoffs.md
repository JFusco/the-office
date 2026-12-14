---
pr: 'https://github.com/jfusco/the-office/pull/1942'
issue: 'https://github.com/jfusco/the-office/issues/1936'
issues: ['https://github.com/jfusco/the-office/issues/1936']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1942: fix(delivery): guard reviewed planning handoffs

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): guard reviewed planning handoffs

## Files

- `docs/office-process.md`
- `docs/overlord.md`
- `server/delivery/attempts/delivery-retry.ts`
- `server/delivery/attempts/quota/pending-writer.ts`
- `server/delivery/candidate/retired-checkout.ts`
- `server/delivery/harness/stage-instructions.ts`
- `server/delivery/parking/retire-backlogged.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/approach.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/plan-handoff.ts`
- `server/delivery/pipeline/planning-reroute.ts`
- `server/delivery/pipeline/review-plan.ts`
- `server/delivery/pipeline/stop-reason.ts`
- `server/delivery/recovery/owner-completion/observe.ts`
- `server/delivery/recovery/retire-unstarted-delivery.ts`
- `server/delivery/stopped-card/board-write.ts`
- `server/delivery/stopped-card/comment.ts`
- `server/delivery/stopped-card/eligible.ts`
- `server/delivery/stopped-card/move.ts`
