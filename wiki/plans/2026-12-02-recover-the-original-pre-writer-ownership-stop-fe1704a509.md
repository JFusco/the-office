---
status: "implemented"
executed: true
evidence: ["JFusco/the-office#1062 and tests/unit/delivery/recovery/pre-writer-block/continuation.test.ts"]
source_tool: "Codex"
source: "Office #1062 implementation plan"
topics: ["delivery-and-recovery"]
digest: "fe1704a50929577d55269fbc52a543941f81a97d9f66955c45fabb672424be3a"
---

# Recover the original pre-writer ownership stop

1. Bind the completed board-preflight request and its retired scheduler claim to the unique later delivery claim enclosing the recorded ownership refusal. Require the original stopped-card episode, prior accepted steps, stable checkout, settled board moves and Effects, and no later writer.
2. Match the stopped issue Block Effect and the separate sibling PR Effect. Verify both indexed rows and full envelopes, including work, attempt, target and project. Require the sibling mutation echo, complete field revisions, stable PR and target, fresh ownership, and the ordered issue history.
3. Have Morgan bind one later recovery request to that episode. Use the existing stopped-card claim for the return. Recheck the returned issue, both revisions, the PR and ownership before reserving the original writer. Preserve prior QA, repair history and grants.
4. Restore the original stop and ticket-job decision on refusal, pre-writer process loss, a hold, or a competing same-job claim that prevents selection. Preserve the competing claim and spent episode. Reconcile any dispatched return by read-back.
5. Verify through the normal poll, scheduler, return and writer boundaries with an isolated on-disk store and injected providers. Check persisted job, request and derived outbox after reopening. Exercise wrong Effect envelopes, same-second human edits, stale authority, competing claims, interrupted return and restart.

The independent plan review ended unresolved at its two-pass limit. The coordinator accepted the two outstanding corrections, FIND-007 on the sibling Effect envelope and FIND-011 on competition before scheduler selection, and required their fixtures and independent implementation review. Production recovery of the original job remains with Morgan.
