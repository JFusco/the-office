---
topics: [delivery-and-recovery]
plans: [2026-11-29-github-issue-593-implementation-plan-60a5cbbd40.md, 2026-11-30-issue-593-current-main-integration-dd7d774c25.md]
issue: 'https://github.com/jfusco/the-office/issues/593'
issues: ['https://github.com/jfusco/the-office/issues/593']
---

# Human assignees in hands-off intake

Joe selected the configured board and its Ready and Backlog lanes as the intake signal for hands-off projects. Each new delivery retains the people who owned the issue at admission. This lets a project change its default without transferring an existing delivery. The Office chooses its GitHub writer independently.

An eligible unassigned issue receives an additive assignment recorded in Effects. The harness verifies the original human before admitting the issue. A returning poll reads back an uncertain assignment. Manual pickup keeps its configured human and status. See the [Office process](../../docs/office-process.md) and [assignment fixture](../../tests/unit/github/assign-unowned-issue.test.ts).

Joe approved integration on current main ahead of the future deterministic maintenance publishers in [PR 772](https://github.com/JFusco/the-office/pull/772). Current CMS proposals and Brain blocker follow-ups retain their original worker routes and use the harness to verify assignment. A recovered draft checks the saved owners between push and board handoff. The owner of PR 772 accepted the remaining CMS and Brain publisher integration and its historical Effect verification. Jira account selection remains a follow-up.
