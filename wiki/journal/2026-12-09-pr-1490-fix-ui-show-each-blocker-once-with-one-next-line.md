---
pr: 'https://github.com/jfusco/the-office/pull/1490'
issue: 'https://github.com/jfusco/the-office/issues/1479'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1479',
    'https://github.com/jfusco/the-office/issues/1513',
  ]
topics: []
plans: []
draft: github-reconciliation
---

# PR #1490: fix(ui): show each blocker once with one Next line

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(ui): show each blocker once with one Next line

## Files

- `src/contracts/ticket-progress.ts`
- `src/conversations/Outbox.tsx`
- `src/conversations/outbox-action.ts`
- `src/health/ServiceHealthPanel.tsx`
- `src/health/report-history.ts`
- `src/work/PMQueue.tsx`
- `src/work/TeamUpdates.tsx`
- `src/work/TicketDetail.tsx`
- `src/work/WorkSummary.tsx`
- `src/work/pm-queue.ts`
- `src/work/readable-blocker.ts`
- `src/work/recorded-action.ts`
- `src/work/timeline/TicketTimeline.tsx`
- `src/work/timeline/ticket-progress.ts`
- `tests/browser/summaries.spec.ts`
- `tests/browser/writer-recovery.spec.ts`
- `tests/unit/delivery/pipeline/blocked-implement-refusal.test.ts`
- `tests/unit/delivery/pipeline/observe-failed-merge-checks.test.ts`
- `tests/unit/ui/conversations/outbox-checkpoint-work-history.test.ts`
- `tests/unit/ui/conversations/outbox-next-action.test.ts`
