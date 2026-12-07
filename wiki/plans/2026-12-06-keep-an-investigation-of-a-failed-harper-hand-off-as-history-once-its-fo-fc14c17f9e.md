---
status: "implemented"
executed: true
evidence: ["tests/unit/it/investigations/moved-on-handoff-resolution.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1380"
topics: ["releases-and-incidents"]
digest: "fc14c17f9e51e8c8f8a56989027b75e81827df56b30779af6f8643b64d7923aa"
---

# Keep an investigation of a failed Harper hand-off as history once its follow-up has moved on

## Problem

Harper sends Morgan a read-only hand-off only while a follow-up needs input, and every hand-off gets
a new request id. When a hand-off's run fails, the failure is investigated. The rule that settles a
failed read needs a later completed run under the same request id, which a hand-off never gets. If
the investigation ends blocked it stays blocked after the follow-up itself has been resolved, and
keeps the IT status at "needs attention".

## Files

- `server/it/investigations/moved-on-handoff-resolution.ts` (new): the rule.
- `server/it/investigations/ledger.ts`: the call, last in the order, and the receipt read as history.
- `tests/unit/it/investigations/moved-on-handoff-resolution.test.ts`.
- `docs/office-process.md`.

## Assumptions

- A hand-off is admitted only while its follow-up's disposition is `needs-input`.
- A follow-up's history only grows, so its first change after the run ended is a stable receipt.

## What could break

- Nothing that already resolves: the rule is read last.
- An investigation with a proposed Office fix stays with Morgan.

## Smallest fix

One rule: the investigation's run is bound to a follow-up, and that follow-up recorded a change away
from needing input after the run ended. Closed as history, with no lesson. No route, command or
stored field.
