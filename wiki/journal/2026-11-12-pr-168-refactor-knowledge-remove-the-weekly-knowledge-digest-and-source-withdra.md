---
pr: 'https://github.com/jfusco/the-office/pull/168'
topics: []
plans: []
draft: github-reconciliation
---

# PR #168: refactor(knowledge): remove the weekly knowledge digest and source withdrawal reviews

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(knowledge): remove the weekly knowledge digest
- refactor(knowledge): remove source withdrawal reviews
- test(knowledge): drop the weekly digest from the browser specs
- test(knowledge): remove a duplicate accessibility check and an unused import

## Files

- `server/conversations/notifications.ts`
- `server/conversations/slack.ts`
- `server/knowledge/activity.ts`
- `server/knowledge/blocker-followups.ts`
- `server/knowledge/digests/dispatch-scope.ts`
- `server/knowledge/digests/outbound-body.ts`
- `server/knowledge/digests/outbound.ts`
- `server/knowledge/digests/private-body.ts`
- `server/knowledge/digests/send-notice.ts`
- `server/knowledge/digests/settings.ts`
- `server/knowledge/knowledge-snapshot.ts`
- `server/knowledge/lookup/exposure-bindings.ts`
- `server/knowledge/office-state-view.ts`
- `server/knowledge/routes.ts`
- `server/knowledge/sources/withdrawal-reviews.ts`
- `server/knowledge/weekly-digest.ts`
- `server/office/http/commands.ts`
- `server/scheduling/offices.ts`
- `server/store/interrupted-work-recovery.ts`
- `server/workers/agents.ts`
