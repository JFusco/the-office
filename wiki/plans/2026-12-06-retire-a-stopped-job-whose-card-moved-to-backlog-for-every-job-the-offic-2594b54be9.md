---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/parking/retire-backlogged-per-job.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1376"
topics: ["delivery-and-recovery"]
digest: "2594b54be9df2be7984e83f5ded207531a7cee434d9671fa5c763d0fd27ae901"
---

# Retire a stopped job whose card moved to Backlog, for every job the Office may act on

## Problem

Moving a stopped job's card to Backlog retired the job only on a hands-off project with background
authority. `retireBacklogged` had one call site in the assignment poll, inside the background branch
and the hands-off branch. A project under runtime-only triage, or one that is not hands-off, read
the card's lane on every poll and did nothing with it. The function itself has no mode check.

## Files

- `server/scheduling/assignment-poll.ts`: the call site.
- `server/delivery/parking/retire-backlogged.ts`: one guard.
- `tests/unit/delivery/parking/retire-backlogged-per-job.test.ts`.
- `docs/office-process.md`.

## Assumptions

- `GitHubDelivery.observableJobs()` is the per-job gate: every job with background authority, and
  under runtime-only triage the jobs triage or a person admitted. The retirement of a job whose
  issue was closed as completed already runs this way.
- Triage records a Backlog placement as used while the job is live, in the same poll and before the
  retirement, so the retired card rests in Backlog and is not promoted again.
- The existing guards of the retirement are enough: a pull request, a live worker, a queued
  request, an active claim, an unverified board update or an unsettled write keeps the job.

## What could break

- A project that is not hands-off and picks jobs up from Backlog itself: a card that never left
  Backlog would read as a person's move, and the retired job would be admitted again at once. The
  guard skips a job whose own pickup lane is Backlog on such a project.
- A worker-made branch or worktree is not the Office's to remove; the job is cancelled and they
  stay, as the retirement already records.
- Hands-off projects: the call now runs after card admission instead of before it. Admission needs
  the pickup lane or no job at all for the key, so the order does not change an outcome.

## Smallest fix

One call after the mode-specific blocks, over `observableJobs()`, in place of the hands-off call
site; one guard for the Backlog pickup lane. No new module, route, command or stored field.
Requeueing a stopped job when its card returns to the pickup lane is a separate change.
