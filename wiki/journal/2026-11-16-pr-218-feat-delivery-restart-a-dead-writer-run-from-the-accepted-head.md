---
pr: 'https://github.com/jfusco/the-office/pull/218'
topics: []
plans: []
draft: github-reconciliation
---

# PR #218: feat(delivery): restart a dead writer run from the accepted head

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(delivery): restart a dead writer run from the accepted head
- chore(graph): refresh the code map for the writer restart

## Files

- `AGENTS.md`
- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/attempts/attempt-backoff.ts`
- `server/delivery/attempts/restart-instruction.ts`
- `server/delivery/attempts/restart-stopped-writers.ts`
- `server/delivery/attempts/restart-writer.ts`
- `server/delivery/attempts/salvage-worktree.ts`
- `server/delivery/harness/delivery-authority.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/recovery/stopped-base-update.ts`
- `server/scheduling/coordination-pump.ts`
- `server/scheduling/read-retries.ts`
- `src/contracts/writer-restart.ts`
- `src/shared.ts`
