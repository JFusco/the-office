---
pr: 'https://github.com/jfusco/the-office/pull/32'
topics: []
plans: []
draft: github-reconciliation
---

# PR #32: fix(office): reconcile completed handoffs and maintenance alerts

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(office): reconcile completed handoffs and maintenance alerts

## Files

- `server/conversations/outbox.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/recovery/retire-external-delivery.ts`
- `server/maintenance/follow-up-alerts.ts`
- `src/work/work-summary.ts`
- `tests/unit/delivery/recovery/retire-external-delivery.test.ts`
- `tests/unit/maintenance/follow-up-alerts.test.ts`
- `tests/unit/ui/pm-queue.test.ts`
