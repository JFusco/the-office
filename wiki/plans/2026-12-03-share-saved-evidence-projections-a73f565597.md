---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/the-office/issues/1239", "tests/unit/delivery/publication/read-receipt.test.ts", "tests/unit/it/investigations/evidence.test.ts"]
source_tool: "codex"
source: "review-run:5695c490-03d9-4d08-94a8-52efc8a9cbdd"
topics: ["session-evidence"]
digest: "a73f56559766421b83b84a13fe44cab78fef4d57dba02e73a077196be7993358"
---

# Share saved evidence projections

### 1. Card receipts

- [ ] In `server/delivery/publication/card-read.ts:13`, rename `saved` to `savedBoardUpdate`. Use it in `readSavedCard` at line 28. In `validCardRead` at line 61, project each `job.boardUpdates` candidate and compare it with the **whole persisted** `proof.update` using the existing two-argument `isDeepStrictEqual`.
- [ ] Emit `stage`, `head`, `project`, `item`, `field`, `option`, `at` in that order. Limit the edit to the projection and its two uses. Preserve the card protocol’s PR binding, claim window, single attempt and allowed outcomes, and the separate REST receipt validation in `link-draft-issue.ts`.

### 2. IT investigation digests

- [ ] Export `investigationEvidenceDigests` from `server/it/investigations/evidence.ts`. Move the existing `flatMap` over ordered rows with a string `ref` and unknown `facts` into it. Read `facts?.sha256` with the existing narrowing, require a primitive string matching `/^[a-f0-9]{64}$/`, and emit one `{ref, sha256}` pair per valid row in input order, including duplicates.
- [ ] In `server/it/investigations/run.ts:44`, assign the helper’s result from `packet.evidence` to `current.reportEvidence` after report validation and archival of the prior report with `current.reportEvidence || []`. Keep the full sanitized packet as the prompt input.
- [ ] In `server/it/investigations/requeue-evidence.ts:21`, replace only the projection of the injected provider’s evidence rows. Check required baseline and invocation coverage against the full result. Then select invocation refs and the original worker’s launch-policy ref, compare `(ref, sha256)` pairs with the report and prior requeues, and record the full selected list when new evidence qualifies. Preserve the missing-report-evidence guard, historical defaults, readiness checks and attempt budget.

### 3. Focused verification

- [ ] In `tests/unit/delivery/publication/read-receipt.test.ts`, attach the fixture update to `job.boardUpdates`. Under the original draft assignment, complete a card read with `job.pr = 0` and bound PR 200. Load the completed proof through `receipt()`, retaining its artifact-to-ledger byte check. Compare the serialized `proof.update` with an independent literal containing the seven fixture values in the order from step 1.
- [ ] Finish and reload the claim, set the current job PR to 200, and assert `validCardRead` accepts that proof. From the accepted proof, reject three independent copies: one with a changed `update.option`, one with an added `update.status`, and one with a different `boundPr`.
- [ ] In `tests/unit/it/investigations/evidence.test.ts`, assert exact array equality for interleaved rows. Use refs out of sort order, an identical pair twice, and a repeated ref with a different valid hash. Include missing, null and primitive facts, a missing hash, an array containing a valid hash, uppercase hex, a 64-character value containing `g`, and lowercase hex of lengths 63 and 65. Expect only the valid pairs in their original order.

### 4. Delivery sequence

- [ ] Fetch `origin/main` while preserving unrelated checkouts. List the repository labels and use `github-issue-creator` to file one actionable issue covering both projections. Apply the verified issue-kind label and exactly `area:delivery` and `area:it` as its areas. Read back the saved issue and verify its scope and labels before creating the issue branch.
- [ ] Create `codex/<issue>-evidence-projections` from fetched `origin/main` in an isolated worktree. Use Node 24.14.0 and pnpm 10.34.9 with `pnpm install --frozen-lockfile` and normal hooks. Complete this formal plan review and independent recheck before editing. Trace the named tests at the branch point, then apply steps 1–3.
- [ ] Run `pnpm exec tsc --noEmit`, then `pnpm exec vitest run tests/unit/delivery/publication/{read-receipt,link-draft-issue}.test.ts tests/unit/delivery/attempts/retry-entry.test.ts tests/unit/it/investigations/{evidence,subprocess,requeue-evidence}.test.ts`. Run gates sequentially. Run `pnpm run verify:ci` locally when practical, otherwise identify hosted PR Quality as the full gate.
- [ ] Archive the reviewed, executed plan with `node scripts/wiki/archive-plan.cjs`, status `implemented`, actual implementation evidence and topic `session-evidence`. Add a dated issue-linked entry under `wiki/journal/` and record the projection decisions in `wiki/topics/session-evidence.md`. Run `node scripts/wiki/build-graph.cjs` followed by `node scripts/wiki/check.cjs`. Include the archive, plan ledger, journal, topic and generated outputs in the same delivery.
- [ ] Commit conventionally and push the issue branch. Prepare a conventional PR title and the canonical `.github/pull_request_template.md` body with `Closes #<issue>`, verification, risk and rollback. Use the template’s pending CI wording when hosted Quality supplies the full gate. Run `pnpm run lint:pr < body.md` before opening the PR and read back the saved PR afterward.
- [ ] Capture the actual PR base and head SHAs. Record the path list from `git diff --name-status <base>...<head>` and formally review the full diff against the four production files, two test files and required wiki changes, including `wiki/connections.md` and `scripts/wiki/graph/data/graph.json`. Record the implementation review against those SHAs. Resolve findings and CI failures, refreshing the review and scope proof after any revision that changes the reviewed target.
- [ ] Once all required hosted checks are green, update the CI checkbox if pending, confirm the PR head matches the reviewed head, and merge with `gh pr merge --merge`. Confirm the merge and synchronize local `main`. Delete any retained remote issue branch and the local issue branch only when their tips match the merged PR head. Remove the clean delivery worktree before deleting its local branch, ask before removing a dirty worktree, and remove delivery-created scratch files. Defer deployment to the root coordinator.
