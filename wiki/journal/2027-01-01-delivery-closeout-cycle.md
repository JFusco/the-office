---
topics: [context-wiki-and-ci]
plans: [2027-01-01-resolve-the-13-file-delivery-cycle-starting-with-closeout-receipts-bfedf199c6.md]
issue: 'https://github.com/jfusco/the-office/issues/2699'
issues: ['https://github.com/jfusco/the-office/issues/2699']
---

# Delivery readers and request admission

[Issue 2699](https://github.com/JFusco/the-office/issues/2699) followed the
[first delivery import changes](2027-01-01-delivery-dependency-cycles.md).
Opus 5.6 and Fable 5.2 reviewed the [plan](../plans/2027-01-01-resolve-the-13-file-delivery-cycle-starting-with-closeout-receipts-bfedf199c6.md)
before implementation. Both supported separating the shared decisions from
execution. The review identified the publisher's dynamic path, two historical
actions that cannot be newly queued, and the need to compare each smaller
group with the preceding one.

## What left the cycle

| Checkpoint | Original files still in static cycles | Internal edges |
| --- | ---: | ---: |
| Base `a5fc1069` | 13 | 26 |
| Closeout receipts | 9 | 15 |
| Stage selection | 6 | 10 |
| Preparation findings | 5 | 7 |
| Request admission | 0 | 0 |

The scanner counted only edges inside the remaining component. At each step
the other nine groups kept the same members. Passing the smaller snapshot
as the baseline and its predecessor as the candidate made the comparison
reject a new or expanded cycle. Comparing only with the original branch point
would have allowed an intermediate reduction to be lost.

## Why these boundaries

- Six readers need the same [closeout receipt](../../server/delivery/closeout/closeout-receipt.ts)
  rule. It returns the first verified, certain match. IDs and machine actions
  match directly. Historical labels check the target. Recovery still checks
  the actual comment and provider evidence independently.
- [Stage selection](../../server/delivery/pipeline/delivery-next-stage.ts) gives
  resumed scope repairs priority over implementation continuation, then calls
  the existing approach logic. Putting the resume dependency inside the
  approach module would create another cycle.
- [Preparation checks](../../server/delivery/readiness/preparation-checks.ts)
  own the deferral decision. An unknown ID cannot defer through this helper.
  Callers still decide whether the finding belongs to another stage.
- [Request admission](../../server/scheduling/enqueue-request.ts) keeps duplicate
  checks, proof validation and durable enqueueing together. Admission and
  dispatch both use the board episode identifier. The dispatcher retains
  that import, its historical handlers and its original execution sequence.
  The deterministic set includes `reconcile-time` and `retire-incomplete-history`
  while the admission allowlist excludes both.

The publisher still loads on demand. Its enqueue import now reaches admission
directly. We checked that return path separately because the static graph
excludes dynamic imports. This does not establish that all runtime paths are
acyclic.

## Verification and follow-up

Focused tests ran against the original exports and the new owners. They
exercise historical receipts, routing priority, preparation findings and
admission through rollback and restart. Isolated Node processes checked
export identity and load order. The coordinator and dispatcher still
re-export the original functions and shared deterministic action set.

Of the original 202 files, 191 are now outside all static cycles. The remaining
11 form three triplets and a pair. The [architecture guide](../guides/architecture-audit.md)
describes the next investigation. The separate 20-file board and Effects
group remains unchanged.
