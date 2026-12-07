---
pr: 'https://github.com/jfusco/the-office/pull/220'
topics: []
plans: []
draft: github-reconciliation
---

# PR #220: fix(workers): use the result a worker saved before the time limit stopped it

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): use the result a worker saved before the time limit stopped it
- chore(graph): refresh the code map for saved worker completions

## Files

- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/pilot-delivery.ts`
- `server/cec/resume-reconciliation.ts`
- `server/cec/saved-completion.ts`
- `server/workers/agents.ts`
- `server/workers/process.ts`
- `server/workers/structured-output.ts`
- `server/workers/worker-runtime.ts`
- `src/shared.ts`
- `tests/unit/cec/resume-reconciliation.test.ts`
- `tests/unit/cec/saved-completion.test.ts`
- `tests/unit/workers/structured-output.test.ts`
