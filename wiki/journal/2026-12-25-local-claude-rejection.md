---
topics: [delivery-and-recovery]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/2363'
issues: ['https://github.com/jfusco/the-office/issues/2363']
---

# Keep the rejected Claude answer with the manual hold

A fixed failure label cannot distinguish an invisible character from extra prose. After the native events establish one matching Claude answer, the [review checks](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/server/workers/subscription/review/reply.ts) identify the rejection. The [local writer](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/server/workers/subscription/review/rejection.ts) preserves the exact answer and offered alternatives in an owner-only JSON file beside the hold. The terminal still prints fixed notices.

[Isolated tests](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/tests/unit/workers/subscription/review/rejection.test.ts) cover exact recovery, excluded requests, unsafe destinations and preservation of the hold. The [operator guide](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/subscription-review.md#inspect-a-rejected-claude-answer-locally) explains inspection and retention. This record cannot supply a score, authorize a retry or establish the final account check.
