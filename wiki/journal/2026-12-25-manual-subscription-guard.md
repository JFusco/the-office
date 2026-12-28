---
topics: [delivery-and-recovery]
plans: [2026-12-25-guard-a-manual-subscription-run-e30099c400.md]
issue: 'https://github.com/jfusco/the-office/issues/2297'
issues: ['https://github.com/jfusco/the-office/issues/2297']
---

# A manual check for subscription limits

The [manual command](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/manual-subscription.md) accepts one synthetic task on one locally selected native client. The operator confirms spending controls for that attempt. Login, spending permission and actual billing remain separate questions. The pilot omits individual charge attribution.

The [admission checks](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/server/workers/subscription/admit.ts) block changed clients and stale confirmations. [Reservation tests](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/tests/unit/workers/subscription/slot.test.ts) cover process death on both sides of the dispatch boundary. A confirmed limit ends the attempt. A lost response holds the pilot across both clients. Existing ticket recovery continues unchanged.

See [delivery and recovery](../topics/delivery-and-recovery.md).
