---
status: "implemented"
executed: true
evidence: ["tests/unit/maintenance/source-comparison.test.ts"]
source_tool: "codex"
source: "Office #1060 and #979"
topics: ["delivery-and-recovery"]
digest: "f97fb63cee80b44f9476b13907590d58809ae206f2df00f40c019a8ceeeb3c05"
---

# Preserve UTF-8 in observed accessibility passages

- Reproduce the digest failure through the existing captured-passage reader with a synthetic document and a forced split within a Unicode scalar on stdout.
- Decode text stdout with one streaming UTF-8 decoder per command. Preserve binary output, output bounds, and the existing passage verifier.
- Verify the exact observed text and locator bounds. A missing reviewed side must retain its baseline digest and missing-evidence identity.
- Run independent implementation review, focused tests, type checking, and the hosted full Office gate. Use a scoped closing reference and keep Office #979 open.

Skip independent plan review because this reversible transport repair follows the existing streaming UTF-8 pattern and preserves the evidence and delivery policies.
