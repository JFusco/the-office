---
pr: 'https://github.com/jfusco/the-office/pull/33'
topics: []
plans: []
draft: github-reconciliation
---

# PR #33: Fix service-health evidence timestamps and monitor provider status

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(health): report accurate evidence and monitor provider status

## Files

- `server/it/it-report.ts`
- `server/it/recovery-ledger.ts`
- `server/office/http/api-routes.ts`
- `server/office/listener-health.ts`
- `server/office/provider-status.ts`
- `server/office/service-health.ts`
- `server/office/slack-health.ts`
- `server/scheduling/assignment-poll.ts`
- `src/health/ServiceHealthPanel.tsx`
- `src/health/ServiceHealthRow.tsx`
- `src/health/service-health-view.ts`
- `src/shared.ts`
- `tests/browser/service-health.spec.ts`
- `tests/unit/it/it-specialist.test.ts`
- `tests/unit/office/listener-health.test.ts`
- `tests/unit/office/provider-status.test.ts`
- `tests/unit/office/service-health.test.ts`
- `tests/unit/office/slack-health.test.ts`
- `tests/unit/scheduling/coordination.test.ts`
- `tests/unit/ui/service-health-view.test.ts`
