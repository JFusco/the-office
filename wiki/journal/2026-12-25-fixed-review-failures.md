---
topics: [delivery-and-recovery]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/2340'
issues: ['https://github.com/jfusco/the-office/issues/2340']
---

# Distinguish failed review checks

A completed native turn can still fail the review response contract. The old selection label combined the JSON format, request code and choice checks. The [fixed prompts](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/server/workers/subscription/review/cases.ts) now present four complete alternatives. The [verifier](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/server/workers/subscription/review/selection.ts) identifies the failed check without retaining any rejected text.

[Tests for both clients](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/tests/unit/workers/subscription/review/selection.test.ts) exercise the same hold for all three failures. The [operator guide](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/subscription-review.md) keeps an incomplete comparison separate from any newly approved one.
