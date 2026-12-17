---
status: "implemented"
executed: true
evidence: ["server/delivery/candidate/retired-checkout.ts"]
source_tool: "codex"
source: "JFusco/the-office/issues/1930"
topics: ["checkout-cleanup"]
digest: "b665aee3cd8e039a050133965e43bb4bd4ed910e60d97b3ad74e9e6d30cc8ac2"
---

# Clean up retired Office checkouts

1. Match local candidates to project records, branch tips and active work. Keep unpublished commits and durable evidence.
2. Schedule guarded cleanup after owner closure and retain unmerged branches at retirement. Protect fresh pickups from name collisions.
3. Scope Git removal and background disposal to the verified checkout. Remove empty worktree parent directories.
4. Separate disposable scratch and screenshots from evidence. Test interruption, repeated polls and preservation cases.
