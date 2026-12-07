---
pr: 'https://github.com/jfusco/the-office/pull/171'
topics: []
plans: []
draft: github-reconciliation
---

# PR #171: fix(office): bound the sessions read so a slow live inventory cannot outlast a worker's deadline

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(office): bound the sessions read so a slow live inventory cannot outlast a worker's deadline
- test(office): let only the bounded wait observe a late refresh failure

## Files

- `server/office/http/api-routes.ts`
- `server/workers/bounded-session-refresh.ts`
- `tests/unit/workers/bounded-session-refresh.test.ts`
