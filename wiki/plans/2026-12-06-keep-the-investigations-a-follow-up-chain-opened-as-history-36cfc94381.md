---
status: "implemented"
executed: true
evidence: ["tests/unit/it/investigations/follow-up-source-resolution.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1362"
topics: ["releases-and-incidents"]
digest: "36cfc943813fc417489cabd6f552245452cc27b9fe4e020425cbd3f2ce4c8372"
---

# Keep the investigations a follow-up chain opened as history

## Problem

A failed follow-up about an IT investigation no longer opens another investigation, but the ones a
chain had already opened stayed blocked. Their source is a failed follow-up run that nothing
reruns, so no resolution rule could fit. Each counted as a follow-up for Morgan, which kept the IT
specialist at "needs attention", and each had a learning batch waiting for a retrospective.

Every chain investigation carries the ticket of the stop that started the chain, so the
finished-work rule closes the whole chain when that ticket's work finishes. That closure changed
each follow-up record, and the change was captured as learning.

## Change

1. `server/it/investigations/follow-up-source-resolution.ts`: an investigation whose source is a
   failed run of Harper's follow-up about an investigation resolves as history. One with a proposed
   Office fix stays with Morgan.
2. `server/it/investigations/ledger.ts`: the rule joins `investigationResolution` after the others.
   Such an investigation records no lesson and its pending learning batch is dropped, whichever
   rule closed it.
3. `server/knowledge/blocker-followups.ts`: the follow-up record's change teaches nothing.
4. `docs/office-process.md`: the rule.

## Not in this change

- The investigation at the head of a chain.
- Retrospectives that already ran on chain investigations.
- Learning captured when an ordinary investigation closes because its work finished.

## Verification

- `tests/unit/it/investigations/follow-up-source-resolution.test.ts` covers the rule, the head of
  the chain, a proposed Office fix, the ledger's single closure, the dropped batch, and a chain
  investigation the finished-work rule closes.
- Live: the blocked chain investigations in the stores resolve on the first pass after release.
