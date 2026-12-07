---
pr: 'https://github.com/jfusco/the-office/pull/107'
topics: []
plans: []
draft: github-reconciliation
---

# PR #107: fix: recover adopted dependency deliveries through Office

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix: recover adopted dependency deliveries through Office
- fix: close reviewed recovery and cleanup gaps

## Files

- `docs/dependency-recovery.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/candidate/remove-adopted-clone.ts`
- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/harness/effect.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/github-readiness.ts`
- `server/delivery/readiness/refresh-merge-review.ts`
- `server/delivery/repairs/adopted-review-candidate.ts`
- `server/delivery/repairs/ci-checkout.ts`
- `server/delivery/repairs/merge-provenance.ts`
- `server/delivery/repairs/merge-scanner-retry.ts`
- `server/delivery/repairs/queue-repairs.ts`
