---
status: "implemented"
executed: true
evidence: ["server/delivery/publication/conflict-metadata-advisories.ts", "server/overlord/supervision/reassessment.ts", "server/knowledge/pr-correction.ts"]
source_tool: "codex"
source: "PR-recovery-plan.md"
topics: ["releases-and-incidents"]
digest: "3974a66206d6d1e2c218e748beec167c2ba2d5ad9435ef326c6fd08e73ed5649"
---

# Autonomous PR recovery and learning

The Office should recognize when the evidence supporting a PR changes, let Overlord investigate and request the safest available resolution, and give Harper a verified account of the outcome. Use stage records and current authority across projects. Never select work by ticket number, advisory wording or project-specific rules.

1. **Office delivery, #2081.** Reproduce a new advisory introduced by a conflict update. Require the earlier passed review and publication, accepted developer claim, current checks, new publication, preparation, and a Lead who independently retained the advisory alongside the blocking metadata finding. Keep ownership, human edits, protected findings and fresh review gates. Test the original failure and refusals.
2. **Overlord, #2082.** Make current evidence and the next guarded assessment available to the independent model. Bind the choice to the same work, review, owner and revision. Reuse the claimed Office assessment, effect receipts and follow-up. Keep published holds and uncertainty intact where there is no authorized action. Test a new advisory name, changed inputs, repeat wakes and deferral.
3. **Harper, #2083.** Preserve verified corrections, including an external change between observations, separately from the initial writer recovery. Link before and after evidence to the outcome and record the limits of attribution. Use the existing learning review queue and stable event identities. Test repeat observations, incomplete evidence and multiple episodes.

Each delivery needs an independent implementation review, targeted checks, TypeScript, full hosted unit tests and build, and a green merge. Verify the installed Office and external observer on the same release after an idle deployment. Compare all project queues against the observer inbox. Use retained evidence and an isolated provider for destructive or unavailable scenarios. Report live outcomes separately from replay.
