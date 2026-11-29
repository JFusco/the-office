---
topics: [releases-and-incidents]
plans: [2026-11-28-phase-8-source-bound-stale-state-settlement-for-781-8be1a21852.md]
issue: 'https://github.com/jfusco/the-office/issues/781'
issues:
  [
    'https://github.com/jfusco/the-office/issues/781',
    'https://github.com/jfusco/the-office/issues/690',
  ]
---

# Overseer phase 8: source-bound stale-state settlement

Phase 8 ([issue #781](https://github.com/JFusco/the-office/issues/781)) adds the path by which the Overseer could close a stale alert source. A stale incident's work is not stopped by a defect: a later, verified record already made the alert moot. Settling it changes no code. The Office closes the source under one of three local operations it already had, and the incident becomes `housekept`.

It ships disabled. The settlement routes answer 403 before reading anything, and the gate is closed by its type. No runner pass calls the proposal stage, and no live timer runs the lapse. Joe's coordinator authorized synthetic-only work in parallel with phase 7 ([#690](https://github.com/JFusco/the-office/issues/690)), and opening the gate is a separate go-ahead.

What it adds:

- **Three mappings, nothing else.**
  - `supersede-slack-delivery` covers a standalone uncertain Slack delivery whose one newer confirmed replacement was explicitly requested for it (`slackReplacement.originalDeliveryId`).
  - `reconcile-conversation` covers a failed human message with one later answered retry and one certain reply.
  - `retire-incomplete-history` covers an exact record retire-history accepts.

  A shared ticket or pull request is not a Slack binding; Joe's coordinator chose that rule (option A) during plan review.
- **Office-validated, incident-bound receipts.** Before writing, the Office observes every project afresh, records nothing, and recomputes each record. It checks every project before the first write, then commits one project at a time and reads every mapping back. It records the ledger event only after the covered sources clear. Every settled record carries the Overseer actor, the incident, the event and the digest of the whole proposal. Retirement text and the health panel name the Overseer and the incident, never Joe.
- **Recovery without resending.** Receipts in project stores show what an unfinished settlement committed. Another event for the incident is refused meanwhile, and the identical proposal finishes it or reports a partial result.
- **A narrow corroboration exception.** Only an agreed stale-state pair, with the Office's reading offering that exact standalone Slack stop, lets the delivery's own uncertainty stand aside. Everything else keeps its block.
- **Lapse.** A housekept incident returns to `observed` when the cause stops work again or a settled source no longer holds.

Plan review [run `42ec88f1`](../plans/2026-11-28-phase-8-source-bound-stale-state-settlement-for-781-8be1a21852.md) accepted 24 findings, all passed on recheck. It ended unresolved at its refinement limit on FIND-025, a suggestion to restore one test: a still-valid proof refuses replacement. That test is in the plan's addendum and in `tests/unit/incidents/settle-stale-state.test.ts`. A focused follow-up (`9158c49e`) stopped in research when the worktree changed after its snapshot, and gave no verdict. The independent implementation review verified FIND-025 instead, as the parent's disposition records.

Joe authorized co-implementation for the fixes. Codex reviewed the frozen candidate (`97abf25d`, kept as review run `f509e8e2`) and found five gaps. Codex wrote one fix: completeness checks on the final success proof. Claude wrote the other four:

- a precise FIND-025 test;
- Slack guards on the replacement's request and on an IT case being worked;
- strictly newer replacements for the Overseer;
- each project's admission read again inside its own transaction.

One focused independent recheck, run `c290ca1b`, found that all six items held. It accepted one further blocker, FIND-003: an observation recorded between two project commits must refuse the later project. Claude, its owner, fixed it with a regression that fails without the fix. Two coverage suggestions were rejected.

[Issue #781](https://github.com/JFusco/the-office/issues/781) · [Overseer, Settling stale state](../../docs/overseer.md#settling-stale-state) · [Office process, Stale-state settlement](../../docs/office-process.md#incident-ledger)
