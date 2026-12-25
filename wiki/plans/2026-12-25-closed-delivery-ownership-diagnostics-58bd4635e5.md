---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/recovery/owner-completion/decision.test.ts"]
source_tool: "codex"
source: "Office issue #2308"
topics: ["session-evidence"]
digest: "58bd4635e521a8cd20a0af6a78eb6a60aba0b8cdae2383beeb3c1ce564f6013b"
---

# Closed delivery ownership diagnostics

Remove the issue URL from the closed-job preview, keep the canonical closure in the proof and receipt, and expose match reasons and fresh missing process IDs through a minimal local diagnostic view. Cover tool output, competing matches and stale coverage.

Preserve existing holds and local work. Use isolated fixtures, review the scoped diff and require green checks before merge.
