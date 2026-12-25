---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/intake/dependabot/alert-scan-health.test.ts"]
source_tool: "codex"
source: "Office issue #2326"
topics: ["delivery-and-recovery"]
digest: "08a6f43ac034cd0f5c94e2c9f9d12269168b67667572d86bd18d1952df13d699"
---

# Report Dependabot alert scan health

Expose process-local scan attempts, failed read phases, limited polls, the last complete classification counts and interval eligibility in the full health response. Reuse existing intake decisions and keep the projection passive.

Preserve existing holds and local work. Use isolated fixtures, review the scoped diff and require green checks before merge.
