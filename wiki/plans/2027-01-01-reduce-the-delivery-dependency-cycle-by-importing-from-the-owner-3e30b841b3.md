---
status: "implemented"
executed: true
evidence: ["server/delivery/recovery/implementation/continuation-evidence.ts", "server/delivery/readiness/github-readiness.ts", "tests/unit/tooling/architecture/compare.test.ts"]
source_tool: "codex"
source: "JFusco/the-office#2689"
topics: ["context-wiki-and-ci"]
digest: "3e30b841b37aa204185cac6c5868fc7cb329bdc1c8961844ba2341a51d714e5f"
---

# Reduce the delivery dependency cycle by importing from the owner

## Scope and decision

Measure from 366f8daa. Keep related behavior together. Split code when it has distinct responsibilities or independent reasons to change. Preserve public exports, schema instances, policy, orchestration, persistence, Effects and provider behavior. Make no new production modules and change only production imports. Record independent Opus 5.6 and Fable 5.2 reviews of the plan, resolve their findings and keep their scope before editing. A fallback cannot replace a named review. This work covers issue 2689.

The original static component contains 202 files and 602 internal edges. Delivery owns 178 files. One path goes from continuation evidence through the worker runtime, blocker follow-ups, scheduling requests and quota recovery back to continuation evidence. Only the result schema is needed on the first edge. A static edge can be erased during transformation, so also verify initialization in the actual runtime.

## Three measured increments

1. Remove file-length errors and growth warnings from the architecture comparison. Keep the existing descriptive over300 JSON field for continuity with Phase 1 audit exports and preserve the dated baseline. Neither creates a warning or blocks work. Update AGENTS.md and the architecture guide. Preserve the server coordinator rules and all other checks, especially unit evidence for new modules with function bodies. Test new files, threshold crossings and further growth with the same focused behavior, and show that missing tests still fail.
2. Within the original component, redirect 15 delivery imports of ResultSchema or ReleaseMarkerCorrectionResultSchema to workers/stage-result-schema. Remove the unused ResultSchema binding in readiness/github-readiness. Keep the workers/agents re-export. Expect 134, 3 and 2 files in the remaining groups and 374 internal edges.
3. Remove the unused closeoutReceipt in readiness/github-readiness. Redirect its hasUncertainEffects import and the other 17 original group consumers needing only that value from pipeline/github-delivery to pipeline/uncertain-effects. Preserve explicit type imports. Split out import type in parking/resume-provider-review, publication/metadata-context, recovery/board-preflight and recovery/implementation/saved-prerequisite-handoff. Leave mixed value consumers, unrelated unused imports and the two out-of-group parking callers resume and retire-backlogged unchanged. Readiness and saved-prerequisite-handoff participate in both steps, so the two steps affect 32 distinct files. Expect groups of 13, 3, 3, 3 and 2 with 39 internal edges and 178 original members outside all cycles.

## Proof and recovery

Sweep the original group's imports of both re-exporting modules for unused bindings. Inspect mocks, side effects and erased imports. At baseline and after both source increments, start each changed file, each direct owner and each re-exporting module first in isolated fresh processes. Confirm identity of both schemas and the effect predicate. Check delivery approach, dependencies and technical review assignment remain outside cycles. Use temporary HOME, OFFICE_DATA_ROOT and CODEX_HOME with the installed tsx loader outside Vitest and no live providers. Check the public bindings with Object.is. Compare the real component membership and edges at each step with the preceding revision and original base. The other five groups must remain intact. Pass each preceding revision to pnpm check:architecture. Call compare directly with the smaller graph as base and the preceding graph as the candidate to prove that regrowth fails. A new edge inside an unchanged cycle warrants review. An acyclic edge need not be reported.

Run tests of current and legacy schemas, ordinary and correction dispatch, uncertain receipts and affected delivery decisions with isolated fixtures. Compare model launch classifications, paths, keys and multiplicity against the clean base. Require no new missing or stale entries. Report existing drift separately. Phase 1 already found seven unmatched and four stale entries, so an absolute zero requirement would mix unrelated fixes into this change. Run TypeScript, local architecture checks, wiki integrity, hosted build and full unit tests. Review the checker change against the original base. No deployment.

Stop for a behavioral change, new initialization requirement, unexplained graph drift or failing check. Before merge omit the affected step and dependent work, then remeasure. After merge, fix forward while preserving the smaller graph. A revert that regrows a cycle will fail the gate. Bring a change to the boundary to Joe for a decision. Keep all checks enabled.

## Next decisions

1. Recompute the residual groups. For closeoutReceipt, trace the receipt matching rule, historical action labels and canonical targets. Verify rejected, uncertain, wrong-target and accepted receipts through the existing readers before deciding on a closeout owner.
2. Check deliveryNextStage against scope-repair resumes, implementation continuation and ordinary progression. Check pendingPreparationCheck against readiness and unknown findings. Keep the routing and finding decisions distinct. Reuse an existing owner only where the responsibility fits. Check stage order and historical behavior after each change.
3. Recompute before touching requests, marker rechecks and lesson exits. Trace enqueue versus dispatch and preserve durable scheduling, replay and locks. Stop for review before any execution boundary changes.
4. Treat the conflict-repair, major-upgrade evidence and automation triplets as separate decisions. Check retained conflict evidence, correction seals and automation merge policy with their respective callers. Keep the conversation pair and unrelated components separate. Make one verified change at a time and retain any cycle whose removal would require a speculative abstraction.
