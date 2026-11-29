---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/stopped-card/reconcile.test.ts"]
source_tool: "repository"
source: "/tmp/office-499-plan.md"
topics: ["delivery-and-recovery"]
digest: "b233170c3040cad3fd9e99fd5f971c6822cfb7376546d35915f8e4b7caaf6367"
---

# Show stopped deliveries on the project board

An Office delivery can stop at PR review while its issue card still reads In review. A model park already has a decision comment and resume rule. The general stopped-card projection needs its own durable stop identity because the same head and stage can stop twice.

1. Identify stopped GitHub jobs with a configured board and positive admission, including historical jobs. Exclude model parks, pauses, watching checks and automatic retries. Preserve ownership, holds and current claims.
2. Schedule the issue-card operation on the existing delivery lane. Bind the issue, board item, field and both lane options before a write. Read dispatched Effects back without replay.
3. Leave one readable issue comment per confirmed move into Block. Complete it across restart or an intervening resume. Allow the native recovery route to decide when the job resumes.
4. On resume, finish the pending projection before the next delivery stage. Return only the bound issue card still in Block. A human departure releases the return for this episode.
5. Verify using the isolated store and synthetic GitHub, document the boundary, review the implementation independently and merge under hosted CI.

Independent Codex plan review approved with refinements. It required a stage-entry check, separate move and comment receipts, a fresh identity for repeated stops, and exact-item reconciliation of prior uncertain writes.
