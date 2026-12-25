---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/recovery/owner-completion/explain-retirement.test.ts"]
source_tool: "codex"
source: "Office issue #2314"
topics: ["delivery-and-recovery"]
digest: "380eb295ae9adfaa82a4ee34e9210ca2f94b4ff9802de1b0f925cc506809e629"
---

# Explain closed delivery holds

Expose each local hold through explain-closed-job. Reuse the automatic and explicit checks, preserve the first refusal on ordinary paths and keep diagnostic output separate from confirmation.

Preserve existing holds and local work. Use isolated fixtures, review the scoped diff and require green checks before merge.
