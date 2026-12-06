---
status: "implemented"
executed: true
evidence: ["tests/unit/jira-azure/taken-back/release-pilots.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1372"
topics: ["delivery-and-recovery"]
digest: "b964f6acbe333f308e7467dd1112c5587d9a7eb99b7f26b36535bb7a1d75770d"
---

# Release a Jira pilot that produced nothing when its ticket is taken back

## Problem

A Jira pilot has no exit except delivery. Every rule that settles a ticket that left the Office
skips pilots: the mailbox retirement requires a ticket that is not a pilot, and review settlement
leaves a ticket the Office is delivering alone. The paths that notice a reassignment (a resume's
read-back, the automatic re-run of a stopped read, a parked ticket's resume) only decline. So when a
person takes a ticket back in Jira after the Office started a pilot that produced nothing, the
ticket stays a blocked pilot: a stopped row in the PM queue, an open outbox item and an open
investigation. Triage also counts a pilot as owned, so assigning the ticket back never restarts it.

## Files

- New, under `server/jira-azure/taken-back/`: `own-work.ts`, `release-pilots.ts`, `released.ts`.
- Call sites: `server/scheduling/assignment-poll.ts`, `server/jira-azure/queue-progress.ts`,
  `server/it/investigations/finished-subject-resolution.ts`, `server/jira-azure/read-only-stop.ts`.
- Tests under `tests/unit/jira-azure/taken-back/`, plus the investigation and queue tests.
- `docs/office-process.md`.

## Assumptions

- The released state is the retired-mailbox state the Office already has for a ticket that left
  intake. Triage re-admits from it. `complete` would be wrong: it refuses a fresh start.
- "Nothing of its own" means no candidate, no passed stage and no write whose outcome is unknown.
  A verified status move made before the first stage is a settled write, not the pilot's own work.
- A complete assignment read that does not list the ticket is not proof by itself. Jira must
  return the ticket as resolved or no longer assigned to the Office, through the existing
  confirming read and its ten-minute bound.
- The release is recorded as a verified read in the ticket's existing progress updates. No new
  ticket field, route or command.

## What could break

- A pilot released while a person assigns it back: the ticket is compared with its state before
  the Jira read inside the transaction, and intake starts a fresh pilot from the pickup status.
- An investigation resolved by the release must stay resolved under a later pilot, so the rule is
  anchored on the release time and applies only to runs made before it.
- The released pilot's read-only stops would count against a later pilot's retry allowance, so the
  count starts after the release.

## Smallest fix

1. `ownWork(store, ticket)` returns why a pilot is still the Office's, or nothing.
2. The assignment poll lists the pilots with nothing of their own that the complete read no
   longer lists, asks about them in the existing confirming read, and releases the confirmed ones
   before stopped reviews are settled, so the ticket's review closes in the same poll.
3. The queue projection marks a released ticket passed until intake requests it again, and the
   investigation rule treats the release as a finished subject for earlier runs.
4. Nothing is written to Jira or Azure.
