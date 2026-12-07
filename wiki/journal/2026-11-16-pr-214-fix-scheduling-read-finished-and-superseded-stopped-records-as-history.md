---
pr: 'https://github.com/jfusco/the-office/pull/214'
topics: []
plans: []
draft: github-reconciliation
---

# PR #214: fix(scheduling): read finished and superseded stopped records as history

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(scheduling): read finished and superseded stopped records as history
- chore(graph): refresh the code map for the stopped-record history rules

## Files

- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/operations/stale-records.ts`
- `server/scheduling/scheduled-work.ts`
- `tests/unit/operations/stale-records.test.ts`
- `tests/unit/scheduling/scheduled-work.test.ts`
