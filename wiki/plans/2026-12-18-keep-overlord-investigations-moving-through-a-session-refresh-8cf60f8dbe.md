---
status: "implemented"
executed: true
evidence: ["server/overlord/investigation/continuity.ts", "server/overlord/investigation/wake.ts", "tests/unit/overlord/investigation/continuity.test.ts"]
source_tool: "codex"
source: "Office investigation planning, 2026-12-18"
topics: ["releases-and-incidents"]
digest: "8cf60f8dbe4c4c0e5326ba777022ac2e0c9e9c6a7dcc0019e8d2ecb7083a6f0c"
---

# Keep Overlord investigations moving through a session refresh

[Office issue 2147](https://github.com/JFusco/the-office/issues/2147) tracks a failure during read-only research. A model can take longer to answer than the 45 seconds of session inventory coverage. Losing that coverage changed the evidence used to accept its answer and could immediately reset its retry schedule.

1. Reproduce the failure with an isolated store, the real session bridge and the planning owner lookup. Expire the inventory after reserving the investigation. The original code rejects the turn. Verify the same case when coverage is incomplete.
2. Compare all of the evidence except ownership separately for research. Keep the exact original evidence for the private record, supervision and referrals. Preserve historical evidence checks and stop for newly visible ownership even on older records. A competing session, a hold, an ambiguous match, a change in the evidence, a lost claim or a policy stop interrupts the current turn. A known owner can be visible even in an incomplete inventory.
3. Preserve the retry count and deadline through a loss of visibility. Check the evidence again in the completion transaction. If a brief started with clear ownership, wait for that exact clear evidence before sending it once through Harper. Advice under unknown ownership needs assessment once ownership clears. Stage referral receipts until commit. Test rollback, stale guidance, a two-turn read with a single command and an unconfirmed worker result. Revisit an indefinite wait when visibility returns clear. Keep tool counts and use fixed reasons in health.
4. Verify observation of the same job as it resumes, blocks again and drops out of the queue. Require the original owner's proof before marking it verified. Review the code independently. Run type checking, targeted tests, wiki validation and the full hosted unit and build checks.
5. Roll out at idle and verify both the Office release and the scheduled Overlord process. Compare the original investigations across scheduled drives. Look for accepted work through a visibility gap and check separately for original delivery completion. Record limitations if a transition has not happened live.
