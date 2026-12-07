---
title: A board cost write that never landed is written once more
date: 2026-12-07
topics: [office-ui-and-telemetry, delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1399'
issues: ['https://github.com/jfusco/the-office/issues/1399']
---

The harness simplification plan left six items. Re-reading them against the code and the running
Office showed that only one had a live subject: two board cost entries had been `uncertain` for
three and seven days. The Office read each back every five minutes, found the board still at the
cost from before the write, and saved the same note again. Nothing but an operator `abandon`
could end it.

The cost field holds an absolute total, as board hours do. Hours were already allowed one fresh
write after a confirmed miss. Cost had been given the general never-resend rule instead.

`readBackCost` now keeps the number it read. When the write is not verified and the board still
shows the value the intent recorded as `expectedState.previous`, it calls the existing
`settleNotLanded`: ten minutes from dispatch, one resend per base, a second miss stays with a
person. The base is the ticket, so the allowance is one resend per ticket across every revision.
That is stricter than hours, which allow one per miss; a per-revision allowance has no bound,
because new work can mint a revision between two misses.

On a confirmed miss the entry returns to `pending` with the next attempt number and the same
revision, and the attempted value is saved as `abandonedUsd` on the baseline. That is the
transition the operator's `abandon` already applied, minus the revision bump: the total is the
same, so only the attempt is new. `publishCost` already recognises `abandonedUsd` as the
Office's own write, so a first write that lands late is adopted, and corrected if a newer total
was posted meanwhile, instead of blocking as an outside edit. An effect already recorded as not
landed when the entry was not yet queued (a stop between the two saves) is finished the same way
on the next read-back.

Any other board value, a failed read and an intent with no recorded earlier value stay
`uncertain`, with wording that says which case it is.

Three limits keep a false miss from spending the one allowance. Only a read that started after
the ten minutes counts, because a reply that arrives late was sampled early. An empty field
counts only when it is still the field the write named; a removed or replaced field reads as
empty too. And `abandonedUsd` is given up only when the board shows it and it differs from the
value the Office last verified: after a resend of the same total verifies, the board showing
that total says nothing about the first write, which may still land over a newer one.

No field, route or operator command was added. Joe's `abandon` keeps its own outcome: its
preliminary read only verifies a landed write and never triggers the automatic resend, so the
decision still yields a new revision and does not spend the allowance. `accept-board` is
unchanged.

## What was left out

The same plan had proposed letting board lane moves be sent again. That half was dropped. A
lane write has no recorded earlier lane, a card at its old lane cannot be told from one a person
moved back, and the existing recoveries had handled both misses on record. Lanes keep the
never-resend rule.

## Known limit

A first write that lands more than ten minutes late, on a ticket that never publishes again,
leaves the older total on the board. The operator `abandon` path has the same limit. Because
`abandonedUsd` is kept until a late landing is seen, a person who sets the field to exactly
that value is taken for the Office's late write.

## Review

The design went to two other models before the code was final. One pointed out the late landing
after a newer total. Both confirmed there is no import rule against `server/telemetry/` using
the helper in `server/delivery/harness/`, and that the ticket prefix cannot match another
ticket's effects (`tests/unit/store/like-prefix.test.ts`).

The implementation review then found what the first tests had missed: the read sampled before
the deadline, the verified resend erasing the record of the first value, the replaced field,
a card check that ran after the baseline was already changed, the resent attempt inheriting the
first attempt's read-back time, and `abandon` being pre-empted by the automatic resend. Each
has a test. The last one needed Joe's decision, because it changed what an operator command
does.

## Files

- `server/telemetry/cost-readback.ts`
- `server/telemetry/cost-ledger.ts`
- `server/telemetry/reconcile-cost.ts`
- `tests/unit/telemetry/cost-publication.test.ts`
- `AGENTS.md`
- `docs/office-process.md`
