---
title: Ticket identity ratchet
date: 2026-12-05
topics: [delivery-and-recovery]
plans: [2026-12-05-ratchet-test-against-ticket-specific-identities-6124708a4d.md]
issue: 'https://github.com/jfusco/the-office/issues/1333'
issues: ['https://github.com/jfusco/the-office/issues/1333']
---

The process document already says not to add a ticket-specific process when a shared
mechanism can carry the task. Nothing enforced it. One-ticket recovery routes removed
on 2026-11-15 were followed by new ones within three weeks, and every ticket those
routes named was closed by 2026-12-05.

A unit test now pins the current state: UUID literals, literal ticket keys and
literal project-id comparisons in each `server/` file, the field count of
`TicketJob`, and the keys of `RESUME_ROUTES`. A count that rises fails the suite. A
count that falls passes, and the test names the pin to lower. Raising a pin is a
deliberate edit to `tests/unit/tooling/ticket-identity-pins.json`, visible in review.

The pins record what exists, not what is acceptable. Deleting a route lowers them.

Issue: [JFusco/the-office#1333](https://github.com/JFusco/the-office/issues/1333).
Each kind of addition was shown to fail before delivery; no runtime file changed.
