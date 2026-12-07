---
title: The one-ticket attributed-writer recovery route is removed
date: 2026-12-07
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1422'
issues: ['https://github.com/jfusco/the-office/issues/1422']
---

The attributed-writer route adopted one stopped writer's completed base update after checking
the writer, its approval guardian and the provider receipts against a sealed set of hard-coded
identities. Request handling, delivery eligibility, the delivery subject and the start-up
inventory wait consulted that seal for every request. It is the third of the six families step 7
removes: 9 files deleted and 16 edited.

## Why it could go

- No job in the running Office has a step carrying `attributedWriterAdoption`, and the project
  the seal named has no unfinished job (read-only check, 2026-12-07).
- The only other family importing it was `superseded-base/`, which read the seal for one report
  value.

## What was removed

- `server/delivery/recovery/attributed-writer/` (six modules) and its tests.
- The adoption lookup when a base-update reconcile is requested, the adoption attempt before the
  shared reconcilers run, and the adoption term in the check that a request is resolved.
- The route's exceptions in delivery eligibility, the delivery subject and the start-up inventory
  wait.
- `server/telemetry/writer-attribution.ts` and the optional attribution argument it fed through
  the bound result, the continuation proof and the bound-writer proof. Only the route built it.
- `attributedWriterAdoption` on a job step.
- Two identity pins. The job-field pin stays at 108, because the record was nested in a step.
- The adoption runbook in `docs/office-process.md`.

## Decisions

Two other models read each open point against the code.

- **The superseded-base report keeps its shape.** The function that named the adoption target is
  gone, and the report's `adoption` key is now always `null`. The check that a job stopped on the
  writer-evidence refusal stays, with the saved text held in a local constant. That text includes
  the `Error: ` prefix a stored job detail carries, so it is not shared with the proof that
  throws the message without it.
- **The attribution argument goes in the same change.** It was optional and only the route
  passed it. A caller that never passed it gets the same result: the term it guarded was always
  true for that caller.
- **No start-up retirement.** The record sat inside a step of an ordinary job and recorded an
  accepted result. The start-up list reads top-level fields of unfinished jobs, and no job
  carries the record, so nothing was added.
- **The removal is not equivalent for every request, and no guard replaces it.** The route threw
  for any base-update reconcile request whose head was the sealed worker id, whatever the
  project, and made such a request wait for the first inventory. Such a request now reaches the
  board-preflight, stopped-base and saved-result reconcilers, which have their own admission
  checks. A guard would have kept the hard-coded id.

The implementation review found nothing to repair.

## Left in place

The pinned writer routes still name the same job in the route table, a test fixture and a
process-doc example. They leave with the writer-route change. The ownership argument orphaned by
the fresh-target removal also waits for that change.

## Files

- `server/scheduling/requests.ts`, `scheduled-work.ts`, `inventory-startup-wait.ts`
- `server/delivery/harness/delivery-eligibility.ts`, `delivery-subject.ts`
- `server/delivery/recovery/superseded-base/disposition.ts`, `assess.ts`
- `server/delivery/attempts/bound-result.ts`
- `server/delivery/recovery/implementation/continuation-evidence.ts`
- `server/workers/bound-writer-proof.ts`
- `src/shared.ts`
- `tests/unit/delivery/recovery/superseded-base/assess.test.ts`
- `tests/unit/telemetry/attribution/verify.test.ts`, `records.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `docs/office-process.md`
