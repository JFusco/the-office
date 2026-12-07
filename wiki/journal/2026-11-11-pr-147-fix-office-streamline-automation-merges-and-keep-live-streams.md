---
pr: 'https://github.com/jfusco/the-office/pull/147'
topics: []
plans: []
draft: github-reconciliation
---

# PR #147: fix(office): streamline automation merges and keep live streams

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): merge automation PRs when GitHub checks pass
- test(delivery): expect direct automation merges
- fix(office): retain live connection on focus
- merge: preserve current Office knowledge changes
- fix(delivery): follow verified automation rebases

## Files

- `README.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/harness/delivery-authority.ts`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/intake/dependabot/tracking-issue.ts`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/automation-effects.ts`
- `server/delivery/readiness/automation-merge.ts`
- `server/delivery/readiness/github-readiness.ts`
- `server/delivery/recovery/green156-admission.ts`
- `server/delivery/recovery/green156-authorization.ts`
- `server/delivery/recovery/green156-evidence.ts`
- `server/delivery/recovery/stopped-base-claim.ts`
