---
pr: 'https://github.com/jfusco/the-office/pull/204'
topics: []
plans: []
draft: github-reconciliation
---

# PR #204: fix(qa): safely hand off unsealed QA setup

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(qa): safely hand off unsealed QA setup
- chore(graph): refresh QA handoff map
- fix(qa): refuse unresolved linked handoff entries
- chore(graph): refresh final QA handoff guards
- chore(graph): use pinned Office map version

## Files

- `README.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/pilot-delivery.ts`
- `server/cec/prompts/cec.ts`
- `server/cec/qa/continue-unsealed-qa.ts`
- `server/cec/qa/handoff-input.ts`
- `server/cec/qa/run-directory.ts`
- `server/office/http/commands.ts`
- `server/scheduling/engine.ts`
- `src/contracts/office-qa-handoff.ts`
- `src/shared.ts`
- `tests/unit/cec/qa/unsealed-handoff.test.ts`
