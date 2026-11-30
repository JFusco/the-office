---
status: "implemented"
executed: true
evidence: ["server/delivery/recovery/qa-case/reconcile.ts"]
source_tool: "Codex"
source: "JFusco/the-office#905"
topics: ["delivery-and-recovery"]
digest: "c89730e25b01f836cc32e518103eb851e81c2d5e466ea5bb5b97e03e814e713b"
---

# Attest a saved QA comparison

1. Bind the original completed Riley validation, the refused job, its worker and claim,
   and the operator's separately measured report and artifact hashes.
2. Isolate one actual direct-parent negative control and two current-head check logs.
   Run the original QA gates on the complete report, projecting the control out of one
   acceptance check only after verifying the raw refusal.
3. Reserve a single read-only Riley worker. Require an explicit per-artifact verdict
   and bind it to the precise current provider, checkout, human and repair context.
4. Settle the reader, request and original job together. Preserve every verdict, prior
   receipt and counter, and exercise repeat, restart, missing proof and changed evidence
   in an isolated store.
