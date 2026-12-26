---
title: "Stage private Harper proposals"
topics: [planning-and-learning]
plans: [2026-12-26-stage-private-harper-proposals-b07dd46838.md]
issue: 'https://github.com/jfusco/the-office/issues/2426'
issues: ['https://github.com/jfusco/the-office/issues/2426']
---

# Stage private Harper proposals

[Issue 2426](https://github.com/JFusco/the-office/issues/2426) separates a project’s permission to preview suggestions from its permission to stage a reusable proposal. A newly accepted suggestion can leave a private reference only after the same project grant survives the review. The Office retains the reference and the preview in one transaction. No delivery worker, transfer or publication step runs here.

The [operator guide](../../docs/knowledge-loop.md#private-proposal-staging) lists the opt-in and limits. [Synthetic retrospective tests](../../tests/unit/knowledge/brain/harper-requests.test.ts) cover selection, stale permissions, duplicate prevention, queue capacity and rollback. They do not establish live suggestion quality.
