---
pr: 'https://github.com/jfusco/the-office/pull/2556'
issue: 'https://github.com/jfusco/the-office/issues/2534'
issues: ['https://github.com/jfusco/the-office/issues/2534']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2556: fix(outbox): remove ineffective rechecks

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(outbox): remove ineffective rechecks
- fix(outbox): honor saved replies and stale checks

## Files

- `server/cli.ts`
- `server/conversations/conversations.ts`
- `server/conversations/it-conversations.ts`
- `server/conversations/outbox.ts`
- `server/conversations/prompts/conversations.ts`
- `server/conversations/recheck.ts`
- `server/conversations/slack/readback-request.ts`
- `server/conversations/team-conversation-pump.ts`
- `server/scheduling/offices.ts`
- `src/conversations/Conversation.tsx`
- `src/conversations/Outbox.tsx`
- `src/conversations/recheck.ts`
- `src/office/useOffice.ts`
- `src/shared.ts`
- `tests/browser/conversation-recheck.spec.ts`
- `tests/browser/office.spec.ts`
- `tests/browser/writer-recovery.spec.ts`
- `tests/fixtures/jira-prompts.golden.json`
- `tests/unit/conversations/it-handoff.test.ts`
- `tests/unit/conversations/prompts/conversations.test.ts`
