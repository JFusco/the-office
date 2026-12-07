---
pr: 'https://github.com/jfusco/the-office/pull/252'
topics: []
plans: []
draft: github-reconciliation
---

# PR #252: feat(office): per-project policy.holds scoped to the owning project

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(office): add per-project policy.holds scoped to the owning project
- Merge remote-tracking branch 'origin/main' into work/project-holds
- test(office): a configured policy.holds reaches the delivery gates
- Merge remote-tracking branch 'origin/main' into work/project-holds

## Files

- `README.md`
- `server/cec/implementation-continuation/original.ts`
- `server/cec/parking/refused-commented-park.ts`
- `server/cec/parking/rejected-transition.ts`
- `server/cec/parking/resume-parked.ts`
- `server/cec/pilot-delivery.ts`
- `server/cec/qa/continue-access-only-plan.ts`
- `server/cec/qa/continue-unsealed-qa.ts`
- `server/cec/qa/inspect-closed-plan.ts`
- `server/cec/qa/ownership-read-gate.ts`
- `server/cec/transition-readback.ts`
- `server/cec/workflow.ts`
- `server/conversations/outbox.ts`
- `server/delivery/attempts/restart-writer.ts`
- `server/delivery/harness/delivery-authority.ts`
- `server/delivery/harness/guards.ts`
- `server/delivery/intake/admission.ts`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/intake/dependency-bots/relink-pin-courier.ts`
- `server/delivery/parking/release-unpark.ts`
