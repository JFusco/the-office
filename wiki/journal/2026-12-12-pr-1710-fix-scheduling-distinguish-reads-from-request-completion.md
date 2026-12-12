---
pr: 'https://github.com/jfusco/the-office/pull/1710'
issue: 'https://github.com/jfusco/the-office/issues/1692'
issues: ['https://github.com/jfusco/the-office/issues/1692']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1710: fix(scheduling): distinguish reads from request completion

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(scheduling): distinguish reads from request completion

## Files

- `docs/office-process.md`
- `server/github/github.ts`
- `server/incidents/repair/recovery-breakdown.ts`
- `server/incidents/routes.ts`
- `server/jira-azure/azure.ts`
- `server/office/http/api-routes.ts`
- `server/scheduling/assignment-poll.ts`
- `server/scheduling/coordination.ts`
- `server/scheduling/engine.ts`
- `server/scheduling/office-diagnostics.ts`
- `server/scheduling/provider-observation.ts`
- `server/scheduling/read-observation.ts`
- `server/scheduling/requests.ts`
- `src/contracts/work.ts`
- `tests/unit/incidents/repair/assess-resumes.test.ts`
- `tests/unit/incidents/repair/recovery-breakdown.test.ts`
- `tests/unit/incidents/repair/verify-incident.test.ts`
- `tests/unit/incidents/routes.test.ts`
- `tests/unit/scheduling/office-diagnostics.test.ts`
- `tests/unit/scheduling/office-queue.test.ts`
