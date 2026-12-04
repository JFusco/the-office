---
topics: [delivery-and-recovery]
plans: [2026-12-03-office-1219-recover-the-adopted-dependabot-tracker-76aac69361.md]
issue: 'https://github.com/JFusco/the-office/issues/1219'
issues: ['https://github.com/JFusco/the-office/issues/1219']
---

# Recover an adopted Dependabot tracker moved by Projects

The open [CMS change 239](https://github.com/JFusco/cms-field-vocabulary/pull/239) has a native closing link to tracker 240. The Office verified the exact issue card in In review at `15:22:31.776Z`. GitHub recorded that move at `15:22:33Z` and the Projects bot's move to In progress at `15:22:36Z`. The separate PR-card write finished later than the tracker write. Both provider events reported `wasAutomated: false`, and the latter had the Projects bot's exact account identity.

The first linked admission uses the original tracker and PR write receipts, current signed Dependabot commits, the sole native closing reference, and the exact active issue card and assignees. A bounded history read confirms the adjacent move and refuses conflicting evidence for that tracker. The scheduler uses ordinary linked delivery after the local ownership check. Once that tracker owns the PR, a later closing link cannot admit a second job. Pickup adds no provider writes.

The offline fixture preserves the observed CMS IDs and times. It also tests clock boundaries, another delivery owner, a truncated history, a human move, and repeated polling. These scenarios exercise the admission and its refusal paths using isolated data. [Office #1219](https://github.com/JFusco/the-office/issues/1219) · [CMS #240](https://github.com/JFusco/cms-field-vocabulary/issues/240)
