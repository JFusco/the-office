---
status: "implemented"
executed: true
evidence: ["server/delivery/parking/requeue-returned.ts and tests/unit/delivery/parking/requeue-returned.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1382"
topics: ["delivery-and-recovery"]
digest: "d432dcd3fe53429280926b6af1023d2f4e6f355f955243a687d843dde1fdbc04"
---

# Run a stopped candidate review again when its card returns to In review

## Problem

A stopped job has no way back through the board. Only a parked job resumes on a card return, and
only on a hands-off project. A review that stopped stays stopped until an operator command.

## Change

- New `server/delivery/parking/requeue-returned.ts`. For a job stopped at `review`, with exactly one
  card in In review whose Status was set after the recorded stop, call the existing
  `requeueCandidateReview`. Skip a parked or held job, and one with a live worker, a queued request
  or an active claim.
- The lane is In review, not the pickup lane. The review's own board move refuses a card that left
  In review after its verified move, so a card returned anywhere else would fail the rerun.
- The requeue stamps `updatedAt`, so the same Status edit is not read a second time. No new field.
- One call in the assignment poll, after the Backlog retirement, for the same per-job list.
- `lead-pr` is left out: its requeue can enter a saved CI repair that publishes. `implement` is left
  out: a rerun after a blocked verdict meets the approach guard, and Backlog then the pickup lane
  already starts that case fresh.

## Verification

- One test file: a poll-level case (moved out and back, queued once, not queued a second time) and a
  table of what leaves the job alone, each proved against a positive control.
- Type-check, the touched suites, hosted Quality for the full gate.
