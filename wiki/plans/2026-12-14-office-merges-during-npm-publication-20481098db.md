---
status: "partial"
executed: true
evidence: ["server/delivery/readiness/publisher-wait.ts, tests/unit/delivery/readiness/publisher-wait.test.ts"]
source_tool: "codex"
source: "Office publisher coordination, December 14"
topics: ["delivery-and-recovery"]
digest: "20481098dbaeef44d17db3c1eef52466afb445eee13ccb7019e1d3a99ef091ba"
---

# Office merges during npm publication

Publisher workflows coordinate automated writers through a shared queue. Office-owned merges run outside that queue and need the same awareness of active release work.

1. Choose push or successful Quality as the trigger in project policy. Leave other repositories unaffected.
2. Check the live target, branch release runs and relevant release commit before a merge and during final preflight.
3. Defer pending work through the existing scheduler. Give missing or unsuccessful coverage an explicit owner. Preserve every existing approval and Effect.
4. Check release proof separately from permission to merge. Roll out only to publishers with verified compatible workflows.
