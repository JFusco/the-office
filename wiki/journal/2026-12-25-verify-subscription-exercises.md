---
topics: [delivery-and-recovery]
plans: [2026-12-25-verify-held-subscription-exercises-e5ae0aad83.md]
issue: 'https://github.com/jfusco/the-office/issues/2312'
issues: ['https://github.com/jfusco/the-office/issues/2312']
---

# Explain uncertain subscription results

The [manual pilot](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/manual-subscription.md) can distinguish an initial Codex declaration from a tool call. The native Codex completion must agree with the terminal answer. Claude may report progress before sending separate thinking and text events. The verifier also tolerates same-session screen refreshes. The verifier checks the response identity and still holds unexpected activity. A fixed label identifies the failed check without revealing the reply.

[Isolated tests](https://github.com/JFusco/the-office/tree/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/tests/unit/workers/subscription) cover both clients and the shared reservation. Private live outcomes stay separate. See [delivery and recovery](../topics/delivery-and-recovery.md).
