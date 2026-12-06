---
status: "implemented"
executed: true
evidence: ["tests/unit/jira-azure/implementation-continuation/ownership-gate.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1342"
topics: ["delivery-and-recovery"]
digest: "09b22c6d72e7d65ac398afc757a0340c89506083a059eb57812f0a91ccf8c0cc"
---

# Stop recovery only for a positively identified owner

## Problem

Recovery work stopped unless the session inventory was complete, fresh and reported ownership
`clear`. Only `owned` identifies a competing session. Between Nov 25 and Dec 5 the shared gate
refused 119 times across 12 tickets, none of which had a competing writer.

For a GitHub project the inventory also reported `unavailable` under incomplete coverage even
when a live session visibly owned the ticket. Only Jira/Azure reported `owned` first.

## Change

1. `server/workers/session-bridge.ts`: a session shown active or waiting on the exact ticket is
   `owned` for every provider, ahead of incomplete or expired coverage.
2. `server/jira-azure/implementation-continuation/intent.ts`: `assertOwnership` refuses only on
   `owned`.
3. `server/workers/session-inventory-guidance.ts`: one coverage sentence for every provider; the
   project-scope text no longer says ownership stays unverified.
4. `server/workers/handoff-guidance.ts`: a positively identified competing writer is a blocker;
   incomplete session coverage is not.
5. `docs/session-awareness.md` and `docs/office-process.md` state the rule.

## Not in this change

The recoveries that check for `clear` themselves, the Brain and Accessibility maintenance
prompts, and the live read-back prompt of a saved-implementation continuation.

## Verification

Type-check, the unit suites for the touched modules and their callers, and hosted PR Quality.
