---
status: "implemented"
executed: true
evidence: ["server/delivery/publication/conflict-metadata-advisories.ts", "server/knowledge/pr-correction.ts"]
source_tool: "codex"
source: "PR-recovery-plan.md"
topics: ["releases-and-incidents"]
digest: "d41464ffba5ceac6951ade79bcb509b135c8c88c9c31ba1d5de089bb638be60e"
---

# Autonomous PR recovery and learning

The Office should recognize when the evidence supporting a PR changes and give Harper a verified account of the outcome. Use stage records and current authority across projects. Never select work by ticket number, advisory wording or project-specific rules.

1. **Office delivery, #2081.** Reproduce a new advisory introduced by a conflict update. Require the earlier passed review and publication, accepted developer claim, current checks, new publication, preparation, and a Lead who independently retained the advisory alongside the blocking metadata finding. Keep ownership, human edits, protected findings and fresh review gates. Test the original failure and refusals.
2. **Harper, #2083.** Preserve verified corrections, including an external change between observations, separately from the initial writer recovery. Link before and after evidence to the outcome and record the limits of attribution. Use the existing learning review queue and stable event identities. Test repeat observations, incomplete evidence and multiple episodes.

Each delivery needs an independent implementation review, targeted checks, TypeScript, full hosted unit tests and build, and a green merge. Verify the installed Office after an idle deployment. Check all project queues and outboxes. Use retained evidence and an isolated provider for destructive or unavailable scenarios. Report live outcomes separately from replay.
