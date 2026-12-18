---
status: "partial"
executed: true
evidence: ["server/overlord/supervision/session.ts"]
source_tool: "codex"
source: "overlord-plan.md"
topics: ["releases-and-incidents"]
digest: "c8790ae360717bc3017207fdf95f915aceef648f173eea8f9187792b117417fc"
---

# Outside supervision for The Office

[Office #2038](https://github.com/JFusco/the-office/issues/2038) · December 17, 2026

## What Joe should see

Open one Overlord session and see the work that still needs a decision across projects. For each case, show what is blocked, what Overlord did, which receipt confirms it, who owns the next step and when it will check back. A ticket can appear in the PM queue and an outbox at the same time. Keep both references and count the work once.

## Operating model

1. Reuse the existing independent observer wake. On a fresh, complete read, ask the Office for a versioned projection of blocked PM work, project outboxes, employee decisions and follow-ups. Include project identity, stable work ID, exact revision, relevant evidence, owner and hold status. Distinguish an unavailable project from an empty list. Keep private transcripts, credentials and other projects’ private knowledge out of the packet.
2. Give a separate model session the packet and recent intervention history. Let it choose the investigation and next move. A new failure shape needs evidence and judgment. The harness still owns each provider operation. Prefer one verified intervention that clears a shared root cause over separate retries of all affected tickets.
3. Re-read the selected case and ownership before acting. Use the existing Office command and Effect boundaries. Bind the action to the project, case, evidence revision and claim. Retain the command or Effect ID. If a request times out, reconcile the prior attempt before issuing another. A missing result remains unconfirmed.
4. Keep the existing investigation journal as the record of follow-up. Carry the receipt across wakes. A queued command means requested. A runnable ticket means progressing. Require the owner’s completion proof for verified. A new stop on the same work reopens investigation with the prior intervention visible. If another session owns it, record the wait and revisit. A vanished row alone cannot prove success.
5. At verified completion or recurrence, send Harper the observed symptom, evidence, action, result and confidence. Separate an association from a proved cause. Repeated mechanical failures belong in the harness. Judgment about the final diff or evidence belongs in Harper’s guidance. Missed follow-up belongs in Overlord.

## First cases and release checks

- Compare the projection with the Office PM queue and every project’s open outbox, including employee-only decisions. Verify stable IDs and fingerprints across unchanged reads. Exercise missing data, duplicate claims, interrupted requests, stale observations and a second wake.
- For the four corrected PRs, reproduce the original lint failure, pin the changed live metadata, request read-only preparation, then follow the same job through independent review, guarded merge, provider checks, issue closure and board completion. Record a renewed block with its specific reason.
- For completed quota writers, use the original run and checks. Preserve stale work and never issue a second paid attempt to recover a receipt. For hours, present the exact proposal for the existing operator approval. For cancelled worktrees, preserve unpublished work and surface the reason.
- Verify a real session can read the projection and record an intervention. Compare against the original job’s later state, including at least one closed and one unresolved case. Verify that Harper receives one outcome and that a later wake cannot repeat the action.
- Roll out the read interface before enabling recurring actions. Keep the independent observer pinned through its ordinary installation process. Pause new actions on incomplete reads, changed release, active deploy fence or revoked authority. Preserve journal history for rollback.
