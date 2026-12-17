---
status: "implemented"
executed: true
evidence: ["server/overlord/investigation/read-plan.ts and tests/unit/overlord/investigation/read-plan.test.ts"]
source_tool: "Codex"
source: "Office harness audit, Phase 8"
topics: ["session-evidence"]
digest: "50afcd29689d65fe217613d3e77334cb3f5bac1cf01b42284dfa39d02777ac07"
---

# Make delegation, budgets and approvals fit the task

**Priorities 8 through 10.** Let one owner finish ordinary discussions and invite help for missing evidence, authority or required independent judgment. Keep an open IT request visible after an acknowledgment. Let code account for unchanged CTO goals. Measure project and role queue waits before changing concurrency.

Expose remaining time, retries and stop rules to workers. Allow Overlord to group independent authorized reads within the existing limits. Check for useful progress at timeout before increasing budgets. Allow private feature drafts when project policy permits and material decisions are settled. Preserve manual mode, holds and permission for publication, paid work and release.

**Exit condition.** A multi-step investigation retains its evidence within the known budget. A private draft can progress without creating tickets or starting delivery. The original owner returns a supported answer or names the remaining blocker and owner.

**Phase 8** · Measure queue waits from [claim timing](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/scheduling/scheduler.ts#L170) before changing concurrency. Prevent a bare IT acknowledgment from closing an unanswered request. Require exact evidence for resolution. Remove unreachable [team conversation branches](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/conversations/team-conversation-pump.ts#L32) only after testing the real IT and CTO routes. Preserve goal version and citations for unchanged goals. Expose remaining retries and deadlines. Test interruption within the existing read allowance and a settled private draft that cannot trigger paid review, ticket creation or delivery without permission.
