---
topics: [delivery-and-recovery]
plans: [2026-12-02-project-writer-restart-dispositions-in-the-pm-queue-and-outbox-6a88d188ec.md]
issue: 'https://github.com/jfusco/the-office/issues/980'
issues: ['https://github.com/jfusco/the-office/issues/980']
---

# Writer restart and account wait in the PM queue and outbox

Accessibility #69 reached its ordinary six-hour restart deadline with zero attempts spent and incomplete ownership evidence. Accessibility #70 was queued for a writer route check. Their PM and outbox entries now explain the different next steps.

A queued wait uses the current project-qualified scheduler decision and check time. The outbox lists it with the team. Alex retains writer ownership and Morgan tracks the Office check. The operator owns changes to route authority.

A stopped writer shows the original stop, the remaining or expired ordinary window, and current evidence limits. A verified repair release requires the matching grant and exact admission receipt. Incomplete ownership, original-run evidence, provider state and publication checks can still require read-back. Morgan owns reconciliation of the original delivery. The operator decides any separate recovery when authority remains unresolved.

The [isolated delivery tests](../../tests/unit/scheduling/delivery-team-queue.test.ts) exercise the PM snapshot and messages endpoint. The [restart tests](../../tests/unit/delivery/attempts/writer-recovery-view.test.ts) cover elapsed time, retained quota evidence, and exact-run funding. The [browser fixture](../../tests/browser/writer-recovery.spec.ts) checks the displayed next actions and reply controls.
