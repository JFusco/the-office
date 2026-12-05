---
topics: [office-ui-and-telemetry]
issue: 'https://github.com/jfusco/the-office/issues/1332'
issues: ['https://github.com/jfusco/the-office/issues/1332']
---

# Browser coverage for project queues and Harper’s weekly report

The ticket timeline tests follow the PM queue through the project and then the category. They check the project’s queue count while a focused ticket moves into QA, and distinguish tickets with the same key across projects when one completes. Harper’s coverage test checks the fixture timestamp as it appears in Eastern time.

The five cases failed on main at `591a5779`. Each passed twice with the repaired assertions against the synthetic Office in Chromium.
