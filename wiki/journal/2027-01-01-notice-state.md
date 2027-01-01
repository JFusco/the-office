---
topics: [context-wiki-and-ci]
plans: [2027-01-01-keep-notice-state-independent-of-sending-ad01bb685b.md]
issue: 'https://github.com/jfusco/the-office/issues/2719'
issues: ['https://github.com/jfusco/the-office/issues/2719']
---

# One owner for saved notices

[Issue 2719](https://github.com/JFusco/the-office/issues/2719) started with
two identical initializers for the same project settings. If they diverged,
configuring a channel first could give a different result from configuring
a person first. Slack and the scheduler also loaded the notification sender
just to apply a saved confirmation.

[Notice state](../../server/conversations/notice-state.ts) now owns the
defaults and the transition from a matching confirmed delivery to a sent
notice. Only setup creates state. Reconciliation leaves missing state
absent. Slack still verifies the delivery before calling this rule. The
scheduler calls it only on active ticks. Neither the send path nor the
rules for retries, permissions and replacement messages changed.

Opus 5.6 and Fable 5.2 reviewed the [plan](../plans/2027-01-01-keep-notice-state-independent-of-sending-ad01bb685b.md)
before implementation. Both asked for explicit consumer checks. The merge
observer and assignment poll still get the same initializer through
`notifications.ts` alongside the queue operation. The two reconciliation
callers use the state module directly.

## Checks

- The [state tests](../../tests/unit/conversations/notice-state.test.ts)
  and [tick tests](../../tests/unit/scheduling/coordination.test.ts)
  first passed through the old exports. They cover both setup orders,
  missing state, legacy merge notices, goal and maintenance entries,
  exact delivery matching, one event across repeated calls and inactive ticks.
- The [Slack reread test](../../tests/unit/conversations/slack/reread-uncertain.test.ts)
  checked the saved notice, receipt and outbox with one read and zero sends.
- The final local run passed 398 tests in 39 files, TypeScript and the
  architecture check. Compared with `cca79b83`, the state module has no
  runtime imports and the static graph has no return path from Slack to the
  sender. Project, worker and scheduling groups retained their membership.

[The wider organization review](https://github.com/JFusco/the-office/issues/2720)
records other findings independently.
