---
pr: 'https://github.com/jfusco/the-office/pull/422'
issue: 'https://github.com/jfusco/the-office/issues/400'
issues: ['https://github.com/jfusco/the-office/issues/400']
topics: []
plans: []
draft: github-reconciliation
---

# PR #422: fix(workers): read session logs on a worker thread

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): read session logs on a worker thread

## Files

- `docs/session-awareness.md`
- `server/workers/claude-session-context.ts`
- `server/workers/claude-session-scope.ts`
- `server/workers/codex-session-context.ts`
- `server/workers/context-failure-transport.ts`
- `server/workers/session-context-client.ts`
- `server/workers/session-context-file.ts`
- `server/workers/session-context-readers.ts`
- `server/workers/session-context-thread.ts`
- `server/workers/session-inventory-failure.ts`
- `server/workers/session-scope.ts`
- `tests/unit/workers/claude-session-scope.test.ts`
- `tests/unit/workers/context-failure-transport.test.ts`
- `tests/unit/workers/session-context-client.test.ts`
- `tests/unit/workers/session-context-readers.test.ts`
- `tests/unit/workers/session-context-thread.test.ts`
