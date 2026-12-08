---
title: The one-project stopped-base recovery route is removed
date: 2026-12-08
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1445'
issues: ['https://github.com/jfusco/the-office/issues/1445']
---

The stopped-base route recovered one kind of stop in one project: a job that had adopted an
existing pull request and had exactly one interrupted `update-base` run that writer restart did not
take. It audited that run read-only, handed off to the lead, made a fresh checkout and required
independent review and QA. It ran once. This is step 9b of the plan, and it removes a supported
automatic recovery, not dead code.

## Why it went

- The project id was hard-coded in four files, so no other project could use it. Every other
  hands-off project handles the same stop with writer restart, and a job that restart does not
  take stays stopped for a person.
- To serve that one case, the healthy path carried the route's hooks: request handling, the
  scheduler, IT recovery, incident resume, delivery authority, the stage pipeline, readiness and
  repairs, plus 18 one-line checks on the job's `stoppedBaseUpdate` record.
- No project has an unfinished job. The one stored job carrying the record is completed, and no
  stored request names a stopped-base action (read-only check, 2026-12-08).

The choice between removing, keeping and widening the route to every project was put to two other
models with the code. Both chose removal with no replacement.

## What was removed

- The 17 `stopped-base-*` modules under `server/delivery/recovery/`, the IT recovery
  `server/it/stopped-base-update-recovery.ts`, the contract and their tests. Nothing in the family
  had another user, so nothing moved.
- The route's fall-through in the `reconcile-base-update` and `reconcile-review` handlers, its
  scheduler resolution, its IT recovery and budget, its rules in the incident resume head check,
  its two exemptions in delivery authority, and its gates in the stage pipeline, readiness and
  repair checkout.
- The `stoppedBaseUpdate` operand in 18 one-line checks. Each was a no-op for a job without the
  record.
- `stoppedBaseUpdate` on a job. The job-field pin falls from 106 to 105 and four project-literal
  pins go. The record joins the start-up retirement list, which also covers the special case that
  list had for one part of the record.

## What stays

- The request actions `reconcile-base-update` and `reconcile-review`, their commands and their
  resume routes. Board-preflight recovery and saved-review recovery use them, so the resume-route
  pin does not move.
- The rule that a resume is refused while a writer restart still qualifies.
- The binding of a base-update request whose head is a worker id. The route's own change added
  it, but it is not tied to the record, and without it a running request with such a head would
  count as a conflict for every job in the project.

## What an operator loses

In the one project, a job in the narrow state above no longer gets the read-only audit and
continuation. It stays stopped and is handled by hand.

## What else changes

- A completed or cancelled job keeps its stored record; nothing reads it. An unfinished job
  carrying the record would be retired at start-up like the other removed records. None exists.
- The incident resume head check gives a different answer in two cases: an unfinished job in the
  one project that the route would have named, and a job whose earlier job on the same ticket had
  started a stopped-base handoff. Both were refusals or route-specific heads before.
- Stage prompts lose one blank line that the route's empty instruction contributed. Stored prompt
  digests hash the saved file, not a rebuilt prompt, so nothing mismatches.
- The request-routing test for the two shared actions keeps its two cases for retained dispatch
  under a new name.

## Plan corrections

The plan named three files with the hard-coded project; there were four. It expected the incident
resume inventory to shrink; the inventory lists actions, and both actions stay. It missed four
call sites and a second document, `docs/overseer.md`. A read-only pass found these before any edit.

## Files

- `docs/office-process.md`, `overseer.md`
- `server/delivery/attempts/base-preflight-admission.ts`, `restart-writer.ts`
- `server/delivery/attempts/quota/original.ts`
- `server/delivery/closeout/covered-alert/authority.ts`
- `server/delivery/harness/delivery-authority.ts`, `validate-stage.ts`
- `server/delivery/pipeline/accept-stage-result.ts`, `approach.ts`, `blocked-implement-refusal.ts`, `github-delivery.ts`, `owner-merged-stopped.ts`
- `server/delivery/pipeline/technical-review/writer-handoff.ts`
- `server/delivery/publication/conflict-metadata-advisories.ts`, `release-wiring.ts`, `superseded-metadata-publication.ts`
- `server/delivery/readiness/automation-merge.ts`, `github-readiness.ts`
- `server/delivery/recovery/board-preflight-history.ts`, `refused-qa-result.ts`, `retire-legacy-recovery.ts`
- `server/delivery/recovery/qa-case/eligibility.ts`
- `server/delivery/recovery/stale-draft/admit.ts`
- `server/delivery/repairs/read-initial-checkout.ts`, `refresh-stopped-conflicts.ts`
- `server/incidents/repair/resume-routes.ts`, `route-head.ts`
- `server/it/delivery-recoveries.ts`, `recovery-attempt.ts`, `recovery-ledger.ts`
- `server/scheduling/requests.ts`, `scheduled-work.ts`
- `server/workers/bound-writer.ts`, `worker-runtime.ts`
- `server/workers/quota/routing.ts`
- `src/shared.ts`
- `tests/unit/delivery/attempts/restart-writer.test.ts`
- `tests/unit/delivery/pipeline/approach-applies.test.ts`
- `tests/unit/delivery/readiness/automation-merge.test.ts`
- `tests/unit/delivery/recovery/retire-legacy-recovery.test.ts`
- `tests/unit/delivery/repairs/refresh-stopped-conflicts.test.ts`
- `tests/unit/incidents/repair/route-head-fixture.ts`, `route-head.test.ts`
- `tests/unit/scheduling/delivery-team-queue.test.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `tests/unit/scheduling/base-update-request-routing.test.ts` (new)
