---
topics: [delivery-and-recovery]
plans: [2026-12-02-schedule-daily-checkpoints-only-for-projects-with-an-established-handler-b2de48d39c.md]
issue: 'https://github.com/jfusco/the-office/issues/1103'
issues: ['https://github.com/jfusco/the-office/issues/1103']
---

# Daily checkpoint admission

On December 2, UI Design Brain’s assignment listener also queued a daily maintenance checkpoint. The CMS handover check stopped it before a run started. The PM outbox then asked Morgan to follow up on work the project had never registered. [Office #1103](https://github.com/JFusco/the-office/issues/1103)

The coordinator now checks for a daily handler before applying the project’s calendar. Delivery-only projects still receive assignment polls. Opening their store clears any former next-due date. The tests cover repeated due dates, each established handler, a persisted PM alert and the CMS handover guard. [Scheduling fixtures](../../tests/unit/scheduling/daily-checkpoint-admission.test.ts)

Morgan retains read-back of the original checkpoint and its PM alert. The release owner coordinates activation.
