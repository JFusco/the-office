---
pr: 'https://github.com/jfusco/the-office/pull/231'
topics: []
plans: []
draft: github-reconciliation
---

# PR #231: fix(cec): send the Blocked move with its comment through Jira REST

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): send the Blocked move with its comment through Jira REST
- chore(graph): refresh the code map for the REST Blocked move
- docs(cec): store the Jira token from the clipboard, not the truncating prompt
- Merge branch 'main' into work/blocked-rest
- chore(graph): refresh the code map after merging main

## Files

- `README.md`
- `docs/office-process.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/parking/blocked-transition.ts`
- `server/cec/parking/commented-transition.ts`
- `server/cec/parking/jira-account.ts`
- `server/cec/parking/jira-credential.ts`
- `server/cec/parking/jira-rest.ts`
- `server/cec/parking/park-ticket.ts`
- `tests/unit/cec/parking/blocked-transition.test.ts`
- `tests/unit/cec/parking/commented-transition.test.ts`
- `tests/unit/cec/parking/fake-jira.ts`
- `tests/unit/cec/parking/jira-account.test.ts`
- `tests/unit/cec/parking/jira-credential.test.ts`
- `tests/unit/cec/parking/park-ticket.test.ts`
- `tests/unit/cec/parking/resume-parked.test.ts`
