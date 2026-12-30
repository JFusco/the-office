---
pr: 'https://github.com/jfusco/the-office/pull/2584'
issue: 'https://github.com/jfusco/the-office/issues/2533'
issues: ['https://github.com/jfusco/the-office/issues/2533']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2584: fix(delivery): repair missing links before escalation

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): repair missing links before escalation
- chore(delivery): integrate reviewed prerequisite
- fix(delivery): clear stale stops after link recovery
- fix(delivery): verify saved moves across link waits
- fix(delivery): retry mixed replacement commit observations
- chore(delivery): integrate owner completion with link recovery
- fix(delivery): repair missing links before escalation

## Files

- `server/conversations/outbox.ts`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/intake/dependency-bots/pin-courier.ts`
- `server/delivery/intake/dependency-bots/relink-pin-courier.ts`
- `server/delivery/intake/dependency-bots/repair-redo-link.ts`
- `server/delivery/intake/dependency-bots/resume-linked-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/automation-merge.ts`
- `server/delivery/recovery/owner-completion/settled-writes.ts`
- `server/delivery/repairs/bot-redo/link-wait.ts`
- `server/delivery/repairs/bot-redo/reconcile.ts`
- `server/delivery/repairs/bot-redo/recovery-reader.ts`
- `server/delivery/stopped-card/board-write.ts`
- `server/delivery/stopped-card/comment.ts`
- `server/delivery/stopped-card/eligible.ts`
- `server/delivery/stopped-card/read-attempted-stop.ts`
- `server/delivery/stopped-card/reconcile.ts`
- `server/delivery/stopped-card/schedule.ts`
- `src/shared.ts`
- `tests/unit/delivery/intake/dependency-bots/repair-redo-link.test.ts`
