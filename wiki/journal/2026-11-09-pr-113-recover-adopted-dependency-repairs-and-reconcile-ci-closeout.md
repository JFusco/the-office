---
pr: 'https://github.com/jfusco/the-office/pull/113'
topics: []
plans: []
draft: github-reconciliation
---

# PR #113: Recover adopted dependency repairs and reconcile CI closeout

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): reconcile dependency recovery readbacks
- fix(delivery): resume interrupted adopted checkouts
- fix(delivery): retain superseded checkout removal receipt
- Merge current Slack seed status without changing recovery implementation

## Files

- `docs/dependency-recovery.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/candidate/remove-adopted-clone.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/readiness/github-readiness.ts`
- `server/delivery/readiness/refresh-merge-review.ts`
- `server/delivery/readiness/track-adopted-review.ts`
- `server/delivery/repairs/adopted-review-candidate.ts`
- `server/delivery/repairs/ci-checkout.ts`
- `server/delivery/repairs/merge-scanner-retry.ts`
- `server/delivery/repairs/queue-repairs.ts`
- `server/delivery/repairs/read-initial-checkout.ts`
- `server/delivery/repairs/reconcile-ci-diagnosis.ts`
- `src/shared.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
