# Session evidence and ownership

Assistant transcripts supply evidence for recovery and coordination. A session's identity, project association, and observed state determine what the Office can infer about its work. A failed or incomplete capture cannot establish ownership or justify repeating a provider write.

Claude capture and Codex capture share a bounded evidence policy. The Codex reader reuses a parsed checkpoint only after validating the prior bytes. The point-in-time snapshot, incremental parser, and diagnostic receipts were separate changes with distinct evidence.

The transcript cache lives in memory, so the first reads after a restart are cold. Harness requests that read the shared inventory wait queued until it has been complete once since the Office started, and their own ownership checks still decide at execution ([journal](../journal/2026-11-26-inventory-startup-wait.md)).

Claude’s active inventory keeps working and blocked background tasks visible after their process exits. Uncertain metadata leaves the ownership check incomplete. [Active inventory](../journal/2026-11-30-claude-active-session-inventory.md)

A CMS vendor-review schema rejection leaves the earlier follow-up's effects to be verified separately. Morgan uses the original outbox action to record one local disposition after checking both retained attempts and each exact GitHub comment. The rejected review stays unfinished. [CMS vendor review read-back](../journal/2026-12-02-cms-vendor-review-readback.md)

An answered Harper handoff can report terminal local reads while leaving the complete native record and effective read-only transport unproved. The CMS vendor read-back keeps the original failed receipts and shows the evidence gap on the held action. Morgan's current claim establishes authority over the local disposition. [Harper read-back evidence hold](../journal/2026-12-02-harper-readback-hold.md)

CEC QA parses the bytes used to compute each artifact digest, then rechecks freshness before recording the decision. [CEC QA artifact reads](../journal/2026-12-03-cec-qa-artifact-reads.md)

The draft card receipt writer and validator share the saved board-update fields. The IT investigation report and requeue check share the ordered ref and digest fields. [Saved evidence projections](../journal/2026-12-03-saved-evidence-projections.md)

CEC-154's one-time corrected QA plan has retired. The saved proof binds the corrected attempt and leaves the original result incomplete. The delivery queue refuses a restored unused binding at dispatch. [CEC-154 retry history](../journal/2026-12-03-cec-154-qa-retry-retirement.md)

Worker context keeps human decisions and open evidence when settled conversation falls outside the recent window. A recorded investigation request does not prove the tool finished. Recovery reads the saved outcome within the same case and release. [Worker context](../journal/2026-12-15-worker-context.md)

## Evidence

- [Session awareness](../../docs/session-awareness.md) and [worker lifecycle diagnostics](../../docs/worker-lifecycle-diagnostics.md)
- [Session ownership](https://github.com/JFusco/the-office/pull/21), [point-in-time capture](https://github.com/JFusco/the-office/pull/185), and [incremental capture](https://github.com/JFusco/the-office/pull/196)

A grouped investigation records each completed read and carries the missing results forward. A tool receipt proves only its own outcome. A discussion acknowledgment carries no proof of resolution. [Delegation and budgets](../journal/2026-12-15-delegation-budgets.md)

The preview identifies the issue by key and node ID because returned issue links can create a current-turn match. Ownership diagnostics explain the existing gate without excluding the inspecting session. [Closed delivery ownership diagnostics](../journal/2026-12-25-ownership-preview.md)
