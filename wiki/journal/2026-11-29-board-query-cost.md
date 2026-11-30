---
title: "Count project board query points"
date: 2026-11-29
topics: [office-ui-and-telemetry]
plans: [2026-11-29-jfusco-the-office-656-recurring-github-polling-cost-2230338aa6.md]
issue: 'https://github.com/jfusco/the-office/issues/853'
issues: ['https://github.com/jfusco/the-office/issues/853']
---

The November 26 baseline on release `20c8536` recorded 261 monitor board pages and 227 assignment board pages. The queries omitted the point cost on all 488 pages. The PR inventory separately reported 145 points across 145 root pages. [Measured hour](https://github.com/JFusco/the-office/issues/656#issuecomment-7198303898)

[Delivery #853](https://github.com/JFusco/the-office/issues/853) adds the cost selection to each existing board query. The metered runner counts reported points on successes and errors. The process-local ledger retains its unknown-cost counter when GitHub omits a usable value. The [fixture](../../tests/unit/github/board-query-cost.test.ts) covers pagination, an error, and missing or malformed costs.

[Parent issue #656](https://github.com/JFusco/the-office/issues/656) retains poll timing, cadence-class coverage, merge-notice outcomes and a comparable post-deployment observation hour. The board query change supplies accounting for that work. Savings and the ten-project projection still require separate evidence.
