---
topics: [delivery-and-recovery]
plans: [2026-11-29-admit-a-new-pr-metadata-handoff-after-a-completed-repair-bffb3527e3.md]
issue: 'https://github.com/jfusco/the-office/issues/820'
issues:
  [
    'https://github.com/jfusco/the-office/issues/820',
    'https://github.com/jfusco/the-office/issues/614',
  ]
---

# Recover a repeated PR metadata block

A completed metadata repair used to occupy the job's only handoff slot after a head change. A later readiness failure can now bind a new exact-head repair once the previous repair and publication have settled. The store saves the previous binding and the new attempt together. Its original Effect stays bound to the earlier attempt.

When the provider history cannot establish who last wrote a stale description, the delivery retains its decision park, operator edit, and fresh readiness review. Automated attribution after an earlier PATCH remains tracked in #614. The CI metadata ownership rules continue to apply.

[Delivery regressions](../../tests/unit/delivery/publication/metadata-flow.test.ts) cover the new handoff across a store reopen, an incomplete earlier repair, and the operator edit and resume route.
