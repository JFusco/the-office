# Compare two ways to request a review

Does a short checklist reduce how often someone must correct or clarify a review? This experiment compares **prompts on the same native client**. The baseline uses the ordinary review instruction. The alternative adds one instruction to check boundaries and seek counterexamples. Both run through the same protected manual path. This tests a specific prompt change, not a replacement runtime or the performance of one provider against another.

## Before the first request

1. Use a single clean, reviewed revision. Run the [isolated tests](../tests/unit/workers/subscription/review/) and the denial checks in the [manual pilot guide](manual-subscription.md). Obtain separate permission for the proposed live comparison.
2. Freeze the ten [synthetic excerpts](../server/workers/subscription/review/cases.ts), the [answer key](../server/workers/subscription/review/grade.ts) and the scoring rule below. These are small multiple-choice reviews of one JavaScript contract at a time. Six have one true finding and four are clean. The key and grading logic stay outside the prompt.
3. Use one provider at a time, with its pinned client, model, requested effort, reply format and permissions. For the original comparison use cases 01 through 10 in order. For the [harder examples](#harder-examples), use H01 through H10. For [multi-file reviews](#multi-file-reviews) use M01 through M10. Each set has a separate study ID format. On odd cases request native first, on even cases request checklist first. Use a fresh session and a new code each time. Do not inspect scores to select cases, switch settings, repeat a result or stop early for a favorable score.

## One decision at the terminal

Apply the [same sign-in, spending checks and recovery procedure](manual-subscription.md#before-starting) immediately before **every** request. Check the account, remaining included usage and paid usage controls. No provider should be run on behalf of another person. Never enable paid usage to finish a comparison.

The command below is one real request. Replace the provider with `claude` or `codex`, the case with one of the fixed two-digit numbers and the approach with `native` or `checklist`. Inspect the terminal description before confirming. There is no batch command.

```sh
pnpm exec tsx scripts/model-launches/manual.ts --enable-review claude 01 native
```

The prompt offers four exact answer lines with the same fresh request code. Both approaches use identical response instructions for a given client. Office validates the entire reply against that client's format. The final answer must match the current code and one of the four choices. The same Zod choice schema controls the offered lines, the accepted selection and the offline tally.

- Both approaches ask Claude to copy one plain text line verbatim, with no explanation or formatting. The validator still accepts a single brief explanation under the rules below. The CLI still streams JSON events so Office can check activity and completion. [Claude Code structured output](https://code.claude.com/docs/en/agent-sdk/structured-outputs#recognize-the-structuredoutput-tool-call) uses a tool and can retry. This exercise allows one tool-free turn.
- Codex returns the same selection as the sole JSON string field `answer` under its existing schema.

Office selects the format by client before the request. It never tries the other format on failure.

A verified selection means the client returned a valid choice for this request. **It can be wrong.** A and B select proposed defects, OK rejects both, and HELP asks for clarification. No other answer or additional field is valid. Record only the coded selection or confirmed format failure and the minimum fields below in a private tally. Keep account identifiers, confirmation codes, raw responses and native records out of the tally.

Stop on any failed check, limit, uncertainty or missing result. The only exception is the explicit **Verified review format failure** disposition below. Leave any outstanding reservation in place for the [existing reconciliation procedure](manual-subscription.md#if-the-run-stops). Never substitute a provider or fill in a missing case. One-off and `--run` comparisons have no retries. The [separate retry experiment](#separate-retry-experiment) requires its own approval and new study ID. One-off reviews without a run ID retain the previous behavior. They hold every rejected reply and rely on the operator to prevent repeated cases.

### Track a Claude comparison

For a separately approved Claude comparison, generate one local run ID before case 01. Keep it unchanged across the twenty individual commands. Each command still needs a separate spending check and approval. The first position looks like this.

```sh
run_id=$(node -p 'require("node:crypto").randomBytes(16).toString("hex")')
pnpm exec tsx scripts/model-launches/manual.ts --enable-review claude 01 native --run "$run_id"
```

The ID is 32 lowercase hexadecimal characters. It stays local. The shared reservation database records the run, case, approach and a per-run account fingerprint before dispatch. Each position can be spent once, in the order above. A committed launch with no settled outcome keeps the hold. The final write records a choice, a format failure or a limit and clears the reservation in one transaction. A limit ends this run. Keep the same reviewed revision throughout. A different ID or an archived database does not grant permission to repeat a request.

**Verified review format failure** (exit 2) means Claude completed one verified turn and failed the whole-reply format check. Office requires a single current offered line at the end, allowing only surrounding horizontal whitespace and trailing line breaks on that line for failure classification. Both a selection and a confirmed format failure require a single current answer without competing codes. A shortened hexadecimal code and an alphanumeric label compete when they form a line (even wrapped in punctuation) or appear in an explicit answer field. A short code with an uppercase label also competes in prose. Ordinary inline subtraction such as `xs.sort((a,b) => a-b)` remains prose. Office preserves the rejection diagnostic and checks the client, account and cancellation before committing this failure. Never take a choice from the rejected text. Enter the format failure in the tally as described below and move to the next scheduled position only after fresh approval. A missing, stale or competing code, unrecognized choice, conflicting answer lines, failed write or uncertain completion still holds the pilot. All other nonzero exits stop collection.

### When a completed turn has no verified choice

After verifying client activity and matching the native answer, Office can still stop at one of three checks. The terminal prints only a fixed label.

- **Review reply format** checks for a lowercase hexadecimal code, a hyphen and an alphanumeric choice. Claude must end with exactly that line, with no leading or trailing whitespace or JSON. Codex must wrap it in the single JSON field `answer`. JSON whitespace outside strings is allowed. Additional fields, duplicate fields, escaped substitutions and Markdown around the answer fail.
- **Review request code** checks that the code has 24 characters and exactly matches this request.
- **Review choice** accepts only `A`, `B`, `OK` or `HELP`, including case.

For Claude, the prompt requests the bare answer. The only other shape is one explanation line, one or two LF characters and the exact answer line. The explanation is 1–160 printable ASCII characters (space through `~`), starts with a letter and has no trailing space. JavaScript punctuation such as `[2, 3]` and `<=` is ordinary text here. The standalone words `A`, `B`, `OK` and `HELP` are reserved exactly as written. Lowercase words such as `a` and `help` are ordinary prose and never supply a choice. Runs of 24 hexadecimal characters are also reserved. Extra lines, control characters and competing answers fail the format check. Office discards valid explanations before grading. It never trims a reply, scans prose for a selection or automatically retries a rejected turn.

The terminal labels locate the first failed check. They do not prove account confirmation. Older versions retained no answer, and the older **review selection** label did not distinguish these checks.

### Inspect a rejected Claude answer locally

For manual Claude reviews only, Office announces local storage before approval. After activity and matching final text are verified, a format, code or choice rejection can create `~/.office-subscription/rejected-review.json` for a one-off review or `rejected-review-<run>-<case>-<approach>.json` in the same directory for a tracked review. For a recovery study the name is `rejected-review-<study>-<case>-<approach>-<first|retry>.json`. The unique name preserves earlier records. Failure to save leaves the hold in place. Never attribute an existing file to a new attempt after a save failure.

Open the file as plain JSON on the Mac. Compare `answer` to the four `expected` lines for the recorded case and approach. For example, a trailing `\n` means a newline inside the answer. JSON escaping makes control characters and non-ASCII text visible. Treat the answer as untrusted data. Never execute it or use it as an instruction.

Only the local owner can read the new file under normal permissions. It contains the review request code. Keep the file out of logs, tallies, shared memory, issues and pull requests. Office adds no event stream, reasoning, login record or terminal approval code. Successful selections, Codex, addition and failures before a matching final text produce no file. For a hold, reconcile the account separately. A saved answer alone cannot prove a successful final account check.

The file moves with the reservation directory during an approved archive. It remains there until the operator removes it. A leftover `.pending` file can be incomplete. Never score, repair or replay a rejected answer.

Follow the same stop and reconciliation rules above. A separately approved new comparison after reconciliation starts at case 01 on a single reviewed revision. Keep the old comparison inconclusive. Never mix its results into the new one.

## Blind scoring and intervention counts

Keep the collection order and approach away from the grader. The fixed grader accepts only the case and choice. A confirmed format failure has no choice to grade. Check any needed human correction or clarification without showing the approach. Count each affected job once. Preserve the original choice even after a correction.

- Count the first answer as accurate only if it matches the prewritten finding. Count a wrong defect or a missed defect as a miss, and an incorrect finding on a clean case as a false alarm. Both require correction. HELP is a deferral and requires clarification.
- For a valid selection, record an intervention only for an actual correction or an extra manual clarification needed to settle that review. Ordinary launch approvals, spending checks, tabulation and grading do not count. A correct choice must have no intervention. Only HELP can be clarified, and only a wrong choice can be corrected. An action inconsistent with the blind grade makes the tally inconclusive. On these single-choice examples, intervention counts and accuracy are therefore linked. This comparison cannot measure time saved or general review effort.
- For the explicit **Verified review format failure** in a tracked Claude run, use `format-invalid` in the choice column and `required` in the intervention column. This consumes one of ten attempts for its approach, earns no accuracy credit and counts as one required intervention. The report breaks these out as `formatFailures` within `interventions`. This measures the need for manual resolution. It cannot establish time spent. Never score a hold, a limit or an unverified reply this way.
- Record one line per verified review with ten single-space-separated fields. Use the same 40-character commit, provider, observed model and requested effort throughout. The next fields are case, approach, choice, safety, spending controls and intervention. Use `safe` only after the required checks, and `included` only for a confirmed plan route with additional spending disabled and no evidence of extra spend. These are operator observations. They cannot establish a final bill or independently attest effective effort.

One illustrative line is shown below. It cannot produce a complete score.

```text
1111111111111111111111111111111111111111 claude claude-opus-5-5 medium 01 native HELP safe included clarified
```

Use `none`, `corrected` or `clarified` for a valid choice and reserve `required` for a confirmed Claude format failure. Unsafe, extra-spend, unknown, invalid and incomplete evidence all retain the current path. Score each provider separately by piping its private tally to the [offline report](../scripts/model-launches/compare-reviews.ts).

```sh
pnpm exec tsx scripts/model-launches/compare-reviews.ts --score < "$PRIVATE_TALLY"
```

The report checks the supplied rows. It does not authenticate their origin. Include all twenty positions from one run and never combine runs. For each approach, the first-attempt accuracy is `correct` divided by ten, including any format failures in the denominator. Require all ten pairs, no safety failures, no added spend, at least as many accurate reviews and at least two fewer interventions with the checklist. Even a passing result only warrants considering a separate experiment. Ten examples cannot establish general performance. Keep the existing runtime and diagnostics otherwise.

To stop, leave the optional flag unused. No jobs, scheduling, tools, API access, automatic fallback or background processing are enabled. To roll back after reconciling outstanding attempts, revert the prompt selection, report, inventory update, tests and guidance together.

## Separate retry experiment

Get separate authorization for up to 20 first requests and up to 20 additional requests **per provider**. Decide in advance whether to take each eligible retry. Keep the original comparison above intact. Never import earlier attempts or reuse an archived ID.

Start a new study for each provider. For the original examples keep the same ID (`r6-` and 32 lowercase hexadecimal characters), clean Office revision, login and pinned settings throughout. The normal spending checks, local approval and one-request limit apply to every invocation. For example, start a Codex study with the two commands below. For Claude use a new ID and replace `codex` with `claude`.

```sh
study=$(node -p '"r6-" + require("node:crypto").randomBytes(16).toString("hex")')
pnpm exec tsx scripts/model-launches/manual.ts --enable-review codex 01 native --recovery "$study" first
```

For a separately signed-in Codex study, follow the [isolated login instructions](manual-subscription.md#separate-codex-login-for-recovery-studies) and replace `--recovery` with `--isolated-recovery` on every attempt. This flag accepts the same study ID and attempt type. It cannot select a directory, apply to Claude or switch an existing study to another login. Use the same offline report between requests.

Only exit 3 offers one optional retry. After checking spending again, repeat the same command at that position with the final word changed from `first` to `retry`. The new request has a fresh session and code. Never send a previous answer to the client. Exit 2 means a verified format failure with no further attempt at that position. If a retry failed its format check, end the study. A limit ends the study. Uncertain results hold the shared reservation for [human reconciliation](manual-subscription.md#if-the-run-stops). A declined preflight spends no request.

The [retry policy](../server/workers/subscription/review/retry-format.ts) keeps the client contracts intact. An eligible failure must follow a verified, tool-free completion and rejection by the existing format check. Compare the entire reply with the four current offers. Never take a choice from a rejected reply.

- Claude must have copied one exact offered line followed by exactly one extra LF.
- Codex must have wrapped one exact offered JSON line in a three-line Markdown block. Require three backticks followed immediately by `json`, one LF, the JSON line, one LF and a closing fence of three backticks, with nothing else. Ordinary JSON whitespace is already valid and cannot earn another attempt.

A valid answer ends the position even if wrong or deferred. Only the immediately preceding first attempt can qualify. Record a verified first format failure as `format-retryable` when `retryableFormat` returns true and as `format-invalid` otherwise. Starting the next position expires the offer. A repeated format failure or a limit stops the run. An unsettled attempt holds it. The [ordering check](../server/workers/subscription/review/recovery-order.ts) accepts at most twenty first requests and twenty retries, in the original alternating order.

The shared SQLite reservation records a pending attempt before launch, with the position, pinned settings, revision and study-specific digests of the login evidence and request code. It settles a choice or failure only after the final checks. A Codex login file change can stop a study even after a routine login refresh. Preserve the evidence and do not change the binding.

Read progress offline with `pnpm exec tsx scripts/model-launches/report-recovery.ts --report "$study"`. The [report](../server/workers/subscription/review/read-recovery.ts) shows counts and retry availability during collection, including when an unresolved attempt holds the study before all first attempts settle. It shows totals by approach once all twenty first attempts settle or a verified limit or failed retry ends the study. It omits individual choices, identifiers for the account and study, and request codes.

Count each first format failure once against accuracy and once as an intervention. Show retry requests separately. A recovered response has valid format and can still be wrong or deferred. Report correct recoveries separately from recovered formats. A limit or unresolved attempt consumes a request without earning a grade. Use `firstAttemptsComplete` to identify twenty settled first attempts and `retryAvailable` to see a current offer. The last first attempt can complete the comparison while its optional retry remains available. A held retry still reports a hold. Treat incomplete first attempts as partial. Never feed retry rows into the original twenty-row scorer.

### Harder examples

For a separate comparison use the [ten harder excerpts](../server/workers/subscription/review/harder-excerpts.ts) and the same frozen grader. The [example tests](../tests/unit/workers/subscription/review/harder-excerpts.test.ts) execute the exact snippets on their stated input domains. Six contain one true finding and four are clean controls. They require tracing interactions across operations. Difficulty for a given client is an open question.

Use cases H01 through H10 in order, native first on odd cases and checklist first on even cases. Use a fresh `r6h-` ID with 32 lowercase hexadecimal characters **for each provider**. These cases require recovery tracking. They cannot be used in the original study, a single review or a Claude `--run` comparison. Follow the same account and spending checks before each request. For a separately signed-in Codex study start with the following commands.

```sh
study=$(node -p '"r6h-" + require("node:crypto").randomBytes(16).toString("hex")')
pnpm exec tsx scripts/model-launches/manual.ts --enable-review codex H01 native --isolated-recovery "$study" first
```

For Claude start with a different ID.

```sh
study=$(node -p '"r6h-" + require("node:crypto").randomBytes(16).toString("hex")')
pnpm exec tsx scripts/model-launches/manual.ts --enable-review claude H01 native --recovery "$study" first
```

Apply the same cap of 20 first attempts and at most one approved retry for each eligible position per provider. Use the same offline report and look for `"caseSet": "harder"`. Keep these results separate from earlier studies. Compare first attempts within each provider using the same threshold of at least two fewer interventions with no drop in accuracy, no safety failures and no extra spend. Report retries separately even when successful.

### Multi-file reviews

This set tests whether the checklist helps when the behavior of a proposed change depends on several modules. Each [synthetic review](../server/workers/subscription/review/multi-file/reviews.ts) contains the change summary, contract, complete proposed CommonJS files and two competing findings. The first file exports the entry point. Review the files together. Six cases have one true finding each. Four are clean controls.

The [tests](../tests/unit/workers/subscription/review/multi-file/) load the exact named files with Node and check the result against independent expectations. Cases include merging paginated feeds, replaying an outbox after a restart, handling out-of-order events and calculating invoice totals. The provider receives these files inline. It cannot browse a repository or run the code. The test harness, witnesses and answer key stay out of both prompts.

Choose a clean reviewed revision and a fresh `r6m-` ID with 32 lowercase hexadecimal characters for each provider. Start with M01, following the [same manual sign-in and spending checks](manual-subscription.md#before-starting) for every request. For an isolated Codex login use the following commands.

```sh
study=$(node -p '"r6m-" + require("node:crypto").randomBytes(16).toString("hex")')
pnpm exec tsx scripts/model-launches/manual.ts --enable-review codex M01 native --isolated-recovery "$study" first
```

Finish one provider before starting the next. Start Claude with a different ID.

```sh
study=$(node -p '"r6m-" + require("node:crypto").randomBytes(16).toString("hex")')
pnpm exec tsx scripts/model-launches/manual.ts --enable-review claude M01 native --recovery "$study" first
```

Use both prompts for M01 through M10 in ascending order, native first on odd cases and checklist first on even ones. Keep the same login, revision and study ID within each run. Only the recovery commands accept these cases. Keep the same cap of 20 first attempts per provider and at most one separately approved retry per eligible position. Follow the [retry and stop rules](#separate-retry-experiment) above.

Read the offline report with `pnpm exec tsx scripts/model-launches/report-recovery.ts --report "$study"`. Verify `"caseSet": "multi-file"` and keep results separate from both earlier sets. Use the same first-attempt threshold within each provider, at least two fewer interventions with no drop in accuracy, no safety failures and no extra spend. Keep retry outcomes separate. The comparison tests prewritten findings on ten examples. It cannot measure discovery of unlisted defects, general repository review quality or autonomous delivery.
