---
status: "implemented"
executed: true
evidence: ["Office issue #1311; tests/unit/conversations/it-handoff.test.ts"]
source_tool: "repository"
source: "/var/folders/j6/ns8v4yrn5kq61phl2ffhrt1m0000gs/T/office-1311-74r8ofk4/ellis-handoff-plan.md"
topics: ["planning-and-learning"]
digest: "f46ea0418f9ef7e1136a54d2fe68f6cea10884cf4dbc67b706cd4941300482b3"
---

# Route Ellis handoffs through the IT scheduler

1. Reproduce the refusal through the scheduler and verify the stopped Brain request against the saved Morgan answer, worker, claim and effects. Keep Avery’s queued goal-report route and the reply schema’s existing recipient permissions.
2. Preserve Morgan’s early saved answer. After existing validations and same-lane work finish, commit Morgan’s completed request and the deterministically identified Ellis child in one state transaction. If another recipient fails first, retain the failed request and the saved answer and leave the Ellis child unadmitted.
3. Run the bound child through the IT conversation pump with a separate scheduler claim. Keep Joe’s original text and Morgan’s saved handoff as scoped context. Return at most one Ellis reply to the original thread and archive that thread after successful completion. A stopped child stays stopped.
4. Support explicit operator recovery for the historical pre-worker lane refusal. Require one certain Morgan answer, one completed Morgan worker with its exact completed delivery claim, and no competing reader, existing Ellis reply or unsettled effect. Return the existing child on a duplicate request. Keep generic read-back from starting another Morgan turn for the proven historical shape. Only a bound certain Ellis reply resolves the original outbox and scheduler alert.
5. Verify through the real worker runtime with injected command output. Cover separate lane ownership, intact prompt and reply bindings, original preservation, duplicate admission, pause, failure, uncertain receipts and incompatible historical evidence. Review the code, run the repository gates, merge and deploy while idle.
6. Select the exact Brain original once, if its live evidence still permits recovery. Verify Ellis’s work claim, his reply and the original outbox. Read Brain’s native ownership and completion as separate from the conversation repair.
