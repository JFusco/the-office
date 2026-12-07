---
pr: 'https://github.com/jfusco/the-office/pull/202'
topics: []
plans: []
draft: github-reconciliation
---

# PR #202: fix(cec): admit one corrected QA plan without replaying incomplete work

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): continue an explicitly retired QA plan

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
- `server/cec/qa/closed-readonly-plan.ts`
- `server/cec/qa/consume-plan-retry.ts`
- `server/cec/qa/inspect-closed-plan.ts`
- `server/cec/qa/plan-retry-route.ts`
- `server/cec/qa/request-plan-retry.ts`
- `server/cec/qa/reviewed-plan-guidance.ts`
- `server/cec/qa/run-directory.ts`
- `server/office/http/api-routes.ts`
- `server/office/http/commands.ts`
- `src/contracts/qa-plan-retry.ts`
- `src/shared.ts`
