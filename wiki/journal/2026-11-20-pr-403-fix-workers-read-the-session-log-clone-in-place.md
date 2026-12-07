---
pr: 'https://github.com/jfusco/the-office/pull/403'
issue: 'https://github.com/jfusco/the-office/issues/402'
issues: ['https://github.com/jfusco/the-office/issues/402']
topics: []
plans: []
draft: github-reconciliation
---

# PR #403: fix(workers): read the session log clone in place

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): read the session log clone in place
- fix(workers): sweep leftover captures while running

## Files

- `docs/office-process.md`
- `scripts/capture-session-clone.py`
- `server/index.ts`
- `server/workers/session-context-clone.ts`
- `server/workers/session-context-snapshot.ts`
- `server/workers/session-snapshot-cleanup.ts`
- `tests/unit/workers/session-context-clone.test.ts`
- `tests/unit/workers/session-snapshot-cleanup.test.ts`
