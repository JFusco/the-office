---
pr: 'https://github.com/jfusco/the-office/pull/158'
topics: []
plans: []
draft: github-reconciliation
---

# PR #158: fix(delivery): recover approved packed publication

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): recover approved packed publication
- chore(graph): refresh packed publication map

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/harness/delivery-authority.ts`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/harness/guards.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/publication/draft-stage.ts`
- `server/delivery/publication/pre-push-boundary.ts`
- `server/delivery/publication/prepare-stage.ts`
- `server/delivery/publication/publish-pr.ts`
- `server/delivery/publication/record-push.ts`
- `server/delivery/publication/settled-push-boundary.ts`
- `server/delivery/readiness/automation-effects.ts`
- `server/delivery/readiness/automation-merge.ts`
- `server/delivery/readiness/github-readiness.ts`
