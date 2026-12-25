---
topics: [delivery-and-recovery]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/2363'
issues: ['https://github.com/jfusco/the-office/issues/2363']
---

# Keep the rejected Claude answer with the manual hold

A fixed failure label cannot distinguish an invisible character from extra prose. After the native events establish one matching Claude answer, the [review checks](../../server/workers/subscription/review/reply.ts) identify the rejection. The [local writer](../../server/workers/subscription/review/rejection.ts) preserves the exact answer and offered alternatives in an owner-only JSON file beside the hold. The terminal still prints fixed notices.

[Isolated tests](../../tests/unit/workers/subscription/review/rejection.test.ts) cover exact recovery, excluded requests, unsafe destinations and preservation of the hold. The [operator guide](../../docs/subscription-review.md#inspect-a-rejected-claude-answer-locally) explains inspection and retention. This record cannot supply a score, authorize a retry or establish the final account check.
