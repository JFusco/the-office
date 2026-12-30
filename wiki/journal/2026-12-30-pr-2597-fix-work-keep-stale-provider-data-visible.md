---
pr: 'https://github.com/jfusco/the-office/pull/2597'
issue: 'https://github.com/jfusco/the-office/issues/2544'
issues: ['https://github.com/jfusco/the-office/issues/2544']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2597: fix(work): keep stale provider data visible

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(work): keep stale provider data visible
- chore(work): integrate delivery status wording
- fix(work): retain ownership across provider checks
- fix(work): keep the first mailbox check available
- chore(work): integrate status messages and focus handling
- fix(work): keep provider warnings with their source
- chore(work): keep resolved approvals read-only
- fix(work): preserve verified checks and IT ownership
- chore(work): align provider and delivery messages
- fix(work): bind Azure results to their repository
- fix(work): retain matching provider status
- fix(health): show only matching provider ages

## Files

- `server/conversations/current-outbox.ts`
- `server/conversations/github-progress-action.ts`
- `server/conversations/outbox.ts`
- `server/conversations/provider-progress-action.ts`
- `server/conversations/provider-refresh.ts`
- `server/conversations/recheck.ts`
- `server/github/github.ts`
- `server/it/recovery-attempt.ts`
- `server/jira-azure/azure.ts`
- `server/jira-azure/mailbox.ts`
- `server/office/readiness.ts`
- `server/operations/request-retention.ts`
- `server/scheduling/read-observation.ts`
- `server/scheduling/requests.ts`
- `src/contracts/work.ts`
- `src/conversations/Outbox.tsx`
- `src/conversations/outbox-summary.ts`
- `src/conversations/recheck.ts`
- `src/health/ServiceHealthPanel.tsx`
- `src/office/drawer/InspectorContent.tsx`
