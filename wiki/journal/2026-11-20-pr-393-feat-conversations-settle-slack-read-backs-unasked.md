---
pr: 'https://github.com/jfusco/the-office/pull/393'
issue: 'https://github.com/jfusco/the-office/issues/392'
issues: ['https://github.com/jfusco/the-office/issues/392']
topics: []
plans: []
draft: github-reconciliation
---

# PR #393: feat(conversations): settle Slack read-backs unasked

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(conversations): settle Slack read-backs unasked
- fix(conversations): schedule the Slack re-read

## Files

- `docs/office-process.md`
- `server/conversations/outbox.ts`
- `server/conversations/slack/reread-uncertain.ts`
- `server/scheduling/scheduled-work.ts`
- `src/conversations/recommended-reply.ts`
- `src/shared.ts`
- `tests/unit/conversations/slack-delivery-readback.test.ts`
- `tests/unit/conversations/slack/reread-uncertain.test.ts`
- `tests/unit/conversations/slack/supersede-delivery.test.ts`
- `tests/unit/ui/recommended-reply.test.ts`
