---
topics: [delivery-and-recovery]
plans: [2026-12-25-qualify-a-manual-subscription-exercise-f396cf0c6c.md]
issue: 'https://github.com/jfusco/the-office/issues/2306'
issues: ['https://github.com/jfusco/the-office/issues/2306']
---

# Verify the current exercise

The [manual pilot](../../docs/manual-subscription.md) used to supply a constant answer. Each invocation now asks for a sum bound to a fresh code. [Isolated checks](../../tests/unit/workers/subscription/exercise.test.ts) cover a reply from a different attempt even when the sums match. A bad reply holds the reservation. Keep individual provider outcomes private and separate from ticket delivery.

See [delivery and recovery](../topics/delivery-and-recovery.md).
