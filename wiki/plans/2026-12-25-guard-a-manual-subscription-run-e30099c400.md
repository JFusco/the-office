---
status: "implemented"
executed: true
evidence: ["server/workers/subscription/admit.ts"]
source_tool: "repository"
source: "Office manual subscription guard, Phase 3"
topics: ["delivery-and-recovery"]
digest: "e30099c400f63a66575b16fd0dbca0407304026a00ff0fb44c034202abefafea"
---

# Guard a manual subscription run

- [x] Add a default-off command for one synthetic, tool-free Codex or Claude assignment.
- [x] Require a native plan login, current operator spending checks, pinned client and model, isolated working directory, and a single admission across projects.
- [x] Stop on quota without fallback or replay and keep uncertain attempts blocked.
- [x] Exercise refusal, success, contention, owner death and recovery with isolated tests. Keep ordinary ticket delivery unchanged.

Per-request cost attribution is outside this phase. Live qualification is separate.
