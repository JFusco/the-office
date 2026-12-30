---
pr: 'https://github.com/jfusco/the-office/pull/2589'
issue: 'https://github.com/jfusco/the-office/issues/2535'
issues: ['https://github.com/jfusco/the-office/issues/2535']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2589: feat(work): show progress for the current stop

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(work): show progress for the current stop
- chore(delivery): integrate reviewed prerequisite
- fix(work): match recovery to the active assignment
- chore(work): integrate updated reservation timing
- fix(work): keep board recovery attached to its delivery
- fix(work): match recovered board moves to their requests
- chore(work): integrate major upgrade settlement
- fix(work): verify current approvals and retry evidence
- chore(work): include automatic link recovery
- feat(work): show progress for the current stop
- fix(work): retain claims without stop timestamps
- fix(work): keep delivery updates with their stop

## Files

- `server/cli.ts`
- `server/conversations/conversations.ts`
- `server/conversations/current-outbox.ts`
- `server/conversations/outbox.ts`
- `server/conversations/reservation-outbox.ts`
- `server/conversations/writer-outbox.ts`
- `server/delivery/candidate/create-candidate.ts`
- `server/delivery/recovery/board-preflight.ts`
- `server/github/github-context.ts`
- `server/incidents/sources/outbox-items.ts`
- `server/scheduling/delivery-evidence.ts`
- `server/scheduling/delivery-progress.ts`
- `server/scheduling/delivery-team-queue.ts`
- `server/scheduling/offices.ts`
- `server/scheduling/requests.ts`
- `server/scheduling/verified-preflight-move.ts`
- `server/store/store.ts`
- `src/contracts/ticket-progress.ts`
- `src/contracts/work.ts`
- `src/conversations/Conversation.tsx`
