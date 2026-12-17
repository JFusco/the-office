---
topics: [scoped-work-results]
plans: [2026-12-15-preserve-separate-maintenance-incidents-in-work-results-1df1599367.md]
issue: 'https://github.com/jfusco/the-office/issues/1926'
issues: ['https://github.com/jfusco/the-office/issues/1926']
---

# Preserve incident identities through retries

Integrated the [scoped work results](../topics/scoped-work-results.md) projection with the current router and GitHub state. Preserved the existing investigation reports. Fixed an ambiguity that could disclose a previously hidden stop under a different incident when a retry named two checkpoints.

Disposable tests cover blocked and interrupted work, reverse history order, equal start times with and without explicit ancestry, a backdated retry and later dependent jobs. The read-only route marked ambiguous coverage incomplete and kept unrelated incidents visible. This evidence covers local fixtures only.
