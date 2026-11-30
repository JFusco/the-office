---
topics: [delivery-and-recovery]
plans: [2026-11-30-continue-a-recovered-draft-after-github-refreshes-its-pr-base-7d4fa9fb90.md]
issue: 'https://github.com/jfusco/the-office/issues/882'
issues: ['https://github.com/jfusco/the-office/issues/882']
---

# Continue a published draft after a base refresh

CMS PR #192 accepted the reviewed head in one verified push. GitHub then reported the PR base as the target used in the reviewed merge. Office still expected the opening base snapshot and stopped before moving the issue card to In review.

Office #882 lets the recovered draft accept either observation after it verifies the original push. The configured target and published branch still have to point at their authorized commits. An operator can bind the historical failure to a corrective release while preserving the original push, source review and returned card revision.

The final issue-card move uses its original Effect. After an uncertain response the receipt's mutation identity and field revision must agree with GitHub before Office can credit that move. Later human edits leave the job held. PR preparation and the lead's readiness verdict follow the ordinary stages.
