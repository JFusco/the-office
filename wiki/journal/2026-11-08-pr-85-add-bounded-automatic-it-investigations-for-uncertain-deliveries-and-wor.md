---
pr: 'https://github.com/jfusco/the-office/pull/85'
topics: []
plans: []
draft: github-reconciliation
---

# PR #85: Add bounded automatic IT investigations for uncertain deliveries and worker failures

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(it): investigate uncertain deliveries through bounded read-only work
- test: bound startup rejection waits for loaded hosts
- chore: refresh investigation code map locations

## Files

- `docs/it-investigations.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/conversations/it-conversations.ts`
- `server/conversations/prompts/conversations.ts`
- `server/it/diagnostic-snapshot.ts`
- `server/it/investigations/candidates.ts`
- `server/it/investigations/evidence.ts`
- `server/it/investigations/follow-ups.ts`
- `server/it/investigations/ledger.ts`
- `server/it/investigations/readiness.ts`
- `server/it/investigations/run.ts`
- `server/it/investigations/scheduled.ts`
- `server/it/it-specialist.ts`
- `server/scheduling/scheduled-work.ts`
- `server/workers/record-failure.ts`
- `server/workers/worker-lanes.ts`
