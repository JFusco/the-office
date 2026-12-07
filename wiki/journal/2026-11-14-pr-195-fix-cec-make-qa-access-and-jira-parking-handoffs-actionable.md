---
pr: 'https://github.com/jfusco/the-office/pull/195'
topics: []
plans: []
draft: github-reconciliation
---

# PR #195: fix(cec): make QA access and Jira parking handoffs actionable

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): prepare browser access and reconcile rejected parking
- test(qa): use a complete delivery fixture for browser handoff

## Files

- `README.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/parking/jira-collection.ts`
- `server/cec/parking/jira-issue.ts`
- `server/cec/parking/jira-transport.ts`
- `server/cec/parking/park-ticket.ts`
- `server/cec/parking/rejected-transition.ts`
- `server/cec/pilot-delivery.ts`
- `server/cec/prompts/cec.ts`
- `server/delivery/pipeline/stage-prompts.ts`
- `server/workers/browser-qa-guidance.ts`
- `tests/unit/cec/parking/fake-jira.ts`
- `tests/unit/cec/parking/jira-collection.test.ts`
- `tests/unit/cec/parking/park-resume-stages.test.ts`
- `tests/unit/cec/parking/park-ticket.test.ts`
