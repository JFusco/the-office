---
pr: 'https://github.com/jfusco/the-office/pull/2494'
issue: 'https://github.com/jfusco/the-office/issues/2493'
issues: ['https://github.com/jfusco/the-office/issues/2493']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2494: fix(slack): guard notice retries and report auth failures

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(slack): guard notice retries and report auth failures

## Files

- `server/conversations/notifications.ts`
- `server/conversations/slack/directory-connection.ts`
- `server/conversations/slack/directory-failure.ts`
- `server/office/http/commands.ts`
- `tests/unit/conversations/notifications.test.ts`
- `tests/unit/conversations/slack/directory-connection.test.ts`
- `tests/unit/conversations/slack/directory-failure.test.ts`
- `tests/unit/office/http/notice-retry.test.ts`
- `wiki/guides/office-process.md`
