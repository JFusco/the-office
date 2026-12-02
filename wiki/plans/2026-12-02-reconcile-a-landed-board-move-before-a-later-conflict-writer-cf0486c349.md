---
status: "implemented"
executed: true
evidence: ["JFusco/the-office#1012 and tests/unit/delivery/recovery/later-board-preflight.test.ts"]
source_tool: "repository"
source: "/tmp/office-1012.8qunfufM/executed-plan.md"
topics: ["delivery-and-recovery"]
digest: "cf0486c34994d2d80ef667bf12a43c959d320595508b77186516f4003237dafe"
---

# Reconcile a landed board move before a later conflict writer

- Extend the ordinary IT board recovery and scheduler request. Bind its intent to the exact stopped attempt, refuse a stale request without falling through to publication, and record the original receipt, request completion and job requeue together.
- Distinguish the current board preflight from past source work using the job's verified input-head board starts, completed writers, changed and subsequently used candidate heads, and verified publication. Preserve the job, pull request, original work and review evidence, and source-repair counters.
- Confirm the native issue owner, published candidate and configured target. Establish the current target from the agreeing GitHub PR base and branch tip because the historical attempt omitted the original target SHA. Reuse the field revision reader and corroborate it with the unique non-automated Status event in the saved dispatch-to-stop interval. The legacy record has no mutation correlation ID, so same-account attribution depends on this matching independent evidence.
- Check the board proof, exact source and target, and fresh ownership on the normal delivery claim. Treat a sibling card's move as its own Effect and reconcile an uncertain verification only from its exact saved mutation response. Keep the original move read-only. Bind the writer to the verified target SHA and recheck it at acceptance. Retire this recovery's authority only when the writer's result is accepted.
- Exercise the normal IT and scheduler paths with an on-disk store and injected provider. Verify the lost response, repeat and restart behavior, exact request settlement, owner and revision changes, head drift, misleading historical results, and a current writer. Verify target drift both during provider reads and after writer dispatch. Verify that restart after the sibling move credits its matching receipt without a second dispatch.
- Run TypeScript and the focused regressions locally, complete an independent implementation review and recheck, and require hosted Quality to pass build and full tests. Merge green and verify the landed tree and delivery cleanup.
- The coordinator records the deployed release identity and verifies the original Brain #464 job, PR #471 and exact outbox item ticket-job:82347011-ea66-4926-bf5c-a72b0543fde7. The existing outbox item was open while the original job was blocked. The release receipt reports verified completion or the next blocker and its owner.
