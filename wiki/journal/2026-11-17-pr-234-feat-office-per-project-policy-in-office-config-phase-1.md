---
pr: 'https://github.com/jfusco/the-office/pull/234'
topics: []
plans: []
draft: github-reconciliation
---

# PR #234: feat(office): per-project policy in office-config (phase 1)

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(office): let each project declare its policy in office-config
- Merge remote-tracking branch 'origin/main' into work/project-policy

## Files

- `AGENTS.md`
- `README.md`
- `docs/office-process.md`
- `office-config.example.json`
- `server/delivery/harness/scope.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/readiness/approve-merge.ts`
- `server/delivery/readiness/automation-merge.ts`
- `server/delivery/readiness/github-check-selection.ts`
- `server/delivery/readiness/github-readiness.ts`
- `server/delivery/readiness/merge-ceiling.ts`
- `server/office/http/commands.ts`
- `server/office/local-config.ts`
- `server/office/project-policy-config.ts`
- `server/office/project-policy.ts`
- `server/office/projects.ts`
- `server/scheduling/checkpoint-label.ts`
- `server/scheduling/coordination-tick.ts`
- `server/scheduling/coordination.ts`
- `server/scheduling/operator-commands.ts`
