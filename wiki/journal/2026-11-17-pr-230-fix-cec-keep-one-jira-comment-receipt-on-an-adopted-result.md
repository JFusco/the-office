---
pr: 'https://github.com/jfusco/the-office/pull/230'
topics: []
plans: []
draft: github-reconciliation
---

# PR #230: fix(cec): keep one Jira comment receipt on an adopted result

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): keep one Jira comment receipt on an adopted result
- chore(graph): refresh the code map for the adopted-result receipt fix

## Files

- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/jira-operations.ts`
- `tests/unit/cec/comment-readback.test.ts`
- `tests/unit/cec/unrecorded-result-adoption.test.ts`
