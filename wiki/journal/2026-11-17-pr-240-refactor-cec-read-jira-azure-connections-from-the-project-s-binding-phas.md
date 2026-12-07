---
pr: 'https://github.com/jfusco/the-office/pull/240'
topics: []
plans: []
draft: github-reconciliation
---

# PR #240: refactor(cec): read Jira/Azure connections from the project's binding (phase 2b)

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(cec): read Jira/Azure connections from the project's binding
- Merge remote-tracking branch 'origin/main' into work/project-binding-reads
- fix(time): read the Jira binding before recording Jira time activation

## Files

- `server/cec/azure.ts`
- `server/cec/implementation-continuation/continue.ts`
- `server/cec/implementation-continuation/original.ts`
- `server/cec/issue-publication.ts`
- `server/cec/jira-operations.ts`
- `server/cec/mailbox.ts`
- `server/cec/parking/blocked-transition.ts`
- `server/cec/parking/commented-transition.ts`
- `server/cec/parking/jira-account.ts`
- `server/cec/parking/jira-collection.ts`
- `server/cec/parking/jira-issue.ts`
- `server/cec/parking/jira-rest.ts`
- `server/cec/parking/jira-transport.ts`
- `server/cec/parking/park-ticket.ts`
- `server/cec/parking/refused-commented-park.ts`
- `server/cec/parking/rejected-transition.ts`
- `server/cec/parking/resume-parked.ts`
- `server/cec/pilot-delivery.ts`
- `server/cec/post-dev-update.ts`
- `server/cec/preflight-pr-details.ts`
