---
pr: 'https://github.com/jfusco/the-office/pull/219'
topics: []
plans: []
draft: github-reconciliation
---

# PR #219: fix(cec): rerun a QA stage that stopped in setup, and cap repeated setup stops

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): rerun a QA stage that stopped in setup, and cap repeated setup stops
- chore(graph): refresh the code map for the QA setup resume rule

## Files

- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/pilot-delivery.ts`
- `server/cec/qa/setup-stop-cap.ts`
- `server/cec/resume-reconciliation.ts`
- `server/cec/superseded-receipts.ts`
- `server/cec/ticket-stage-runner.ts`
- `src/shared.ts`
- `tests/unit/cec/qa/setup-stop-cap.test.ts`
- `tests/unit/cec/resume-reconciliation.test.ts`
- `tests/unit/cec/superseded-receipts.test.ts`
