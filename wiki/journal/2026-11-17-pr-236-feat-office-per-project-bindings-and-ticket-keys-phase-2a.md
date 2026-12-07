---
pr: 'https://github.com/jfusco/the-office/pull/236'
topics: []
plans: []
draft: github-reconciliation
---

# PR #236: feat(office): per-project bindings and ticket keys (phase 2a)

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(office): bind Jira/Azure projects and their ticket keys by project
- fix(workers): match session ownership only for the project's own ticket keys
- fix(office): fail closed on a foreign ticket key and tolerate a missing provider key

## Files

- `server/cec/implementation-continuation/original.ts`
- `server/cec/issue-publication.ts`
- `server/cec/preflight-pr-read.ts`
- `server/cec/transition-readback.ts`
- `server/features/handoff/evidence-artifacts.ts`
- `server/features/handoff/jira-evidence.ts`
- `server/office/project-bindings-config.ts`
- `server/office/project-bindings.ts`
- `server/office/projects.ts`
- `server/office/ticket-key.ts`
- `server/scheduling/assignment-poll.ts`
- `server/workers/session-bridge.ts`
- `tests/unit/features/handoff/jira-evidence.test.ts`
- `tests/unit/office/project-bindings.test.ts`
- `tests/unit/office/ticket-key.test.ts`
- `tests/unit/workers/session-bridge.test.ts`
- `tests/unit/workers/session-context-lines.test.ts`
- `tests/unit/workers/session-source-precedence.test.ts`
