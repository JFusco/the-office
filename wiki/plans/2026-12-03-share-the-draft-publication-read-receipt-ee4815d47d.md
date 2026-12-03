---
status: "implemented"
executed: true
evidence: ["server/delivery/publication/read-receipt.ts and tests/unit/delivery/publication/read-receipt.test.ts for Office #1218"]
source_tool: "codex"
source: "review-plan:b9289b4c-243e-4f66-99da-043747ddded1"
topics: ["delivery-and-recovery"]
digest: "ee4815d47d086891cd5c63eedca89503d0c3fe62415ab5f75f54853703fbab24"
---

# Share the draft publication read receipt

- [ ] Complete independent plan review. Before editing for #1218, confirm the merged GitHub PR that delivered item five in the existing five-fix session and verify ownership of the affected files. Refresh `origin/main` and recheck both writers, their callers, including `server/delivery/board/saved-readback.ts`, and the historical readers at that commit. Record the implementation branch-point SHA.

- [ ] Add `server/delivery/publication/read-receipt.ts`. Open one receipt per logical read with one `publication-read-<uuid>` ID and its `<id>.json` path under the supplied root. Capture the assignment lane and deep-clone the claim, using `null` for absent values. For a supplied claim, look up its running `work_claims` row before applying the existing eligibility checks. Bind the session to `claim.id` only for a draft job, a delivery assignment and a draft delivery claim whose work matches the project, delivery kind and job ID, with a stored body structurally equal to the clone. Otherwise select `''`. Expose the captured claim and lane in either case.

- [ ] Give the receipt one save operation. Serialize the caller’s full proof once with `JSON.stringify(proof, null, 2)`. Write that text with creation mode `0o600`, then upsert the same text into `attempts` using the receipt ID, `job.key`, stage `publication-read`, last attempt outcome and selected session. Update only `status` and `body` on ID conflict. Preserve the two sequential writes and their existing error propagation.

- [ ] Replace the duplicate blocks in `server/delivery/publication/card-read.ts` (`readSavedCard`) and `server/delivery/publication/read-command.ts` (`readPublication`). In `readPublication`, open the receipt after `publicationReadArgs` validates the command and before the retry loop. Each caller builds its existing v1 proof in the same property order and saves at each current `started` and outcome point. Keep signatures, revisions and timestamps with their owners. Preserve the card query, stdin, saved update, `boundPr` and single-attempt outcomes, along with the PR commands, pagination, guards, retry classification and `FreshTargetPRPending` behavior. Preserve the session lookup, owned-artifact byte comparison, claim-window checks and protocol validation in `protectedOriginalClaim` and `validCardRead`.

- [ ] Add `tests/unit/delivery/publication/read-receipt.test.ts` using `fakeGitHub`, the existing claim fixtures and injected runners through both normal entry points.

  - At runner entry, inspect the `started` receipt. Check the artifact mode and byte equality with `attempts.body`, then check the row ID, ticket, stage, status and session. Verify each protocol and the card command, stdin and saved payload. Follow the same ID, file and row through the terminal save, including both attempts of a classified PR retry and the single attempt of a failed card read. Reuse existing outcome coverage.
  - Save an independent expected claim before the read. Mutate the supplied claim’s nested `work.id` inside the runner and compare the started and final `proof.claim` and `proof.lane` with their entry values. Check the original claim ID as the eligible session. For each caller, also present a claim that differs from its running row and check the presented snapshot and lane alongside session `''`.
  - Through one caller, supply a regular file as the artifact root. Assert that the initial save throws, the runner receives zero calls and the store gains zero `publication-read` rows.

- [ ] Type-check the exact candidate and run these focused suites with its locked dependencies before implementation review.

  - `tests/unit/delivery/publication/read-receipt.test.ts` covers the shared capture and save behavior.
  - `tests/unit/delivery/attempts/retry-entry.test.ts` checks historical card-reader compatibility through the first-comment decision for original and altered evidence.
  - `tests/unit/delivery/publication/link-draft-issue.test.ts` checks historical PR provenance and rejected backfill.
  - `tests/unit/delivery/publication/draft-harness-read.test.ts` checks preservation of the pre-PR viewer receipt with `pr = 0`.
  - `tests/unit/delivery/publication/read-command.test.ts` checks fixed commands, pagination, retries and malformed responses.
  - `tests/unit/delivery/recovery/published-target/observe-advance.test.ts` checks preservation of receipt files and attempt rows during recovery.

- [ ] Complete formal implementation review with the explicit Git base, exact candidate SHA, scoped diff and focused check results. Trace both entry points to the single claim check and save operation. Require green `pnpm build` and `pnpm test` locally or on hosted CI before merge, then follow the Office delivery agreement and its applicable release guards.
