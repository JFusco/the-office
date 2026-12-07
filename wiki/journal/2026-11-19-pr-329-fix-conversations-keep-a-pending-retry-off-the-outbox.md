---
pr: 'https://github.com/jfusco/the-office/pull/329'
issue: 'https://github.com/jfusco/the-office/issues/319'
issues: ['https://github.com/jfusco/the-office/issues/319']
topics: []
plans: []
draft: github-reconciliation
---

# PR #329: fix(conversations): keep a pending retry off the outbox

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(conversations): keep a pending retry off the outbox

## Files

- `server/conversations/outbox.ts`
- `server/scheduling/read-retries.ts`
- `tests/unit/conversations/outbox-retry-pending.test.ts`
