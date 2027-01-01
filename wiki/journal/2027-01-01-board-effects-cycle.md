---
topics: [context-wiki-and-ci]
plans: [2027-01-01-break-the-board-and-effects-cycle-in-four-increments-456f73a175.md]
issue: 'https://github.com/jfusco/the-office/issues/2714'
issues: ['https://github.com/jfusco/the-office/issues/2714']
---

# Separating board recovery from write dispatch

[Issue 2714](https://github.com/JFusco/the-office/issues/2714) concerned a
20-file static cycle. The Effects store checks feature approval before
dispatch. Enrollment reached back to the store through failure classification,
employee draft recovery and issue publication. A smaller loop joined the
lane writer, base preflight and the Status reader.

## What changed

We kept the approval call, write boundary and retry rules in place. Each
reader now imports the particular contract that led it back to its writer.
The previous import paths still expose the same values and types.

| Change | Files still in this cycle | Internal edges | Focused tests passed |
| --- | ---: | ---: | ---: |
| Base `d7d95803` | 20 | 32 | — |
| Lane key and operation type | 17 | 23 | 118 |
| Active attempt lookup | 14 | 18 | 118 |
| Issue body presence | 4 | 4 | 62 |
| Feature error class and code | 0 | 0 | 39 |

Opus 5.6 and Fable 5.2 reviewed the [plan](../plans/2027-01-01-break-the-board-and-effects-cycle-in-four-increments-456f73a175.md)
before implementation. Their feedback identified distinct rules for saved
Status moves and employee draft reads, and the need for tests through the
scheduler and the actual approval gate.

## What the tests protect

- A registered Status move needs one sent attempt. A rejected, undispatched
  base followed by a sent retry is valid. Multiple sent rows are ambiguous.
- The revoked employee fixture still handles the original dispatching and
  uncertain cases. The added retry case reads the exact card, verifies
  `:retry-1`, leaves the base rejected and performs no writes. Another
  unsettled intent for that job blocks the read. A settled row can remain.
- An explicit null or empty string means the issue body was read. A missing
  or malformed body prevents relying on that inventory for coverage.
- The same feature error constructor reaches enrollment and recovery.
  Uncertain writes still require reconciliation. A started feature whose
  delivery lacks its approval binding fails after preflight, before any
  writer claim or dispatch.

## Verification

The [architecture check](../guides/architecture-audit.md) accepted each step
against the previous commit and the branch base. Comparing in reverse rejected
each restored component. The four other groups retained their members.
None of the 202 files from the earlier cleanup entered a cycle.

All four moved declarations and their associated types matched the base
source. Fresh Node processes checked the 20 original modules and four new
owners. Each new owner loaded without further project modules. TypeScript,
391 tooling tests and the focused runs above passed. Some suites ran at
multiple checkpoints.

The separate model-launch inventory exited 1 before and after every change.
The 312 classifications, seven unmapped entries and four stale entries
were unchanged after excluding line offsets. This work leaves those
discrepancies for a separate change.
