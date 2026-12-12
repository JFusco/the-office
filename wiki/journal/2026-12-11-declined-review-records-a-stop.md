---
title: A declined technical review records a stop
date: 2026-12-11
topics: [delivery-and-recovery]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/1590'
issues: ['https://github.com/jfusco/the-office/issues/1590']
---

The harness can decline a technical review, for example when a required input has no owner or a
GitHub instruction read-back is unavailable. It then blocked the job but recorded no `job.stop`.
The card-return rule in `server/delivery/parking/requeue-returned.ts` compares a card's placement
time to `job.stop.at`, and it leaves a stop with no time to an operator. So moving the card back to
In review did nothing after any decline, even a transient one. The only way out was a Backlog
retirement and a fresh placement, which threw the candidate away. This happened on 2026-12-11 with a
`required-input-unowned:writer-evidence-3` decline.

## What changed

- When a review decision leaves the job blocked, `decide-review.ts` now records the shared stop
  shape through `server/delivery/pipeline/technical-review/decline-stop.ts`. The stop is classified
  by `stopReason` from the job's detail, the same way the review's own refusal in `run-review.ts`
  is classified.
- The stop is dated at the decision time, which is also the job's `updatedAt`. Stopped-card
  identity and the incident episode are therefore the same as before the stop existed.
- A decision that queues or parks the job records no stop.
- No `TicketJob` field, resume route, recovery route or operator command was added.

## Why the existing card return and not a new route

The card return already reruns a stopped candidate review once per placement, and it already
refuses a review with an uncertain effect. The decline lacked only the stop time that the rule
orders a placement against. With that time recorded, a return placed after the decline reruns the
review, and the lane the card was already in does not count.

## Stop readers checked

Stopped-card scheduling, incident observation (`stoppedRecord`, `expectedWait`), writer restart
and retry binding read the same thing for an ordinary decline as they read before. Writer restart
does not cover review stages. A decline while the Office is paused records a paused stop, as the
review refusal does. The general stopped-card move leaves that stop alone, and a deliberate card
return still works after resume.

## Evidence

`tests/unit/delivery/pipeline/technical-review/decline-stop.test.ts` covers:

- the stop's shape and time;
- no stop when the decision queues the job;
- a card return placed after the decline, which requeues the job, and one placed before it, which
  does not;
- refusal of a return when a write is unconfirmed;
- parity for each stop reader;
- the paused case.

`run-review.test.ts` asserts the stop through the actual decision path.

Issue: [JFusco/the-office#1590](https://github.com/JFusco/the-office/issues/1590). Related:
[JFusco/the-office#1582](https://github.com/JFusco/the-office/issues/1582) fixed the evidence-folder
cause of the decline seen live.
