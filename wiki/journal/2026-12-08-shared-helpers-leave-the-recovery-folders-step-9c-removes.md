---
title: Shared helpers leave the recovery folders step 9c removes
date: 2026-12-08
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1450'
issues: ['https://github.com/jfusco/the-office/issues/1450']
---

Step 9c of the plan removes five recovery folders (`stale-draft/`, `unsent-draft/`,
`published-target/`, `superseded-base/`, `retained-candidate/`) and the seven operator commands
that enter them. It is two pull requests. This is the first: the helpers that code outside those
folders needs afterwards move to homes named for what they do. Nothing behaves differently.

## What moved

| Helper | From | To |
| --- | --- | --- |
| `retiredStageClaim` | `recovery/published-target/retired-claim.ts` | `server/delivery/harness/retired-stage-claim.ts` |
| `draftLaneReceipt`, `assertDraftLane` | `recovery/unsent-draft/facts.ts` | `server/delivery/stopped-card/lane-receipt.ts` |
| `boundedOutput` | `recovery/superseded-base/bounded-output.ts` | `server/delivery/closeout/covered-alert/bounded-output.ts` |
| `inspectionEnv`, `inspectionOverrides` | `recovery/superseded-base/checkout.ts` | `server/delivery/closeout/covered-alert/inspection-env.ts` |
| `classifyCommitProbe` | `recovery/superseded-base/checkout.ts` | `server/delivery/closeout/covered-alert/commit-probe.ts` |
| `freshStageResult` (test helper) | `tests/unit/delivery/recovery/stale-draft/test-result.ts` | `tests/unit/delivery/support/fresh-stage-result.ts` |

The five folders keep working and import the helpers from the new homes. Each new module has a
short focused test; `boundedOutput` kept its own.

## How the list was found

A read of every export in the 41 files, with every importer of each, split the outside imports
into two kinds. Most are call sites of the routes themselves: a command case, a scheduler hook, a
branch that runs only for a job carrying one of the routes' records. Those leave with the routes.
Four helpers are used by code that survives: quota and covered-alert recovery, Dependabot
admission, board preflight and technical review read a retired stage claim; technical review reads
a stopped card's lane receipt; covered-alert history uses the bounded command output and the
read-only Git inspection settings.

## Corrections to the plan

- The plan named whole files. `unsent-draft/facts.ts` and `superseded-base/checkout.ts` import
  siblings that will be deleted, so only the named functions moved and each file kept its
  route-only part.
- The plan said `publication/draft-stage.ts` imports `read-final-move.ts`. It does not; the only
  importer of that re-export is inside the folders, so nothing was retargeted.
- `retired-claim.ts` had 16 importers, nine of them outside the folders, not 17.
- A test helper the plan did not list had to move: five tests that survive the deletion import
  it from a folder that will not.

## Decisions

Two other models read the source and agreed the list of production helpers was complete. They
differed on where three of them should live: in shared `workers/` and `candidate/` folders, or
beside the one caller that survives. The helpers went beside that caller, in
`closeout/covered-alert/`, as two of the three reads proposed. The read-only Git settings and the
commit classifier are separate files because they are separate jobs.

After this change, the only imports from the five folders outside them are the routes' own call
sites in ten files.

## Files

New:
- `server/delivery/closeout/covered-alert/bounded-output.ts`
- `server/delivery/closeout/covered-alert/commit-probe.ts`
- `server/delivery/closeout/covered-alert/inspection-env.ts`
- `server/delivery/harness/retired-stage-claim.ts`
- `server/delivery/stopped-card/lane-receipt.ts`
- `tests/unit/delivery/closeout/covered-alert/bounded-output.test.ts`
- `tests/unit/delivery/closeout/covered-alert/commit-probe.test.ts`
- `tests/unit/delivery/closeout/covered-alert/inspection-env.test.ts`
- `tests/unit/delivery/harness/retired-stage-claim.test.ts`
- `tests/unit/delivery/stopped-card/lane-receipt.test.ts`
- `tests/unit/delivery/support/fresh-stage-result.ts`

Removed:
- `server/delivery/recovery/published-target/retired-claim.ts`
- `server/delivery/recovery/superseded-base/bounded-output.ts`
- `tests/unit/delivery/recovery/stale-draft/test-result.ts`
- `tests/unit/delivery/recovery/superseded-base/bounded-output.test.ts`

Import lines only, except the two files that lost a moved block (`unsent-draft/facts.ts`, `superseded-base/checkout.ts`):
- `server/delivery/attempts/base-preflight-admission.ts`, `bound-result.ts`
- `server/delivery/attempts/quota/original.ts`
- `server/delivery/closeout/covered-alert/history-budget.ts`, `local-history.ts`, `original-claims.ts`, `original-writer.ts`
- `server/delivery/intake/dependabot/admission-only-claim.ts`
- `server/delivery/publication/draft-stage.ts`, `publish-pr.ts`
- `server/delivery/recovery/board-block-history.ts`, `board-preflight.ts`
- `server/delivery/recovery/published-target/admit.ts`, `advance-proof.ts`, `advance-subject.ts`, `history.ts`, `read-worker.ts`
- `server/delivery/recovery/retained-candidate/assess.ts`, `episode.ts`, `final-board.ts`, `writer.ts`
- `server/delivery/recovery/stale-draft/accept.ts`, `admit.ts`, `claim.ts`
- `server/delivery/recovery/superseded-base/checkout.ts`, `provider-transport.ts`, `retained-writer.ts`
- `server/delivery/recovery/technical-review/candidate.ts`, `stopped-card.ts`
- `server/delivery/recovery/unsent-draft/continue-published.ts`, `facts.ts`, `publication.ts`, `resume.ts`, `review-lane.ts`
- `tests/unit/delivery/recovery/published-target/fixture.ts`
- `tests/unit/delivery/recovery/retained-candidate/fixture.ts`
- `tests/unit/delivery/recovery/stale-draft/reviewed-draft-fixture.ts`, `stages.test.ts`
- `tests/unit/delivery/recovery/unsent-draft/continue-published.test.ts`, `historical-stop.ts`
- `tests/unit/workers/bound-writer/accessibility.test.ts`, `cms.test.ts`, `ordinary-fixture.ts`
- `tests/unit/workers/quota/claimed-route.test.ts`, `writer-evidence-fixture.ts`
