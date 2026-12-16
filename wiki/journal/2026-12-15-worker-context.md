---
topics: [session-evidence]
plans: [2026-12-15-reduce-repeated-context-without-losing-decisions-d6e5076030.md]
issue: 'https://github.com/jfusco/the-office/issues/2016'
issues: ['https://github.com/jfusco/the-office/issues/2016']
---

# What a fresh worker needs

[Issue 2016](https://github.com/JFusco/the-office/issues/2016) covers the case where recent chatter displaces an earlier instruction or a tool result cuts off halfway through a record.

The [assignment](../../server/workers/worker-runtime.ts) states its effective time limits and includes the project once. The [Git delivery guide](../../docs/git-delivery.md) carries issue labels and interactive steps. The working agreement retains the boundary between a worker and the harness.

The [Jira stage](../../server/jira-azure/prompts/jira-stage.ts), [GitHub conversation](../../server/github/github-context.ts) and [feature planning prompts](../../server/features/discovery-prompts.ts) preserve decisions independently of recent routine updates. [Investigation recovery](../../server/overlord/investigation/session.ts) distinguishes a tool request from its recorded outcome. Oversized results have scoped references. The original claim, evidence and release still determine what the investigator can read.

See [session evidence and ownership](../topics/session-evidence.md).
