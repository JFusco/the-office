---
pr: 'https://github.com/jfusco/the-office/pull/13'
topics: []
plans: []
draft: github-reconciliation
---

# PR #13: refactor: split the service entry, IT check, conversations and UI by domain

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor: split the service entry, IT check, conversations and UI by domain
- Merge remote-tracking branch 'origin/main' into refactor/split-remaining

## Files

- `AGENTS.md`
- `server/cec/prompts/cec-reads.ts`
- `server/conversations/conversations.ts`
- `server/conversations/cto-conversations.ts`
- `server/conversations/it-conversations.ts`
- `server/conversations/outbox.ts`
- `server/conversations/prompts/conversations.ts`
- `server/conversations/prompts/slack.ts`
- `server/conversations/team-conversation-pump.ts`
- `server/delivery/pipeline/delivery-task.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/readiness/github-readiness.ts`
- `server/delivery/recovery/closeout/github-closeout.ts`
- `server/github/github-context.ts`
- `server/index.ts`
- `server/it/context.ts`
- `server/it/conversation-readbacks.ts`
- `server/it/delivery-recoveries.ts`
- `server/it/it-report.ts`
- `server/it/it-specialist.ts`
