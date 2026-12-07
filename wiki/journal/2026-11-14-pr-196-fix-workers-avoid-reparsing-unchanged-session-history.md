---
pr: 'https://github.com/jfusco/the-office/pull/196'
topics: []
plans: []
draft: github-reconciliation
---

# PR #196: fix(workers): avoid reparsing unchanged session history

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): reuse verified session context after chat appends

## Files

- `README.md`
- `docs/session-awareness.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/workers/session-context-checkpoint.ts`
- `server/workers/session-context-file.ts`
- `server/workers/session-context-lines.ts`
- `server/workers/session-scope.ts`
- `tests/unit/workers/session-context-continuation.test.ts`
