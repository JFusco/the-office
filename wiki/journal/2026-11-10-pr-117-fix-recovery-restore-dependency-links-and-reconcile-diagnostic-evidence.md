---
pr: 'https://github.com/jfusco/the-office/pull/117'
topics: []
plans: []
draft: github-reconciliation
---

# PR #117: fix(recovery): restore dependency links and reconcile diagnostic evidence

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(recovery): restore bot links and bound diagnostic evidence
- Merge origin/main to preserve Slack intake recovery

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/candidate/workspace-environment.ts`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/intake/dependency-bots/relink-pin-courier.ts`
- `server/delivery/intake/dependency-bots/resume-linked-delivery.ts`
- `server/delivery/repairs/gh-log-cache-evidence.ts`
- `server/delivery/repairs/reconcile-ci-diagnosis.ts`
- `server/it/investigations/budget.ts`
- `server/it/investigations/evidence.ts`
- `server/it/investigations/invocation-source.ts`
- `server/it/investigations/ledger.ts`
- `server/it/investigations/office-source.ts`
- `server/it/investigations/requeue-evidence.ts`
- `server/it/investigations/run.ts`
- `server/workers/launch-policy.ts`
