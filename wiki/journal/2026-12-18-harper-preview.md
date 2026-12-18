---
topics: [planning-and-learning]
plans: [2026-12-18-harper-s-private-brain-suggestions-preview-412766a2d1.md]
issue: 'https://github.com/jfusco/the-office/issues/2141'
issues: ['https://github.com/jfusco/the-office/issues/2141']
---

# Review candidate Brain practices in a synthetic Office

[Issue 2141](https://github.com/JFusco/the-office/issues/2141) adds a separate fixture build to try the Lessons layout and reversible feedback before connecting real work. The filter identifies where the example originated. A proposed practice describes a check to try. A verified outcome describes only the observed behavior in that example.

The two evidence tests in `tests/unit/ui/harper-preview.test.ts` reject mismatched results and distinguish held or covered lookups. Run `env -u OFFICE_TEST_BASE_URL OFFICE_FIXTURE_DIST=.qa/harper OFFICE_FIXTURE_PORT=46272 pnpm test:browser tests/browser/harper-preview.spec.ts` after the [fixture build](../topics/planning-and-learning.md) to check filtering, feedback and phone layout. This change leaves real retrospectives, retrieval and publication alone.
