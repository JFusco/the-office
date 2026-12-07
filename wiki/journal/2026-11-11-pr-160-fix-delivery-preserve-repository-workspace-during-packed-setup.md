---
pr: 'https://github.com/jfusco/the-office/pull/160'
topics: []
plans: []
draft: github-reconciliation
---

# PR #160: fix(delivery): preserve repository workspace during packed setup

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): preserve packed setup workspace
- merge: preserve knowledge cleanup in setup fix

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/recovery/packed165-admission.ts`
- `server/delivery/recovery/packed165-candidate.ts`
- `server/delivery/recovery/packed165-install.ts`
- `server/delivery/recovery/packed165-setup-continuation.ts`
- `server/delivery/recovery/packed165-setup-readback.ts`
- `server/scheduling/requests.ts`
- `server/scheduling/scheduled-work.ts`
- `src/contracts/work.ts`
- `tests/unit/delivery/recovery/packed165-install.test.ts`
- `tests/unit/delivery/recovery/packed165-setup-continuation.test.ts`
- `tests/unit/delivery/recovery/packed165-setup-readback.test.ts`
- `tests/unit/delivery/support/packed165.ts`
