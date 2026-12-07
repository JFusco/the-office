---
pr: 'https://github.com/jfusco/the-office/pull/491'
issue: 'https://github.com/jfusco/the-office/issues/489'
issues: ['https://github.com/jfusco/the-office/issues/489']
topics: []
plans: []
draft: github-reconciliation
---

# PR #491: feat(it): say what only Joe can do, with the steps

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(it): say what only Joe can do, with the steps
- fix(it): keep secrets out of quoted sign-in errors
- feat(conversations): no reply box on owner-only items
- fix(it): quote sign-in errors from their whole output
- fix(it): redact a stdout sign-in error from its source
- Merge remote-tracking branch 'origin/main' into codex/489-only-you

## Files

- `server/conversations/outbox.ts`
- `server/conversations/owner-step-items.ts`
- `server/it/follow-up-picture.ts`
- `server/it/it-report.ts`
- `server/it/recovery-ledger.ts`
- `server/it/sign-in-steps.ts`
- `server/office/service-health.ts`
- `server/office/sign-in-failure.ts`
- `src/contracts/owner-steps.ts`
- `src/conversations/Outbox.tsx`
- `src/conversations/OutboxOwnerSteps.tsx`
- `src/conversations/owner-steps-first.ts`
- `src/shared.ts`
- `src/work/work-summary.ts`
- `tests/unit/conversations/owner-step-items.test.ts`
- `tests/unit/it/follow-up-picture.test.ts`
- `tests/unit/it/it-specialist.test.ts`
- `tests/unit/it/sign-in-steps.test.ts`
- `tests/unit/office/sign-in-failure.test.ts`
- `tests/unit/ui/conversations/outbox-owner-steps.test.ts`
