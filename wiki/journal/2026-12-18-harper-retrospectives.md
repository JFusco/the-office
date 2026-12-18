---
topics: [planning-and-learning]
plans: [2026-12-18-harper-s-private-preview-from-isolated-retrospectives-89bf6931a3.md]
issue: 'https://github.com/jfusco/the-office/issues/2169'
issues: ['https://github.com/jfusco/the-office/issues/2169']
---

# Test Harper’s suggestions through retrospective acceptance

[Issue 2169](https://github.com/JFusco/the-office/issues/2169) replaces the [original preview’s](2026-12-18-harper-preview.md) static classification with accepted retrospective results in temporary stores. The sample runner supplies approved wording and simulated search results. A partial search leaves the example on hold. Even an exact evidence reference cannot verify a different claim.

The [Lessons preview](../topics/planning-and-learning.md) exercises the Office code that accepts reviews. The model, independent observations and Brain are simulated. This demonstrates how claims are handled and leaves the quality of real model suggestions and agent usefulness unmeasured.

Run the focused cases in `tests/unit/knowledge/harper-preview.test.ts` and the isolated browser test in `tests/browser/harper-preview.spec.ts`. The latter checks the six-project list, held and covered counts, feedback and mobile layout.
