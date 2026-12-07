---
pr: 'https://github.com/jfusco/the-office/pull/235'
topics: []
plans: []
draft: github-reconciliation
---

# PR #235: fix(cec): run a QA stage again after a provider limit cut it off

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): run a QA stage again after a provider limit cut it off
- chore(graph): refresh the code map for the interrupted QA rerun

## Files

- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/pilot-delivery.ts`
- `server/cec/prompts/cec-reads.ts`
- `server/cec/prompts/cec.ts`
- `server/cec/prompts/readback-guidance.ts`
- `server/cec/qa/interrupted-qa-rerun.ts`
- `server/cec/qa/interrupted-run-note.ts`
- `server/it/investigations/interrupted-qa-rerun-resolution.ts`
- `server/it/investigations/ledger.ts`
- `tests/unit/cec/qa/interrupted-qa-rerun.test.ts`
- `tests/unit/it/investigations/interrupted-qa-rerun-resolution.test.ts`
