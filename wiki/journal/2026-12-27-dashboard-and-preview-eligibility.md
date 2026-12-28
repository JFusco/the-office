---
topics: [planning-and-learning]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/2474'
pr: 'https://github.com/jfusco/the-office/pull/2475'
issues: ['https://github.com/jfusco/the-office/issues/2474']
---

# Dashboard and preview eligibility

When a project leaves the board, check the [dashboard bindings](../../server/delivery/intake/dependency-bots/dashboard-identity.ts)
and [preview eligibility](../../server/knowledge/preview-store.ts) as well as the project registration.
The Lessons screen should describe what the team learned from accepted work.
Privacy checks still apply to historical inputs.

[Journal replay](../../tests/unit/tooling/journal-replay.test.ts) skips withdrawn entries for this repository.
A matching pull request number in another repository still receives its own journal.
