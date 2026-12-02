---
status: "implemented"
executed: true
evidence: ["server/delivery/intake/dependabot/admission-only-claim.ts", "tests/unit/delivery/recovery/owner-completion/historical-observer.test.ts"]
source_tool: "repository"
source: "/tmp/office-1059.bLi4Mj/retain-alert-admission-only-claims.md"
topics: ["delivery-and-recovery"]
digest: "c74b1599b8a6a96fb4c9ae416703b77088928afebe2f317373eb0cc7be95e0ad"
---

# Retain claim-bound proof for alert checks that start no writer

1. Save the normalized fixed or pending decision on the running delivery claim in the same transaction as the original job's wait. Require the exact claim update to succeed before committing either record.
2. Verify each marked claim against the original tracking identity and its retained delivery claim. Reject contradictory worker, process and Effect evidence.
3. Give historical owner-completion recovery the complete original claim history. Count actual writers in their original order, preserve restart evidence and include every claim in the final Effects and transactional checks.
4. Exercise repeated checks, rollback, restart, actionable reopen, historical refusal, owner-merged closeout and contradictory evidence in isolated databases. Share the strict reader with the separate covered-alert closeout delivery.
