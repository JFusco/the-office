---
date: 2026-12-25
topics: [delivery-and-recovery]
plans: [2026-12-25-report-subscription-eligibility-offline-c327154ca6.md]
issue: 'https://github.com/jfusco/the-office/issues/2292'
issues: ['https://github.com/jfusco/the-office/issues/2292']
---

# Rehearse subscription reporting before changing dispatch

The [offline report](../../docs/subscription-report.md) now compares isolated adapter launches and separates requested settings, observed settings and account evidence. Actual subscription use remains unknown. [Case 20](../../tests/unit/telemetry/subscription/compatibility.test.ts) protects historical launch receipts across a restart. Reports confer no permission, and account and service checks remain separate decisions.
