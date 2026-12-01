---
topics: [delivery-and-recovery]
plans: [2026-12-01-advisory-findings-in-pr-metadata-repair-admission-59dd8a58a5.md]
issue: 'https://github.com/jfusco/the-office/issues/501'
issues: ['https://github.com/jfusco/the-office/issues/501']
---

# A carried review note can accompany a PR metadata repair

After a head change, a Lead readiness review could carry a nonblocking note from the previous head alongside `pr-metadata`. The extra open finding prevented the harness from checking whether the repository's linter rejected the PR title or body.

New worker results record a boolean on each finding. The content check can run with marked review notes, including a note that passing QA carried on the reviewed head. QA findings and pending repair work stay protected. The test records both the rejected-lint takeover and the human handoff when the repository accepts the content. [Office issue 501](https://github.com/JFusco/the-office/issues/501)
