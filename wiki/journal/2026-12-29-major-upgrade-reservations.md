---
topics: [delivery-and-recovery]
plans: [2026-12-29-office-reliability-pr-roadmap-3e3106be3f.md]
issue: 'https://github.com/jfusco/the-office/issues/2530'
issues: ['https://github.com/jfusco/the-office/issues/2530']
---

# Why the next major upgrade is waiting

A cancelled or missing delivery job can leave the original adoption in charge of the queue. The Outbox now keeps that wait visible alongside any existing stop. Only a real owner decision counts as a request. The first change in the [approved roadmap](../plans/2026-12-29-office-reliability-pr-roadmap-3e3106be3f.md) leaves admission and settlement untouched.

The isolated cases in `tests/unit/delivery/intake/dependency-bots/major-reservation.test.ts` cover a restart, changing evidence, a missing job and a stopped delivery after withdrawal.
