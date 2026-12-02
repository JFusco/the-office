---
topics: [planning-and-learning]
plans: [2026-12-01-give-maintenance-retrospectives-a-project-session-lookup-2521c851f4.md]
issue: 'https://github.com/jfusco/the-office/issues/1019'
issues: ['https://github.com/jfusco/the-office/issues/1019']
---

# Project inventory for maintenance retrospectives

Harper's maintenance retrospectives used the display label as a ticket key. The sessions route rejected that request with HTTP 400. The assignment now requests the project's inventory with its original retrospective ID. The maintenance label stays in Harper's activity and retained records. The response describes a project inventory as context and records assignment ownership as unverified.

The isolated regression runs the scheduled Harper assignment with injected CLI events and calls the sessions route using the URL from the actual worker prompt. It covers a retained daily run, a historical weekly record, session exclusion under the original request ID, and exact-ticket ownership for a genuine ticket. [Assignment regression](../../tests/unit/knowledge/maintenance-retrospective.test.ts)
