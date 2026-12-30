# Office operations

## Orchestration and recovery

The versioned [whole-Office process and flowcharts](office-process.md) define
the shared handoff, delivery, recovery, operations and learning boundaries. Every
role uses the same runtime with its existing response contract. New QA reports
map cases to saved criterion references; historical reports retain their original
rules. Harmless presentation formatting is normalized locally without another
model turn or replaying actions. Identity, permission, evidence and Effects gates
still decide acceptance.

Every asynchronous command saves durable intent before execution. The scheduler claims one stage, rechecks its identity and authority, and releases the delivery lane between stages. Projects rotate fairly, blocked queue heads are skipped, and an eligible background notice is serviced by its fourth project claim opportunity. Verified closeout and repair continuations retain priority.

Sam owns failed PR-check diagnosis for harness-delivered GitHub jobs, including adopted PRs with no Office worktree. Saved exact-head logs drive source repairs through Alex and fresh review/QA, message-only corrections that preserve source trees, PR metadata fixes, or one evidenced transient retry per ordinary PR workflow run. Three repair attempts per delivery bound the loop. The harness owns all publication and read-back; commit rewording uses an exact-head lease and refuses signed or nonlinear history and dependent PRs. Holds, competing ownership, unavailable credentials and uncertain writes remain explicit blockers. Every repaired PR still needs current-head checks and merge readiness. Legacy native recovery and post-merge repair-issue workflows retain their existing gates.

Pausing stops workers and retains conflicting capacity until process termination is confirmed. Draining stops new claims while the claimed stage finishes. Interrupted writers and uncertain provider operations require read-back; they are never blindly replayed. Brain's native runner retains its own claim, identity, date, backoff, independent review, and publication gates.

Jira resumes distinguish a matching harness-classified read-only timeout from an interrupted action. After fresh ownership and eligibility checks, the former leaves the same stage waiting for ordinary execution; it does not reconstruct or accept missing QA results. Uncertain action receipts and unknown QA provider usage still require reconciliation, and failure history and counters remain intact.

The dispatch read-back checks eligibility and competing ownership. A verified, currently coordinated read-only helper is not a competing executor. Native QA owns its actor/tenant/test-data checks and supported browser claim, lease and intake recovery before feature actions; pending QA setup or acceptance is not evidence that dispatch itself failed. Actual access denials, unresolved approval/ownership and uncertain actions remain blocking.

For a first native Jira implementation that times out before returning a commit,
open its outbox follow-up and choose **Review saved work**. When the original worker,
source and termination can be verified, **Continue saved work (Recommended)** approves
one fresh linked copy to finish implementation, checks and commit; **Keep paused**
saves optional guidance without starting a worker. The original draft, failed checks,
uncertainty and counters stay in history. Ownership, holds, current staging and
independent review/QA still gate delivery. A changed or unverified draft stays blocked;
an interrupted continuation is never automatically repeated.

When Jira is already at the requested workflow status, the PM leaves it unchanged.
Office verifies the same issue and unchanged metadata through two native read-only
reads before accepting that handoff. An uncertain write, changed assignment or
conflicting status stays blocked; an already-satisfied status needs no repeated transition.

Jira Blocked parking sends the decision comment inside the transition request, which workflows
that require a comment on that screen need. This one write uses Jira REST with an API token read
from the login Keychain. To store it, enter
`security add-generic-password -U -s the-office-jira -a <jira-email> -w "$(pbpaste)"` in a
terminal, copy the token, then press Return. The interactive `-w` prompt cuts a token off at 128
characters. A retained commentless transition rejected with
Jira's explicit HTTP 400 comment validation stays blocked until a selected-ticket Resume
independently binds its preceding verified QA comment, complete status history and stable
issue metadata. Only that rejected effect is retired as rejected, with its original error,
dispatch time and counters preserved. It is never marked successful or resent. Missing
evidence and other uncertain writes remain blocked; normal ownership and QA still apply.

Browser-selected QA verifies a real run-owned target and native browser binding, rather
than treating an HTTP login redirect as a completed setup. A human sign-in request must
identify a visible browser window, its title, URL and button, with a live owned preview
and cleanup handoff. Project SSO callback origins and human port guidance take precedence
over choosing a free arbitrary port. Access-blocked same-head QA follows its existing
harness run and supported intake/session recovery; no other profile's state is reused.
Checks-only validation retains its existing path without starting a browser.

A pull request Joe merges himself settles its Office handoff once provider reads verify the merged PR and completed issue. The harness retires read-only handoffs, handoffs whose PR preparation ran to its end and saved no write, and finished CI repairs, retaining local repair worktrees and history. Unfinished workers, uncertain writes or board moves, merges in flight and recovery work still block retirement. Merges by anyone else keep the strict external read-back. [External session awareness](session-awareness.md) connects loaded Codex and live Claude chats to work across repositories and supplies recent user context without granting harness permission. The CMS vendor review reads official sources through the repository's registered locators with curl inside each source's allowed hosts, not WebFetch, which some vendors bot-block; paths under the retired `dev-team` installation resolve to `the-office`.

Stage capability records distinguish verified reader profiles from retained native Jira, QA, Brain, and provider workflows. Native stages remain in place until their restricted adapter passes capability parity. The command registry validates explicit check definitions and scoped subprocesses. It is available for adapter cutovers; retained native implementation stages still use their native command tools.

### Check an unfinished GitHub follow-up

A follow-up can post an issue comment or move a card before the worker stops.
Zero accepted steps tell you only that the Office did not receive a stage report.

1. In the project's Outbox, open the unfinished maintenance action for the
   original run. This action remains available for eligible stopped follow-ups
   even after a later run rechecks the project. Type a short request and select
   **Verify original run**. Keep **Run CMS maintenance** for a separately
   authorized run. It cannot check an earlier attempt.
2. Read Morgan's reply, then expand **Changes from unfinished follow-ups** in
   the GitHub Maintenance drawer. Select the time of the original follow-up.
   The list identifies each issue, links to the comment or issue and shows
   which changes GitHub confirmed at the time shown. For the stored record,
   run `pnpm office status --project PROJECT` and match the run ID under
   `maintenance.runs`. Its latest check is in `followUpReadback`.
3. Leave the run and checkpoint blocked. An unverified call may have changed
   GitHub. Preserve the original worker log, assignment, rejection and receipts.
   If access returns, use **Verify original run** again for a fresh observation.
   Never repost a comment, move a card or restart a worker to test whether an
   action landed. A missing log, an opaque script, a changed comment or a
   different card revision needs independent investigation.

A check can confirm every identified change and still leave unfinished work.
The [Office process](office-process.md#checking-a-follow-up-without-a-report)
describes what the check proves and how it handles incomplete evidence.

### History kept out of live state

A save writes the top-level parts of a project's state that changed, and nothing else. A store last written
by an earlier release still holds the whole state as one `state` row; it is kept in step while a service start
is all that has changed and removed at the first other saved change. Releases from 252f140 (2026-11-21) on read
the parts when that row is absent, so a rollback to one of them needs no restore; going further back, and what
to do when a store's two copies disagree, are in
[the process document](office-process.md#saved-state-in-parts-and-the-rollback-floor). The rollback copy
and every load still cover all of the state, so history nothing reads is moved beside the store instead
of staying in it. Ellis's reports beyond the latest 50, and the task-level timing of builds that finished at
least seven days ago (stage and job timing stays), are appended to monthly files under the project's data
folder: `archive/it-reports-YYYY-MM.jsonl` and `archive/ci-builds-YYYY-MM.jsonl`, one JSON record per
line. A record leaves state only after its archive write is confirmed, so a crash can leave a record in
both places and never in neither (`server/store/history-archive.ts`, `server/it/report-retention.ts`,
`server/time/ci-history-retention.ts`).

## Time and daily leadership

Visible running worker and build timers update every second using a shared browser clock. Ordered snapshots prevent delayed HTTP/SSE responses from restoring obsolete running states. Timers freeze when evidence expires, the page is hidden, or the connection drops, and reanchor only after fresh accepted data. Screen estimates never change recorded or published effort.

Confirmed work segments exclude heartbeat gaps. Queue wait, administrative operations, CI, and ticket elapsed time remain separate. Publication preserves the exact attempted value for reconciliation. Prospective Jira worklogs publish after their Eastern date closes and update the same identified worklog for corrections, preserving estimates.

At **5 PM America/New_York, Monday–Friday**, Avery compares every configured project's progress against Goals & Ideas. No scheduled reviews or catch-up assessments run on weekends. The review includes paused projects, evidence gaps, and Brain's current state plus latest completed result without waiting for simultaneous maintenance. Goal updates preserve human scope, titles, priorities, and unstarted ideas. Version conflicts leave the goal unchanged. Brief recaps lead with changes, blockers, and next actions; supporting evidence and earlier reviews expand on demand. Completed goals stay in a collapsed section with their details and history preserved. Joe can explicitly accept a goal as Done; automatic completion requires verified scope acceptance. Snapshots include eight daily summaries.

Provider observations include open and draft PRs as pending evidence. GitHub preserves bounded, redacted PR descriptions alongside reviews and checks on the observed head. Azure reads active PRs separately from recent history so an older open PR is not displaced by newer completed work. These are provider observations, not whole-goal acceptance. A paused project's normal provider refresh remains paused; Avery reports the age and gaps in its retained evidence.

**Slack merge channel** under Settings → Project posts one message per merged PR to a configured channel and tags up to 20 people by Slack member ID. It runs beside the direct merge notices, uses the same durable send and confirmation (from the send receipt, with a read-back only when that receipt is missing or not coherent), never backfills earlier merges, and never uses @here or @channel. Changing the channel or tags cancels unsent posts.

**Goal completion messages** under Settings → Project enable Avery’s Slack DMs separately from merge notices. A goal moving to Done queues one short message to the configured verified recipient, including owner acceptance and automatic reviews. Enabling the setting never backfills completed goals; unchanged Done goals do not notify again. Reopened goals and changed settings cancel unsent messages. Delivery uses a durable effect and is confirmed from its Slack send receipt, with a read-back only when that receipt is missing or not coherent; uncertain sends are reconciled, never resent. A project pause also pauses these messages.

**People** (the header people icon, or `P`) has two views of one persona registry, `src/contracts/people.ts`. The Directory lists each employee by department with their manager, live status and model runtime. The Org chart shows reporting lines from Joe through Avery. Each employee's drawer shows who they report to and who reports to them. To add an employee, add a registry entry. The directory, chart and department counts come from the registry, so they need no other change.

The gear opens **Settings**: Office preferences (graphics, reduced motion, keyboard shortcuts, delivery toasts, coffee-break coworkers), the read-only effective `office-config.json`, and the current project's pickup, PR closeout, Slack, goal-message and time settings. Display preferences now belong to the local service and apply to every project and browser; choices made earlier in a single browser must be selected again. The operating system's reduced-motion setting still applies. The bell and PM mailbox show status only.

A deliberate Jira QA resume can bind one acceptance plan after a retained access-only
probe. This requires a fresh eligible resume, the exact completed native QA worker
and claim, zero known provider usage, verified receipts, no unsettled effects, and
public QA Team validation of the unchanged plan and fully settled read-only calls.
The old run remains incomplete history; its artifacts, counters and results are
preserved. Feature-capable plans keep their existing recovery path. Changed
identities, active bindings, unknown mutations or usage, and finalized runs remain
blocked. The new plan still needs actual feature coverage, actor/tenant verification,
owned fixtures, native browser claims and ordinary acceptance and delivery checks.

The one-time corrected QA plan for CEC-154 ran under its approved retry. The preview
endpoint and approval command have retired. The Office keeps the saved proof,
corrected run directory, reviewed guidance, and counters alongside the original
incomplete report.

## Controlled rollout

Drain workers, confirm safe ownership boundaries, and back up SQLite stores consistently before replacing a running installation. Preserve source, assets, private bindings, uncertain effects, original failures, and goal application history. Reload, verify the expected loaded hash, then restore previous project running states. A rollback must retain any newly attempted effects and applied history.

`pnpm office release build [COMMIT]` builds one release directory, `.local/releases/<sha>`, for an exact commit (default: `origin/main` after a fetch). It exports the commit with `git archive`, refuses a Node outside the commit's `engines.node` or a pnpm other than its `packageManager`, then runs `pnpm install --frozen-lockfile --prod=false` and `pnpm build` with `HUSKY=0`. It writes `release.json` with the commit, the runtime hash the service reports as its loaded hash, the tool versions and the lockfile digest. Command shims are written without `NODE_PATH`, since pnpm would otherwise bake in the staging path. An existing release is never rebuilt. A failed build leaves nothing behind; an interrupted one can leave a hidden `.staging-*` folder, never a release, and it is not swept automatically. `pnpm office release current` reads the launchd plist and reports the release it runs, re-hashing that directory against its manifest; `active-release.json` is not consulted. It exits 0 only when that release is verified; a hand-built release without `release.json` reports `unmanifested` and exits 1. Neither command activates, restarts or deploys anything. Tailwind's class detection depends on where a build runs, so two builds of one commit in different directories can differ in `dist`; the manifest binds the files actually built.

`pnpm office deploy COMMIT` replaces the running release with a built, verified one: it takes the deployment fence, waits for the service to be idle, stops it, backs up the stores, installs the plist for the target, starts it, checks `/api/health` for the target's hash and records it in `active-release.json` before releasing the fence. A busy service is fenced first and stopped only once its work in flight has drained, within `--idle-minutes` (default 5); otherwise the fence is released and nothing else changes. The command first refuses a target that does not descend from the release floor (`server/release/release-floor.ts`), the oldest commit whose release can read the stores as they are saved; `--below-floor` skips that check. A failed start is rolled back to the previous release only when no store changed; otherwise it leaves a STOP record and the service fenced for a person. `pnpm office deploy status` shows the controller pin, any STOP record and recent operations; `deploy resume OPERATION`, `deploy end OPERATION` and `deploy pin COMMIT` are described in [the deployment guide](deployment.md), with the one-time bootstrap.

On macOS, `pnpm service:install` installs the local login service. The checkout is named `the-office`; the service derives its paths from the checkout location. Existing installations retain local historical artifact references during a directory rename. After retiring the old `dev-team` link, `.local/installation-rename.json` records its verified original identity and the physical installation identity. Recovery uses that receipt to locate owned job evidence under `the-office` while preserving the original records; it rejects a changed receipt, replaced installation, or recreated alias during handoff.

CTO writing standard: each review is a short, complete summary (up to 120 words), naming the goals, meaningful changes, important blockers and next actions. A finished **project review** is never labeled as a completed goal. Goal updates are limited to 350 characters and three short blockers; exact technical evidence remains in supporting notes. Historical reviews can receive an editorial briefing through `saveReviewBriefing`, which validates complete goal coverage and preserves the original assessment, state, and evidence. Historical goal cards distinguish the status at that review from a later completion.

Ellis projects current IT follow-ups from the latest local work state on every snapshot. A verified retired native-delivery mirror stops appearing as an active fault while its original report, retry budget and failure history remain. Active work and unsettled effects prevent retirement from resolving a diagnostic. IT findings become unverified after 150 seconds without a completed check; old reports stay in history and cannot claim a current all-clear. Health responses are bound to the selected project.

The IT panel separates an unavailable active-session check from unresolved shutdown investigations of earlier worker runs. Those investigations show their own last-update dates and diagnosis counts, with the original technical reports expandable. A new IT check does not refresh an old diagnosis or settle its cause; delivery status remains a separate check.

Dependabot, Renovate (pin-courier), and canonical wiki automation PRs use the existing bot identity and content qualification, then go directly to required current-head GitHub checks and repository merge rules. Office adds no model review or local QA cycle for these PRs. Holds, competing work, uncertain writes and normal post-merge Actions and queue closeout remain enforced.

An explicit **Start** also authorizes a new issue's first Backlog → In progress transition. That permission is bound to the admitted job and ends after its first board transition or source work. Automatic pickup cannot use it; Block, Done and a later human return to Backlog remain protected.

Parking moves the issue card and the pull request's card to Block. A person releases the park by moving the issue card back; the harness then moves the pull request's card it parked, when its own verified write to Block is the last thing it did to that card; finding a card already in Block is not a move. An issue card in Block is never moved by the harness.

Native Codex Slack workers disable unused desktop/browser tools per child while retaining connected Slack tools. This does not change saved settings, writer uncertainty, process-group settlement or independent message verification. Original failures remain historical evidence.
