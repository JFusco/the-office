# One manual subscription run

The optional [manual command](../scripts/model-launches/manual.ts) asks one native client to solve a fresh addition problem or perform a [fixed synthetic code review](subscription-review.md) with a separate opt-in. It never accepts a job, arbitrary prompt, checkout, API key or fallback model. It has no scheduler, HTTP endpoint or connection to the Office ticket queue. Existing deliveries, including their quota and recovery policies, continue unchanged.

## Before starting

Use a local Mac terminal in the Office checkout. The pilot is off unless you pass the enable flag and approve a request. Choose one of the two addition commands below. Each launch uses plan allowance.

```sh
pnpm exec tsx scripts/model-launches/manual.ts --enable codex
pnpm exec tsx scripts/model-launches/manual.ts --enable claude
```

1. Check the same personal account signed into the CLI. Make sure its terms permit your use. Leave other sessions running. If you cannot verify the account, remaining allowance or spending settings, press Return to decline.
2. For Codex, check [ChatGPT Usage](https://chatgpt.com/settings/usage). Require Pro 500, included usage remaining, zero credits and automatic reload off. [Codex can use an existing credit balance automatically](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business).
3. For Claude Code, check [Claude Usage](https://claude.ai/settings/usage). Require Ultra, included usage remaining and Usage credits off. [Disabling usage credits limits Claude to included usage](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans).
4. Enter the displayed line within one minute. Keep the account and spending settings unchanged throughout the study.

**Check usage once per provider at the start of a tracked comparison.** A declined start leaves the check due. Later requests under the same study or run ID, including eligible retries, require only a fresh `Run once` approval. Each standalone request starts with its own usage check.

**The operator checks the spending controls.** Native login status does not expose all of them. The command does not inspect billing pages, change settings or measure individual charges. A false confirmation or a concurrent settings change can expose paid usage. The client can finish a turn already in progress when a limit is reached. Office stops on a refusal and never resubmits or sends the request elsewhere.

## Separate Codex login for recovery studies

Use this only for a new, approved [Codex recovery study](subscription-review.md#separate-retry-experiment) when other sessions must keep their existing login. The Mac user still owns the pinned executable and shared reservation. The pilot uses a fixed private home at `~/.office-codex-pilot` for Codex. Other modes keep their usual login. Shell overrides cannot select a different pilot home.

Create the two directories once. If either already exists, stop and verify the existing setup. Never replace, copy or link an existing credential file.

```sh
(umask 077 && mkdir "$HOME/.office-codex-pilot" && mkdir "$HOME/.office-codex-pilot/.codex")
```

With the pinned Codex CLI installed, use [ChatGPT sign-in with local file storage](https://learn.chatgpt.com/docs/auth) in that home. Run the following in a separate terminal from a clean directory. Confirm the intended personal account in the browser. Cancel if uncertain. The environment below applies only to this command.

```sh
(umask 077 && /usr/bin/env -i HOME="$HOME/.office-codex-pilot" USER="$(/usr/bin/id -un)" \
  CODEX_HOME="$HOME/.office-codex-pilot/.codex" PATH=/usr/bin:/bin:/usr/sbin:/sbin \
  "$HOME/.npm-global/lib/node_modules/@openai/codex/node_modules/@openai/codex-darwin-arm64/vendor/aarch64-apple-darwin/bin/codex" login -c 'forced_login_method="chatgpt"' -c 'cli_auth_credentials_store="file"')
```

Use `--isolated-recovery` in place of `--recovery` from the first request through any retry. Use the same study ID for offline reports. Check the account and spending settings for that login at startup.

The login check, model request and native receipt use the same private directory. Both directories and the single regular login file must belong to the operator with no group or other permissions. Missing files or unsafe paths stop the request. Changing the login or switching modes cannot continue an existing study. Never retry an uncertain outcome. Reconcile the shared hold first.

To retire the login after all attempts are settled, run the same isolated sign-in command with `logout` in place of `login`. Keep the directory private. Never run a bare logout, archive the login with pilot reports or remove another session’s data.

## Qualifying one request

Use the same candidate revision throughout. Run the isolated denial tests first with `pnpm exec vitest run tests/unit/workers/subscription/admit.test.ts -t "prevents dispatch"`. A denied configuration must launch zero model requests. Then check the account and run the command above once for Codex. Evaluate Claude separately after the first attempt has ended and the reservation is free. Never clear an uncertain reservation to continue the exercise.

For addition, Office generates a fresh 96-bit random code locally. The client gets two numbers and the code, without the sum. It must return a single JSON field containing the same code and correct sum. A reply from another attempt fails even if the numbers happen to match. An extra answer, duplicate field, tool call or unexpected model also prevents acceptance.

For each provider, record the revision, provider, date and outcome privately. Record `completed` as passed for that attempt only. Record `disabled`, `declined`, `busy`, `limit` and `held` as inconclusive and stop. Record a `held` attempt as failed only if separate reconciliation evidence establishes a specific violation. Omit account identifiers, the code, provider output and private settings. A pass covers the local execution and observed client events. It cannot establish the final bill, count hidden provider operations or qualify unattended work.

## What Office checks

The [client pins](../server/workers/subscription/client.ts) cover the Apple Silicon native builds of Codex CLI 0.180.0 and Claude Code 2.1.358 at the installation paths in that file. A client upgrade needs a fresh review of its identity, restrictions, output and tests. Do not bypass a failed check.

The command checks native sign-in before and after confirmation, then again before releasing a result or limit. It uses the CLI's existing local sign-in, an empty disposable working directory, fixed arguments and a replacement environment. It checks the exact executable, directory, schema, environment, cancellation, deadline and exclusive claim at the shared spawn boundary. Codex uses the local file login and compares file metadata without opening it. Claude uses its native account status. The pilot rejects unsupported managed configuration and does not change machine policy.

One launch uses GPT-6 Astra at high effort or Claude Opus 5.5 at medium effort. Office checks native model evidence for both tasks. Addition requires the expected sum. A fixed review requires one valid selection for the current request, with accuracy scored separately. Codex uses only the new thread's own usage record. Claude uses its assistant message and terminal result. The command reports a disposition without printing account details or provider output. Normal native client records remain subject to the client's retention settings.

### What counts as one answer

- **Codex.** A new 0.180.0 thread can start with a [developer catalog](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/context/world_state/top_level_tools.rs#L363-L372) of available tools. Office recognizes only the initial declaration for the pinned built-ins, directly after the first task start. A tool call, tool output, late catalog, conflicting model or completion error still holds the reservation. The live stream must agree with the single native completion. The thread must record exactly one request. Any assistant message or completed agent message must also agree.
- **Claude.** The pinned client can emit a screen refresh before initialization. Office tolerates that same-session notification anywhere, including after the result. On success, it also allows same-session thinking progress counts after initialization and before the first assistant block. Neither notification can carry additional fields. Claude can also [send a separate event for each content block](https://code.claude.com/docs/en/agent-sdk/streaming-output#message-flow). One optional thinking block followed by one text block must share the same response ID, session and pinned model. The text must match the terminal result. A second answer, subagent, tool, conflicting provider or incomplete response holds the reservation.

These checks validate the reported activity. They cannot establish that a provider has no internal tools.

## Configuration checks for the pinned clients

These are offline observations on Apple Silicon. With a disposable home and working directory, a macOS sandbox denied network connections, access to ordinary host files and other executables. The denial controls ran before the checks. The fixtures contained only fabricated sign-in data. No live request was made.

- **Claude Code 2.1.358.** An API key marker in the fixture's user settings produced API login status in the control. With the pilot's common arguments, the same status query reported no login. Help for print mode confirms that `--restricted` excludes user, project and local settings while retaining managed settings and explicit overrides. Both operations also set `--safe-mode` and `--strict-mcp-config`. See the [Claude CLI reference](https://code.claude.com/docs/en/cli-reference).
- **Codex CLI 0.180.0.** [Login status](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/login.rs#L533-L569) loads configuration with command overrides and checks native auth storage. It does not accept the exec-only exclusion. Both operations explicitly select ChatGPT login, file storage and the OpenAI provider. A synthetic key login was rejected. A synthetic ChatGPT file was selected even when the fixture configured keyring storage, API login and a nonexistent provider. The control failed on the nonexistent provider. Malformed TOML stopped status. An offline exec check with a deliberately missing schema failed on that same TOML without the exclusion. With [`--ignore-user-config`](https://learn.chatgpt.com/docs/developer-commands?surface=cli) it reached the missing schema and stopped. The pilot also passes `--ignore-rules` on exec.

These checks establish the tested configuration behavior. Neither a successful status query nor a synthetic login establishes model entitlement. The operator must confirm the corresponding spending settings. A failed or conflicting identity check after a result or limit keeps the hold.

## If the run stops

- **Disabled or declined** means no model request was sent.
- **Limit** means the client reported a subscription refusal. An additional, unrecognized native error keeps the reservation on hold even when the terminal reports a limit. A confirmed limit ends that study. Wait for included usage to return before approving a new study or standalone request.
- **Busy or held** means the slot is unavailable. A single local SQLite reservation in `~/.office-subscription/manual.sqlite` covers both providers across checkouts. A preflight crash frees the lock. The slot stays closed if the process dies after it could have sent the request, or if execution is cancelled, the model changes, the addition answer is wrong, the review reply cannot be verified or safely classified or completion evidence is missing.

- **Verified review format failure** in a [tracked Claude comparison](subscription-review.md#track-a-claude-comparison) means Office recorded a completed but invalid response after all final checks. This consumes one attempt without accepting a selection. The next position requires a new manual approval.

- **Optional retry** (exit 3) applies only in a separately authorized [recovery study](subscription-review.md#separate-retry-experiment) for Codex or Claude. One additional request for this position requires a new approval. Exit 2 offers no retry. A second format failure ends the study. Never retry a limit, uncertain response or valid selection.

For a held attempt, the terminal identifies the check Office could not verify. For instance, a Codex receipt failure calls for checking the matching native record, while an account confirmation failure calls for reconciling the login. Cancellation before result verification can appear as a client exit. Cancellation during the account recheck can appear as an account confirmation failure. This label never includes a raw provider error or response. It cannot establish whether an earlier step succeeded remotely.

Preserve private [rejection diagnostics](subscription-review.md#inspect-a-rejected-claude-answer-locally) inside the pilot directory. A tracked run may have several. Preserve the entire directory during reconciliation, including any unfinished write and prior attempt records.

Do not retry an uncertain launch. Reconcile the native run and establish termination and account state first. If there is any doubt, leave the hold in place. Only after a human has confirmed no pilot process or child is running and reconciled the outcome may the operator archive the reservation directory before a fresh attempt. Never remove an active lock.

To disable the pilot, stop invoking the command. Reverting the pilot requires no service or job migration. Retain unresolved reservations for reconciliation. The [offline subscription report](subscription-report.md) cannot clear a hold or authorize a launch.
