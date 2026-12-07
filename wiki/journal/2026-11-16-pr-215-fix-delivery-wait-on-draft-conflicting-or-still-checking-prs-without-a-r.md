---
pr: 'https://github.com/jfusco/the-office/pull/215'
topics: []
plans: []
draft: github-reconciliation
---

# PR #215: fix(delivery): wait on draft, conflicting or still-checking PRs without a readiness review

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): wait on draft, conflicting or still-checking PRs without a readiness review
- chore(graph): refresh the code map for the readiness review wait

## Files

- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/review-wait.ts`
- `server/delivery/repairs/refresh-conflicted.ts`
- `src/contracts/work.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
- `tests/unit/delivery/readiness/review-wait.test.ts`
- `tests/unit/delivery/repairs/refresh-conflicted.test.ts`
