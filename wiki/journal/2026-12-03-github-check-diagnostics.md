---
title: GitHub check and inventory diagnostics
topics: [delivery-and-recovery]
plans: [2026-12-03-explain-failed-github-checks-and-pr-inventory-errors-9c431966b3.md]
issue: 'https://github.com/jfusco/the-office/issues/1232'
issues: ['https://github.com/jfusco/the-office/issues/1232']
---

# GitHub check and inventory diagnostics

Accessibility [GH-91](https://github.com/JFusco/accessibility-standards/issues/91) was blocked on [accessibility-standards#90](https://github.com/JFusco/accessibility-standards/pull/90) at `06c26b54ac1a5814030bab216303361b28025bdc`. Quality failed during dependency installation. pnpm 11.29.0 rejected `ui-design-brain@1.18.10`, published December 3 at 3:45:31 p.m. Eastern. The package first met the observed 24-hour age rule on December 4 at 3:45:31 p.m. Eastern. GitHub still had failed checks, including commitlint under the existing execution selection. [Quality job](https://github.com/JFusco/accessibility-standards/actions/runs/47200082231/job/144588985863)

Ordinary PR observation can explain one qualified bot's current failed Quality job using the exact head, job, run and attempt. The Office uses bounded read-only evidence and defers supplemental reads for the rest of a poll when it encounters a core quota hold. The merge preflight still relies on the existing check verdict.

The review superseded the archived plan's fallback for optional policy errors. A verified install log still supplies the package, publication time and observed cutoff when eligibility is uncertain.

The incident fixture uses the exact Quality workflow from the Accessibility pull request at the observed head. The Actions job recorded a successful checkout and conditional Corepack setup, and marked lightweight verification as skipped. The age calculation uses those execution records together with the checked-in policy and log cutoff.

The Office also recorded an inconsistent open PR count on December 3 at 4:32:44 p.m. Eastern. The next normal poll published a coherent inventory at 4:34:04 p.m. The Outbox now keeps the original reason and asks the operator to wait for the normal poll while the last verified snapshot remains available. [Office #1232](https://github.com/JFusco/the-office/issues/1232)

Joe authorized fix 4 to proceed in parallel with the other audit lanes after the plan review. This delivery is tracked under Office #1232.
