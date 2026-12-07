---
pr: 'https://github.com/jfusco/the-office/pull/164'
topics: []
plans: []
draft: github-reconciliation
---

# PR #164: fix(delivery): reconcile original draft reads after approved repair

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): reconcile original draft reads after approved repair
- chore: integrate current Office knowledge changes
- chore(graph): refresh map after current knowledge integration

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/publication/draft-read-head.ts`
- `server/delivery/publication/link-draft-issue.ts`
- `server/delivery/recovery/packed165-draft-link.ts`
- `src/contracts/packed-publication-repair.ts`
- `tests/unit/delivery/publication/draft-read-head.test.ts`
- `tests/unit/delivery/recovery/packed165-draft-link.test.ts`
