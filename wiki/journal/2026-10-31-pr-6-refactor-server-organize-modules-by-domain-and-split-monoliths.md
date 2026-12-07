---
pr: 'https://github.com/jfusco/the-office/pull/6'
topics: []
plans: []
draft: github-reconciliation
---

# PR #6: refactor(server): organize modules by domain and split monoliths

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(server): organize modules by domain and split monoliths

## Files

- `AGENTS.md`
- `server/cec/azure.ts`
- `server/cec/jira-operations.ts`
- `server/cec/mailbox.ts`
- `server/cec/pilot-delivery.ts`
- `server/cec/prompts/cec-reads.ts`
- `server/cec/prompts/cec.ts`
- `server/cec/ticket-stage-runner.ts`
- `server/cec/workflow.ts`
- `server/cli.ts`
- `server/conversations/conversation-recovery.ts`
- `server/conversations/conversations.ts`
- `server/conversations/notifications.ts`
- `server/conversations/outbox.ts`
- `server/conversations/prompts/conversations.ts`
- `server/conversations/prompts/slack.ts`
- `server/conversations/slack.ts`
- `server/coordination.ts`
- `server/delivery/board/move-lane.ts`
- `server/delivery/board/project-graphql.ts`
