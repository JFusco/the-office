---
topics: [delivery-and-recovery]
plans: [2026-11-29-github-issue-593-implementation-plan-60a5cbbd40.md]
issue: 'https://github.com/jfusco/the-office/issues/593'
issues: ['https://github.com/jfusco/the-office/issues/593']
---

# Human assignees in hands-off intake

Joe selected the configured board and its Ready and Backlog lanes as the intake signal for hands-off projects. Each new delivery retains the people who owned the issue at admission. This lets a project change its default without transferring an existing delivery. The Office chooses its GitHub writer independently.

An eligible unassigned issue receives an additive assignment recorded in Effects. The harness verifies the original human before admitting the issue. A returning poll reads back an uncertain assignment. Manual pickup keeps its configured human and status. See the [Office process](../../docs/office-process.md) and [assignment fixture](../../tests/unit/github/assign-unowned-issue.test.ts).
