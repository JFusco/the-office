---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/the-office/issues/1002", "tests/unit/maintenance/vendor-review-partial-pump.test.ts"]
source_tool: "codex"
source: "Office #1002 review-plan run 71fe8953-36a0-4f00-8a06-3ce274bc9420"
topics: ["delivery-and-recovery"]
digest: "584630d6b54de7e0a39755339a47f37cf2067b91eb67f9c97df8e253fab7634a"
---

# CMS vendor-review output schema

- [ ] Complete independent review and recheck of this refined plan before editing source or tests. Select the current authorized Codex reviewer fallback, `gpt-6-astra` with `max` effort. Use that authorized independent route for the later diff review and repair rechecks.

- [ ] Reuse issue #1002 and prepare its clean, isolated `codex/1002-cms-vendor-review-schema` worktree according to `AGENTS.md`’s Git delivery flow. Confirm the worktree and branch are safe, establish the current `origin/main` base, install dependencies, and keep ordinary hooks enabled. Preserve unrelated work. Keep the stopped CMS run and its outbox entry untouched for separate recovery.

- [ ] Add worker-backed regression cases in `tests/unit/maintenance/vendor-review-partial-pump.test.ts`, reusing `weeklyRun`’s isolated store, synthetic policies and saved follow-up setup. Use real `GitHubMaintenance` and `Agents` for these cases while preserving the existing stub-backed cases. Inject fake executors into both components, fail unexpected commands, and record any handoff command attempts. Follow the executor pattern in `tests/unit/delivery/pipeline/knowledge-citation.test.ts`: capture and read the actual file named by Codex’s `--output-schema` argument and return a complete synthetic `item.completed` agent-message event containing JSON. Record the invocation and exact emitted payload so assertions after `pump` prove the intended response reached the worker.

- [ ] Assert against the captured schema that `properties.findings.items.properties.sourceUrl` has type `string`, has no `format` property, and belongs to the finding object’s `required` array. For valid responses, cover a clean URL and a whitespace-padded URL containing embedded ASCII tab or line-break characters. Require the review to persist with status `queued`, no error, and steps `follow-up` then `vendor-review`. Check the exact cleaned URL in the saved finding and persisted stage JSON. Require zero handoff command attempts.

- [ ] Add separate malformed-URL and missing-URL cases using an otherwise identical valid response; actually omit `sourceUrl` in the missing case. After confirming the fake Codex executor emitted the intended payload, require `run.error` to identify the validation path `findings[0].sourceUrl`, allowing Zod’s serialized path representation without matching its complete wording. Require status `blocked`, stage `vendor-review`, only the saved follow-up step, no persisted vendor-review stage result, and zero handoff command attempts.

- [ ] Run the targeted regression against the unchanged production schema and confirm that the schema assertion fails specifically because `sourceUrl` emits `format: "uri"`. Then change only `vendorFinding.sourceUrl` at `server/maintenance/vendor-finding.ts:6` to `z.string().url().pipe(z.string())`. Installed Zod 4.6.7 runs the URL parser first and projects the final plain string for the worker’s default output conversion. Preserve the strict finding object, other fields and inferred string type. Keep `VendorReviewSchema` in `maintenance.ts`, `WorkerRuntime.run` serialization, `parseWorkerResult` validation, and `handoffVendorFindings`’ full-array validation in place; `vendorIssueDraft` continues receiving the parsed URL.

- [ ] Run the targeted regression, focused maintenance tests, and worker `parse-result` and `structured-output` tests. Complete `pnpm run verify:ci`, which includes TypeScript checking through `pnpm build` and the full unit suite. Run gates sequentially. If the full gate must run on hosted CI under the working agreement, record that explicitly and require both build and unit checks to pass before merge. Archive the executed plan and add its journal/topic decision updates in the same delivery under `wiki/MECHANICS.md`; run the required wiki discovery, graph build and integrity checks.

- [ ] Obtain independent Codex review of the complete actual diff, including tests and wiki updates. Resolve accepted defects and have the independent reviewer verify every repair; rerun affected checks after changes. Finish #1002 through `AGENTS.md`: use a conventional commit, push the issue branch with hooks enabled, validate the canonical PR body including `Closes #1002`, read the saved PR back, record the review, and wait for every required check to pass. Merge with the prescribed merge flow, synchronize local `main`, and clean up only the verified merged branch, clean owned worktree and delivery scratch files.
