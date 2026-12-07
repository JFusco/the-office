---
title: A failed hand-off is kept as history once its follow-up has moved on
date: 2026-12-06
topics: [releases-and-incidents]
plans: [2026-12-06-keep-an-investigation-of-a-failed-harper-hand-off-as-history-once-its-fo-fc14c17f9e.md]
issue: 'https://github.com/jfusco/the-office/issues/1380'
issues: ['https://github.com/jfusco/the-office/issues/1380']
---

One investigation had kept the IT status of a project at "needs attention" for eleven days. Harper
had sent Morgan a read-only hand-off about a recovery that needed a person. The hand-off's run timed
out, the timeout was investigated, and the investigation ended blocked with no cause found. Nine
minutes later the recovery's owner resolved it.

Nothing could settle the investigation after that. A failed read is settled by a later completed
run under the same request id, and Harper gives every hand-off a new id, so that later run never
comes. A failed hand-off about an investigation already had a rule that keeps it as history. A
failed hand-off about anything else had none.

The new rule reads saved facts only: the run is bound to a follow-up, the follow-up needed input as
the run ended, and it recorded a change away from needing input afterwards. The first such change is
the receipt. A follow-up's history only grows, so the receipt holds if the follow-up later needs
input again. The closure is kept as history, says so in its own words, and records no lesson. An
investigation with a proposed Office fix stays with Morgan.

The plan assumed Harper sends a hand-off only while a follow-up needs input. The implementation
review showed that is true for recoveries and not for tickets, maintenance runs or messages, which
get a hand-off while merely unresolved. For those a reworded stop would have closed the
investigation with the stop still open. The rule therefore checks what the follow-up needed when the
run ended instead of assuming it.

The review's own repair went further than the fix needs: it reordered Harper's reconcile so that
sources are read before investigations, and it special-cased a source that is no longer retained.
Neither shipped. Reading the change one pass later loses nothing, since the queued retrospective was
claimable for the whole time the investigation sat blocked. A source that is gone counts as moved
on, for every kind of follow-up.

The rule is read last. Seven earlier failed hand-offs of the same kind were already settled because
their provider recovered, and they keep those receipts.

Found on the way and not changed here: an investigation of a leftover helper process that is closed
because its ticket finished flips back to blocked on the next pass and closes again on the one
after, because that rule does not hold once the investigation reads as resolved.

Issue: [JFusco/the-office#1380](https://github.com/JFusco/the-office/issues/1380).
