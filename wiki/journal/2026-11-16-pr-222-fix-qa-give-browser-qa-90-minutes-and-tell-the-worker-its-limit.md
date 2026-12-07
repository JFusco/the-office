---
pr: 'https://github.com/jfusco/the-office/pull/222'
topics: []
plans: []
draft: github-reconciliation
---

# PR #222: fix(qa): give browser QA 90 minutes and tell the worker its limit

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(qa): give browser QA 90 minutes and tell the worker its limit
- chore(graph): refresh the code map for the browser QA time limit

## Files

- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/stage-prompts.ts`
- `server/qa/time-limit.ts`
- `server/workers/agents.ts`
- `tests/unit/qa/prepare-assignment.test.ts`
- `tests/unit/qa/time-limit.test.ts`
