---
title: "Measure assignment poll timing and refresh cadence"
date: 2026-11-30
topics: [office-ui-and-telemetry]
plans: [2026-11-29-jfusco-the-office-656-recurring-github-polling-cost-2230338aa6.md]
issue: 'https://github.com/jfusco/the-office/issues/900'
issues: ['https://github.com/jfusco/the-office/issues/900']
---

The first A0 delivery measured board points. The next question is how much discovery time a project spends queued, reading issues and board pages, or finishing a poll after that read. [Delivery #900](https://github.com/JFusco/the-office/issues/900) records these phases in process memory. The existing timer supplies the active or idle refresh class, and health reports the minutes spent in each class during its observation window.

The ledger retains the previous observation needed to measure a gap across the hour boundary. A restart marks coverage partial. [Parent #656](https://github.com/JFusco/the-office/issues/656) retains the comparable observation hour after deployment and the decision on any polling reduction.
