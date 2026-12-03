---
status: "implemented"
executed: true
evidence: ["server/cec/qa/continue-access-only-plan.ts", "server/cec/qa/inspect-closed-plan.ts"]
source_tool: "codex"
source: "Office #1220 reviewed plan"
topics: ["session-evidence"]
digest: "d144cc5bdc34b3612e2602dcd9b2a6a6c4df6b729817dcff5b2b205f874e2255"
---

# Bind CEC QA decision inputs to their recorded digests

1. In `server/cec/qa/continue-access-only-plan.ts` and `server/cec/qa/inspect-closed-plan.ts`, update the local `read(path)` in `continueAccessOnlyPlan` and `inspectClosedQAPlan`. Call `readArtifact({ dataRoot }, path)` once. Apply the existing 4 MiB check and error to the returned `bytes.length`, append `{ path, sha256: file.sha256 }` at the existing point, and pass `bytes.toString('utf8')` to `JSON.parse`. Remove the now-unused `readFileSync` imports. The shared store reader supplies the existing ownership checks and 8 MiB limit.
2. Keep `rootArtifact` for the final freshness checks. In `continueAccessOnlyPlan`, leave the check inside the continuation transaction before binding the acceptance directory. In `inspectClosedQAPlan`, keep the existing reducer authority collection order, then revalidate before assembling the proof and computing its fingerprint from the existing inputs. Preserve each entry point's policy and the scheduler-owned retry consumer's existing recheck and admission transaction.
3. Extend the existing success tests in `tests/unit/cec/qa/continue-access-only-plan.test.ts` and `tests/unit/cec/qa/plan-retry.test.ts`. For these tests, put the Store root in an empty subdirectory alongside `runs` and `sessions` under the fixture's temporary root. Pass the temporary root explicitly to the entry points.
   - Follow the partial `node:fs` mock in `tests/unit/delivery/recovery/closeout/closeout-recovery.test.ts:26`. Delegate actual reads and count `readFileSync` only for the fixture's exact `plan.json` path. Capture the count inside the injected `python3` runner and assert that it is 1 at that point and 2 after the successful entry-point call. The current source yields 2 and 3, respectively. Keep fixture digest reads outside the measurement window and clear the counter selection in `finally`.
   - Compare `f.t.qaPlanContinuations[0].artifacts` and `proof.artifacts`, respectively, with ordered `toEqual` assertions against expected `{ path, sha256 }` arrays. Require exactly those two keys on each entry. Independently hash the raw fixture bytes with `createHash('sha256')`. The existing success fixtures record `plan.json`, `orchestration/state.json`, `intake.json`, `run.json`, `report.json`, then session `result.json`, `execution-completion.json`, `assignment.json`, and `capabilities.json` in that order.
4. In both scoped suites, add isolated cases for malformed `plan.json` below the QA cap and malformed JSON padded with ASCII whitespace to 4 MiB plus one byte. Expect native `SyntaxError` for the first and `QA access-plan artifact exceeds the bounded inspection limit` for the second, before the injected reducer runs. Keep the existing later-change rejection and scheduler-owned consumption cases. Use the existing store coverage for ownership and the 8 MiB gate.
5. During implementation verification, use the frozen dependency resolution. Confirm that the read-count comparison distinguishes the current source from the candidate, then run the two scoped QA suites and the TypeScript check. Record formal implementation review on the candidate. Use the normal PR flow and require the full build and unit gate before merge, with hosted Quality supplying that gate if the shared machine is busy.
