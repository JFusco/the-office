---
status: "partial"
executed: true
evidence: ["server/overlord/investigation/case-tools.ts", "tests/unit/overlord/investigation/source-repair.test.ts"]
source_tool: "codex"
source: "Independent Overlord operator, 2026-12-18"
topics: ["releases-and-incidents"]
digest: "97df1cf9912094bd7a6921a0f54f63fe91a963b28e9f8c445db9c28e57f0ced8"
---

# Independent Overlord operator

Joe's December 18 clarification makes independent recovery a delivery requirement. PR 2187 shipped the case view and continuity. The autonomy requirement remains open.

## Where the current implementation stops

The independent process has a separate schedule. Its investigation works on source archives. The live session receives at most one proposed operation from server/overlord/supervision/inbox.ts through server/overlord/investigation/takeover.ts. In server/overlord/investigation/dispatch.ts, finishPlan rejects an operation that differs from that choice. A novel diagnosis can therefore end in a wait even when an authorized operator could act. Waiting for a quiet Office will not remove this restriction.

## Proposed change

1. Have the outside session observe the combined PM queue and outboxes. Claim a case exclusively and record the original outcome. Read the current identity and state of related work. Acknowledge any writer already in flight before transferring ownership.
2. Supply the case and evidence without preselecting its remedy. Give the session a real isolated checkout, history, project tools, test runner and authorized provider reads. Let it choose the sequence, write and test a repair, and adapt when verification fails. The ordinary pipeline can continue other work.
3. Keep permission and execution separate from workflow selection. Reuse shared Effects and project tools for authorized writes with durable intent, current ownership and precondition checks, one dispatch and independent read-back. A case can use these tools even when no delivery stage offers a recovery. Do not reuse an operator’s one-time approvals as standing authority. Preserve existing human holds and require explicit authority for new external scope.
4. Persist progress and resume on changed evidence or a due check. On restart reconcile any uncertain write. Keep the same owner through a second stop. Only mark the original outcome complete after checking the provider and local state. Show waits and their reasons in the existing case timeline.
5. Record who identified the issue, who chose and performed each action, evidence before and after, and remaining gaps with Zod and AJV. Give Harper verified guidance and route reproducible process gaps to harness review after the immediate case is settled.

## Acceptance test

Start with a stalled case for which the Office offers no operation. Require the independent session to choose and perform an authorized correction, survive interruption, verify the original outcome, and report back. Test a changed head, an existing writer and an ambiguous provider result without duplicate writes. Repeat with an unrelated case without adding a prompt rule. Attribute assistance separately. Require evidence that Harper received the lesson and check how the next relevant assignment used it. A verified event by itself cannot establish who fixed the problem.
