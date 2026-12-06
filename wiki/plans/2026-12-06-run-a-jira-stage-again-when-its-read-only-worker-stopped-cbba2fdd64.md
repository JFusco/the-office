---
status: "implemented"
executed: true
evidence: ["tests/unit/jira-azure/read-only-stop.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1364"
topics: ["delivery-and-recovery"]
digest: "cbba2fdd64fcecf5841381f7d2799b9f897562ecba2897ed414027f8f81b8a65"
---

# Run a Jira stage again when its read-only worker stopped

## Problem

On the Jira and Azure path, the stage runner saved every failure of a stage's worker as an unknown
external write. For a worker the harness ran read-only, that was wrong: the worker layer already
types such a failure apart from a writer's. A resume then tried to reconstruct an action that never
happened and could not pass, and nothing retried the read. The ticket stayed blocked until someone
repaired its record.

## Change

1. `server/jira-azure/read-only-stop.ts`: what the worker layer typed as a read that wrote nothing,
   the stop it leaves on a ticket, and how many such stops a stage has had in a row.
2. `server/jira-azure/ticket-stage-runner.ts`: the runner keeps that typing. Such a stop is not
   `uncertain-effect` and its receipt is not uncertain.
3. `server/jira-azure/resume-reconciliation.ts`: a resume of such a stop runs the stage. A record
   saved earlier as an unknown write is recognised from the work log.
4. `server/jira-azure/read-only-stop-note.ts`: the rerun's worker is not shown the placeholder
   result; it and the PM read-back are told the stop is history.
5. `server/jira-azure/retry-read-only-stop.ts`, called from provider observation: one resume per
   stop, after growing pauses, at most three stops in a row.
6. `docs/office-process.md`: the rule.

## Not in this change

- A writer's failure, processes left behind, a failure after the worker returned, and the single
  revised-approach assessment.
- A new resume step, recovery route, operator command or stored field.
- The QA provider-limit rule, which keeps its own module.

## Verification

- `tests/unit/jira-azure/read-only-stop.test.ts`, `retry-read-only-stop.test.ts` and
  `read-only-stop-note.test.ts`.
- Live: the one ticket stopped this way is resumed once by the Office after release.
