---
pr: 'https://github.com/jfusco/the-office/pull/180'
topics: []
plans: []
draft: github-reconciliation
---

# PR #180: fix(cec): supply native PR evidence to read-only preflight workers

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): read preflight PRs through the native provider boundary

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/azure.ts`
- `server/cec/preflight-pr-read.ts`
- `server/workers/agents.ts`
- `tests/unit/cec/preflight-pr-read.test.ts`
