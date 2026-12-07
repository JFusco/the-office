---
pr: 'https://github.com/jfusco/the-office/pull/226'
topics: []
plans: []
draft: github-reconciliation
---

# PR #226: feat(workers): interrupt Claude workers before terminating them and stop stalled stage workers

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(workers): interrupt Claude workers before terminating them and stop stalled stage workers
- Merge main into work/graceful-stop-stall
- fix(workers): tighten interrupt-first stopping after review
- chore(graph): refresh the code map for interrupt-first stopping and the stall limit

## Files

- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/stage-continuation.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/scheduling/read-retries.ts`
- `server/workers/agents.ts`
- `server/workers/process.ts`
- `server/workers/stall-limit.ts`
- `server/workers/worker-runtime.ts`
- `tests/unit/cec/stage-continuation.test.ts`
- `tests/unit/qa/prepare-assignment.test.ts`
- `tests/unit/workers/process-interrupt-first.test.ts`
