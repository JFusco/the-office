---
title: Publication recovery routes and their seven commands are removed
date: 2026-12-08
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1452'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1452',
    'https://github.com/jfusco/the-office/issues/1450',
  ]
---

Second and last pull request of step 9c. The first moved the helpers that surviving code needs
out of the five folders ([Shared helpers moved](2026-12-08-shared-helpers-leave-the-recovery-folders-step-9c-removes.md)).
This one deletes the folders `stale-draft/`, `unsent-draft/`, `published-target/`,
`superseded-base/` and `retained-candidate/` under `server/delivery/recovery/`, their tests, the
three contracts and the seven operator commands that entered them.

## What the Office no longer does

These commands are gone, and nothing replaces them:

| Command | What it did |
| --- | --- |
| `refresh-stale-draft` | integrated a draft whose target moved after three base updates |
| `resume-unsent-draft` | resumed an older base-update publication that was never pushed |
| `continue-published-draft` | continued a published draft after its PR base was refreshed |
| `integrate-published-target` | integrated a target that advanced after the reviewed push |
| `record-published-target-advance` | recorded such an advance after a failed integration |
| `inspect-superseded-base` | read-only diagnosis of a stopped base update whose target moved |
| `inspect-retained-candidate` | read-only diagnosis of a writer's retained candidate |

The last two also ran on ordinary jobs; what is lost there is a diagnosis report, not a delivery
route. Each of the other five was used for one ticket, which did not finish through it. A draft
that stops on a stale target after three base updates is now finished by hand.

## What changed for ordinary jobs

Nothing. Every branch removed elsewhere ran only for a job carrying `publishedTargets`,
`staleDraftRefresh` or `unsentDraftRecovery`, for status `resuming-draft` or
`integrating-published`, or for stopped-card phase `reparking`, and only the deleted folders set
any of them. A separate read of the publication path traced both versions of each edited
function for a job without those records: same Effects (id `harness:<job>:push:<head>`, payload
`{ head, branch }`, capture `version: 1`), same board writes, same claims, same errors.

- The push lost its conditional mode (`expectedOld`, `beforeNative`, `hasForwardReceipt`).
  `pushArguments`, `forwardUpdate` and the superseded-metadata tolerance stay.
- `moveLane` lost its `boundIssue` option, whose only producer was the recovery branch of the
  draft stage.
- An unscoped Codex writer proof is refused before the bound-writer check instead of inside it.
  It could not succeed before either.
- The CMS pinned-writer route now always refuses its assignment. The rest of the pinned-writer
  rows go with step 7f.

## Old records

The three fields join `REMOVED_FIELDS` in `retire-legacy-recovery.ts`. At start-up an unfinished
job carrying one is cancelled with a restart explanation, or left blocked when it has unsettled
Effects. Before deploy no unfinished job in any project carried one, or a removed status, or a
`reparking` card. `ticketJobFields` fell from 105 to 102 and the
`server/workers/bound-writer-proof.ts` pin from 2 to 1.

## Decisions

Two other models read the source before the change. They agreed to delete all five folders and
the seven commands together, since the folders import one another. They differed on one PR or
two; one PR was chosen because removing the call sites alone does not type-check. On
`boundIssue` one read said remove and one said leave; it was removed because each use was gated
on the option, which nothing sets any more.

## Not verified

The one cancelled job that carried these records may still hold Effects; they are not readable
from outside the store. They are never resent and nothing reads them now.
