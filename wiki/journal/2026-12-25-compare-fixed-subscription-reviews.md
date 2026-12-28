---
topics: [delivery-and-recovery]
plans: [2026-12-25-compare-fixed-subscription-reviews-b7929af36c.md]
issue: 'https://github.com/jfusco/the-office/issues/2324'
issues: ['https://github.com/jfusco/the-office/issues/2324']
---

# Compare fixed reviews before widening access

An arithmetic check cannot show whether review guidance saves operator work. The [manual comparison](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/subscription-review.md) changes one instruction across ten pairs of synthetic code reviews. Both approaches use the same guarded launch. The [grader](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/server/workers/subscription/review/grade.ts) sees the case and choice alone. The [offline report](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/scripts/model-launches/compare-reviews.ts) compares accuracy and intervention counts without granting permission.

[Isolated tests](https://github.com/JFusco/the-office/tree/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/tests/unit/workers/subscription/review) cover both clients, invalid replies and decisions with incomplete or unsafe evidence. Keep live results private. The [delivery and recovery policy](../topics/delivery-and-recovery.md) continues to own uncertain outcomes.
