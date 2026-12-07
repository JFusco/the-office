---
pr: 'https://github.com/jfusco/the-office/pull/131'
topics: []
plans: []
draft: github-reconciliation
---

# PR #131: fix(delivery): reconcile draft publication reads and linking

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): reconcile draft publication reads and linking
- Merge current Office code map into reviewed delivery recovery

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/publication/draft-stage.ts`
- `server/delivery/publication/link-draft-issue.ts`
- `server/delivery/publication/publish-pr.ts`
- `server/delivery/publication/read-command.ts`
- `server/delivery/readiness/github-readiness.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
- `tests/unit/delivery/publication/draft-harness-read.test.ts`
- `tests/unit/delivery/publication/link-draft-issue.test.ts`
- `tests/unit/delivery/publication/publish-pr.test.ts`
- `tests/unit/delivery/publication/read-command.test.ts`
- `tests/unit/delivery/recovery/preparation/preparation-readback.test.ts`
- `tests/unit/delivery/recovery/preparation/published-draft-conflict.test.ts`
