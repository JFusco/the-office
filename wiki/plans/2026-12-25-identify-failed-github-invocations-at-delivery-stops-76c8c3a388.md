---
status: "implemented"
executed: true
evidence: ["tests/unit/github/failed-invocation.test.ts"]
source_tool: "codex"
source: "Office issue #2319"
topics: ["delivery-and-recovery"]
digest: "76c8c3a388955ef62f72619cb6a2ac0fd45ed691c5554d993d423a856c91a126"
---

# Identify failed GitHub invocations at delivery stops

Capture a redacted GitHub invocation on the original error in one delivery step. Retain the matching observation with the stop and any planned retry. Keep quota classification, write uncertainty and all recovery decisions independent.

Preserve existing holds and local work. Use isolated fixtures, review the scoped diff and require green checks before merge.
