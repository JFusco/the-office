---
pr: 'https://github.com/jfusco/the-office/pull/192'
topics: []
plans: []
draft: github-reconciliation
---

# PR #192: fix(office): capture active sessions coherently

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(office): capture active session logs coherently
- chore(office): integrate published stopped-work explanations
- chore(office): preserve published stale-record rules

## Files

- `README.md`
- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `scripts/capture-session-clone.py`
- `server/cec/prompts/cec-reads.ts`
- `server/cec/recover-saved-plan.ts`
- `server/conversations/outbox.ts`
- `server/it/assignment-diagnostics.ts`
- `server/workers/session-context-clone.ts`
- `server/workers/session-context-snapshot.ts`
- `server/workers/worker-runtime.ts`
- `src/conversations/OutboxSavedPlan.tsx`
- `src/conversations/saved-plan-followup.ts`
- `tests/browser/actionable-outbox.spec.ts`
- `tests/unit/cec/recover-saved-plan.test.ts`
- `tests/unit/conversations/saved-plan-followup.test.ts`
