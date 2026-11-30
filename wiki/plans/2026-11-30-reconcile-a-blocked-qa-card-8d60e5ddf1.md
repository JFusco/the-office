---
status: "implemented"
executed: true
evidence: ["server/delivery/recovery/qa-case/retry-lane-readback.ts"]
source_tool: "Codex"
source: "JFusco/the-office#936"
topics: ["delivery-and-recovery"]
digest: "8d60e5ddf105bb6703eaa21f6955c5ac8c01b1aa32a99b0bb592cf230625e5ea"
---

# Reconcile an Office-owned blocked QA card

1. Resolve the configured Status field and its unique blocking option during the original
   QA case read-back. Compare the IDs and original receipt revision on every provider read.
2. Reuse a proved pre-worker lane refusal on the same original request and selection.
   Preserve the retired claim and stop, checking for prior Riley work and request Effects.
3. Exercise both lane names, ambiguous or changed board identity, claim and selection
   mismatch, and restart with both historical and new reservations.
