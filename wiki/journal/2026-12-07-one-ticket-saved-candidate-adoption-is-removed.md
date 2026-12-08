---
title: The one-ticket saved-candidate adoption is removed
date: 2026-12-07
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1431'
issues: ['https://github.com/jfusco/the-office/issues/1431']
---

The saved-candidate adoption checked one saved candidate against hard-coded heads, ran a
read-only assessment and rewrote the job to continue from that candidate. It was written for two
tickets in one project. A start-up migration queued it, the IT specialist offered it, and request
handling, the delivery subject and the start-up inventory wait named its `adopt-candidate`
action. It is the fifth of the six families step 7 removes: 6 files deleted and 17 edited.

## Why it could go

- The project the route was bound to has no unfinished job, and no `adopt-candidate` request is
  queued, working or interrupted (read-only check, 2026-12-07).
- The family issued no Effect, outbox item, push or board write. Its only writes were to the job
  it adopted.
- Nothing in its three modules is used by other code.

## What was removed

- `candidate-adoption.ts`, `candidate-child-context.ts` and `saved-candidate-admission.ts` under
  `server/delivery/recovery/implementation/`, with their tests.
- The `adopt-candidate` action: its handler, its entry in the action set, the operator command,
  the start-up wait entry, the delivery-subject branch and the contract member.
- The start-up migration branch that queued the request for the two tickets. The rest of the
  migration is unchanged.
- The IT specialist's recovery for it, its unresolved check in the recovery ledger and its
  one-shot prefix.
- The clause that kept generic implementation recovery away from the two tickets. The plan did
  not list it; it was the adoption's reservation.
- The lesson purpose for a stage nothing produces now.
- Ten identity pins: nine removed, one lowered. The job-field pin stays at 107.

## What stays

`candidateRecovery` on a job is not part of the family. Generic implementation recovery writes
it and many readers use it, so it stays and nothing was added to the start-up retirement list.
The stage name in the telemetry work grouping and the seeded lesson stay too: both describe
stored history.

## Decisions

Two other models read seven open points against the code and agreed on each.

- **Stored requests are left as they are.** Four blocked requests and one completed request for
  the action remain in one project. A blocked request is never run again, and the scheduler shows
  it exactly as before. The action was not added to the list that retires finished deliveries'
  requests: that would put the name back in the code to clear specific records.
- **Stored recovery entries resolve.** A recovery ledger entry for this family now falls through
  to resolved. For a finished job that is what happened before. For an unfinished job it used to
  stay open, and no such job exists.
- **A future job on one of the two ticket keys is ordinary.** With the reservation gone, a
  stopped implement job with one of those keys is eligible for generic implementation recovery.
  Finished jobs stay excluded by the same function's other conditions.
- **One scope-repair admission is now historical.** Scope-repair resume admits a job that carries
  the candidate record without an implementation recovery. Only the adoption produced that
  combination. The route is unchanged.

The implementation review found nothing to repair.

## What an operator loses

The `adopt-candidate` command. It refused every subject except the two hard-coded tickets. An
ordinary stopped implementation uses `reconcile-implementation`.

## Files

- `server/scheduling/requests.ts`, `inventory-startup-wait.ts`
- `server/store/migrations.ts`
- `server/it/delivery-recoveries.ts`, `recovery-ledger.ts`, `recovery-attempt.ts`
- `server/office/http/commands.ts`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/recovery/implementation/implementation-recovery.ts`
- `server/knowledge/lesson-selection.ts`
- `src/contracts/work.ts`
- `tests/unit/scheduling/scheduled-work.test.ts`, `inventory-startup-wait.test.ts`
- `tests/unit/office/runtime-startup.test.ts`
- `tests/unit/knowledge/seeded-lessons.test.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `docs/office-process.md`
