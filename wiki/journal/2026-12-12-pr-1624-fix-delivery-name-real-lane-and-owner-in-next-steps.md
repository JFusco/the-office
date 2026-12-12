---
pr: 'https://github.com/jfusco/the-office/pull/1624'
issue: 'https://github.com/jfusco/the-office/issues/1506'
issues: ['https://github.com/jfusco/the-office/issues/1506']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1624: fix(delivery): name real lane and owner in next steps

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): name real lane and owner in next steps
- fix(delivery): card-move owner outranks scheduler
- Merge branch 'main' into codex/1506-next-step-truth

## Files

- `server/delivery/parking/technical-review-park-words.ts`
- `server/delivery/parking/technical-review-park.ts`
- `src/conversations/outbox-action.ts`
- `src/shared.ts`
- `src/work/TeamUpdates.tsx`
- `src/work/card-move-owner.ts`
- `src/work/park-pickup.ts`
- `src/work/pm-queue.ts`
- `src/work/recorded-action.ts`
- `src/work/timeline/ticket-progress.ts`
- `tests/unit/delivery/parking/technical-review-park.test.ts`
- `tests/unit/delivery/pipeline/technical-review/run-review.test.ts`
- `tests/unit/ui/conversations/outbox-next-action.test.ts`
- `tests/unit/ui/pm-queue.test.ts`
