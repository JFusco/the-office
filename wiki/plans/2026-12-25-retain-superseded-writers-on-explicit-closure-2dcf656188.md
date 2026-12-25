---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/recovery/owner-completion/superseded-writer.test.ts"]
source_tool: "codex"
source: "Office issue #2350"
topics: ["delivery-and-recovery"]
digest: "2dcf656188865bc0382f50b931ca48c182b6802798d6f3a42f7156483993993f"
---

# Retain superseded writers on explicit closure

Add superseded-writer as a deliberate resolution on both reads. Verify the sole failed worker with its retired claim and sealed result. Bind one queued, never claimed stopped-card request and reject other owners, routed cards and unsettled effects.

Preserve existing holds and local work. Use isolated fixtures, review the scoped diff and require green checks before merge.
