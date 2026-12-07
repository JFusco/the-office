---
pr: 'https://github.com/jfusco/the-office/pull/189'
topics: []
plans: []
draft: github-reconciliation
---

# PR #189: feat(health): explain stopped work by cause instead of a bare "blocked"

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(health): explain stopped work by cause instead of a bare "blocked"
- chore(graph): refresh the code map for blocked causes
- Merge remote-tracking branch 'origin/main' into work/blocked-causes
- chore(graph): rebuild the code map after merging main

## Files

- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/pipeline/dependencies.ts`
- `server/office/blocked-causes.ts`
- `server/office/readiness.ts`
- `server/scheduling/scheduled-work.ts`
- `server/scheduling/stopped-reason.ts`
- `src/contracts/health.ts`
- `src/contracts/work.ts`
- `src/health/ServiceHealthPanel.tsx`
- `src/health/blocked-summary.ts`
- `tests/unit/office/blocked-causes.test.ts`
- `tests/unit/scheduling/scheduled-work.test.ts`
- `tests/unit/scheduling/stopped-reason.test.ts`
- `tests/unit/ui/health/blocked-summary.test.ts`
