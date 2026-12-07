---
title: The one-ticket fresh-target recovery route is removed
date: 2026-12-07
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1419'
issues: ['https://github.com/jfusco/the-office/issues/1419']
---

The fresh-target route granted one fresh integration to a stopped base update. Its admission
accepted only hard-coded subjects, but publication, scheduling, the stopped-card code and the
bound writer all branched on its job field for every job. It is the second of the six families
step 7 removes, and the widest: 16 files deleted and 31 edited.

## Why it could go

- No unfinished job in the running Office carried `freshTarget` or `freshTargetHold` (read-only
  check, 2026-12-07). One cancelled job carried `freshTargetHold` only.
- Nothing else under `server/delivery/recovery/` imported from the family, so the families that
  remain keep compiling.
- No export had to move first. Seven exports did not read the job field, but none had a user
  outside the family except inside a fresh-only branch.

## What was removed

- `server/delivery/recovery/fresh-target/` (eleven modules), its tests and its contract.
- The `original-stopped-update` arm of the `integrate-published-target` action. The action stays.
- Every fresh branch in the publication path, the scheduler and pump, the pipeline step, delivery
  authority, the stopped-card code, card-return requeue, writer restart, the conflict refresh
  budget and the bound writer.
- Hooks that had no other user: the original effect id and the prepared callback on a harness
  effect, the final-snapshot check on a repair candidate, the bound writer's target, and the
  conflict callback on the board status read.
- `freshTarget` and `freshTargetHold` on a job. The job-field pin fell from 110 to 108.
- The runbook for the grant in `docs/office-process.md`.

Five shared files are now byte-identical to their version before the family arrived:
`publish-pr.ts`, `draft-stage.ts`, `conflict-refresh-budget.ts`, `bound-writer.ts` and
`bound-writer-proof.ts`.

## Decisions

Two other models read each open point against the code. They agreed on all four.

- **Start-up retirement.** `freshTarget` is continuing state that suppressed ordinary paths, so
  it joins the list that cancels an unfinished job still carrying it. There is no exception for
  an episode in its final phase: no such job exists, and an exception would keep knowledge of
  the deleted family in the code. `freshTargetHold` only records a refused admission on an
  ordinary job, so it is not on the list; a test pins that.
- **The conflict marker stays readable.** The family marked a final board move as conflicting
  when a later read disagreed with its receipt, and the Effects store refuses to verify an effect
  so marked. Whether an unsettled effect still carries the marker cannot be read from outside the
  store. Removing the guard would let a later positive read verify it. The guard and the type
  member stay as historical readers; the callback that wrote the marker is gone.
- **Hooks without a user are removed in the same change**, as the earlier deletion did.
- **Jobs without the field behave the same.** Neither model found a counterexample. Both named
  the lines a careless deletion would change, and each was checked in the result.

The implementation review found the kept guard had lost its tests with the family. One test now
shows that a stored effect marked as conflicting is not verified by a later positive read; it
fails when the guard is removed.

## Left in place

`currentDeliveryOwnership` and the argument it fed lost their only user. Removing them would
edit the scheduler beyond the fresh condition, so they stay for a later change.

## Files

- `server/delivery/publication/publish-pr.ts`, `draft-stage.ts`, `record-push.ts`,
  `conditional-push.ts`, `read-command.ts`
- `server/delivery/board/read-status-effect.ts`
- `server/delivery/stopped-card/reconcile.ts`, `schedule.ts`, `board-write.ts`
- `server/scheduling/scheduled-work.ts`, `coordination-pump.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/harness/delivery-authority.ts`, `effect.ts`
- `server/delivery/recovery/retire-legacy-recovery.ts`
- `server/workers/bound-writer.ts`, `bound-writer-proof.ts`
- `server/store/effects.ts`
- `src/shared.ts`, `src/contracts/work.ts`
- `tests/unit/store/effects.test.ts`, `tests/unit/delivery/recovery/retire-legacy-recovery.test.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `docs/office-process.md`
