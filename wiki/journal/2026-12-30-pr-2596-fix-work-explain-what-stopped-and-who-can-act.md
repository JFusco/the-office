---
pr: 'https://github.com/jfusco/the-office/pull/2596'
issue: 'https://github.com/jfusco/the-office/issues/2536'
issues: ['https://github.com/jfusco/the-office/issues/2536']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2596: fix(work): explain what stopped and who can act

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- chore(work): integrate reviewed QA diagnostics
- fix(work): explain what stopped and who can act
- chore(work): integrate link recovery messaging
- chore(work): integrate recovery status with stop descriptions
- chore(work): keep the verified closing link behavior
- chore(work): retain scheduler decisions and plain wording
- chore(work): preserve decisions in recovery messages
- fix(work): explain what stopped and who can act
- chore(work): combine verified progress and plain wording
- fix(work): show when required checks stay in place
- fix(work): explain current delivery progress
- fix(work): explain what stopped and who can act

## Files

- `server/conversations/conversations.ts`
- `server/conversations/cto-conversations.ts`
- `server/conversations/current-outbox.ts`
- `server/conversations/discussion-help.ts`
- `server/conversations/it-conversations.ts`
- `server/conversations/metadata-park-action.ts`
- `server/conversations/outbox.ts`
- `server/conversations/pending-delivery-change.ts`
- `server/conversations/stopped-delivery-title.ts`
- `server/conversations/team-conversation-pump.ts`
- `server/incidents/sources/outbox-items.ts`
- `server/scheduling/delivery-progress.ts`
- `src/contracts/ticket-progress.ts`
- `src/contracts/vendor-review-readback.ts`
- `src/conversations/Conversation.tsx`
- `src/conversations/Outbox.tsx`
- `src/conversations/OutboxMaintenanceStatus.tsx`
- `src/conversations/OutboxSavedImplementation.tsx`
- `src/conversations/OutboxSavedPlan.tsx`
- `src/conversations/SlackDeliveryCard.tsx`
