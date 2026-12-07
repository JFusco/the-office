---
pr: 'https://github.com/jfusco/the-office/pull/176'
topics: []
plans: []
draft: github-reconciliation
---

# PR #176: fix(operations): retire explicitly accepted incomplete history

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(operations): retire explicitly accepted incomplete history

## Files

- `docs/history-retirement.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/conversations/outbox.ts`
- `server/it/investigations/follow-ups.ts`
- `server/it/investigations/ledger.ts`
- `server/it/investigations/run.ts`
- `server/it/investigations/scheduled.ts`
- `server/maintenance/brain/brain-maintenance.ts`
- `server/maintenance/checkpoint-retry.ts`
- `server/maintenance/follow-up-alerts.ts`
- `server/maintenance/maintenance.ts`
- `server/maintenance/unverified-prior-runs.ts`
- `server/office/http/commands.ts`
- `server/operations/retire-history.ts`
- `server/scheduling/coordination-tick.ts`
