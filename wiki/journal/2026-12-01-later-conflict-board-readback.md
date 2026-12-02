---
topics: [delivery-and-recovery]
plans: [2026-12-02-reconcile-a-landed-board-move-before-a-later-conflict-writer-cf0486c349.md]
issue: 'https://github.com/jfusco/the-office/issues/1012'
issues: ['https://github.com/jfusco/the-office/issues/1012']
---

# Read back a board move before a later conflict writer

Office [#1012](https://github.com/JFusco/the-office/issues/1012) covers a lost
response from the In progress board move on a published conflict update. The
original job can retain completed earlier base updates and still be waiting for
the board preflight of its current update. The scheduler binds reconciliation to
the exact stopped board attempt.

The receipt joins the historical writer chronology, the native PR and target
ref, and the independently read board field revision and Status event. The
original card is never moved again by that preflight. The next delivery claim
validates the saved evidence before work starts and moves any remaining card
only through its own Effect.

The offline regression uses the normal IT and scheduler entry points, a
persisted store and an injected provider. The live Brain job, PR and matching
outbox disposition require a separate read after deployment.
