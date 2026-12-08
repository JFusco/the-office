---
title: The unused delivery ownership reader is removed
date: 2026-12-08
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1435'
issues: ['https://github.com/jfusco/the-office/issues/1435']
---

`currentDeliveryOwnership` read the scheduler's session inventory for the delivery in hand
without refreshing it. Its callers were the one-ticket recovery routes step 7 removed, so it had
none left. The scheduler still handed `withAmendmentOwnership` a third argument only to feed it.
This is the first part of step 7f: 2 files edited, nothing deleted.

## What was removed

- `currentDeliveryOwnership`, the `CurrentOwnership` type and the `current` member of the stored
  context in `server/delivery/recovery/implementation/delivery-ownership.ts`.
- The third parameter of `withAmendmentOwnership`, and the argument the scheduler passed for it.
- The `project` and `key` members of the module's `Ownership` type. Nothing read them.

## What stays

- `refreshDeliveryOwnership`, which the saved-prerequisite handoff uses, and
  `withAmendmentOwnership` with its refresh function and operation.
- The scheduler's local inventory read. The refresh callback still calls it.

Nothing the service does changes. No stored record is involved: the removed code read an
in-memory scheduler context.

## Decisions

Two other models read step 7f against the code and agreed on the split.

- **This part goes alone.** It has no caller and no stored subject, so it does not wait for
  anything.
- **The pinned writer routes wait for step 9c.** One of the four approved rows is the only route
  that yields the receipt one of the step 9c commands needs. Removing the rows, the branches that
  read them, the identity check in the pull request body and the local config key is decided with
  that step.

The implementation review found nothing to repair.

## Files

- `server/delivery/recovery/implementation/delivery-ownership.ts`
- `server/scheduling/scheduled-work.ts`
