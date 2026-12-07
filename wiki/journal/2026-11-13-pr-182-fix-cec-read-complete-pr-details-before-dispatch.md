---
pr: 'https://github.com/jfusco/the-office/pull/182'
topics: []
plans: []
draft: github-reconciliation
---

# PR #182: fix(cec): read complete PR details before dispatch

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): read complete PR details before dispatch

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/azure.ts`
- `server/cec/preflight-pr-details.ts`
- `server/cec/preflight-pr-read.ts`
- `tests/unit/cec/preflight-pr-details.test.ts`
- `tests/unit/cec/preflight-pr-read.test.ts`
