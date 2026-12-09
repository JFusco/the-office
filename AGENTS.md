# The Office — agent working agreement

## File standards

- **Split by responsibility.** One file owns one job: a single harness operation, a
  single policy check, a single projection. If a file needs a second "and" to describe
  it, split it.
- **No monolithic files.** Do not grow existing large modules (for example
  `server/github-delivery.ts`, `server/coordination.ts`). Add new behavior in a new
  small module and keep the change in the large file to a call site.
- **Small and testable.** Prefer pure functions and explicit inputs (`store`, `job`,
  injected `execute`) over hidden state. Every new module has a focused unit test that
  runs against an isolated store and an injected command runner, never live providers.
- **Organized in folders by domain.** Group modules by what they are about, not by
  layer. Server domains live under `server/<domain>/` (for example
  `server/delivery/` for ticket delivery harness operations). Tests mirror the source
  tree under `tests/unit/<domain>/`.
- **Name files for what they do.** `publish-pr.ts`, `move-lane.ts`, `admission.ts`,
  not `utils.ts` or `helpers.ts`. Never create layer folders such as `utils/`,
  `services/`, `helpers/` or `types/`.
- **Name no single ticket in code.** Do not write one ticket, job or project into
  `server/` when a shared mechanism can carry the task.
  `tests/unit/tooling/ticket-identity-ratchet.test.ts` pins the current counts, the
  `TicketJob` fields and the resume routes. Lower a pin when its count falls; raise
  one only with the reason in the pull request.

Server domains (entry points `server/index.ts`, `server/dev.ts`, `server/cli.ts`, `server/overseer.ts` stay at the root):

```text
server/
  office/          service identity: config, projects, project policy, security, clock, health, revision,
                   release identity, service lock, deployment fence and timers
    http/          API routes, office commands, static UI, responses
  store/           persistence: store, schema, migrations, effects, admission journal, evidence
                   artifacts, recovery
  triage/          provider-specific automatic intake, project settings and the admission authority
  scheduling/      dispatch: scheduler, scheduled work, coordinator (poll, tick, pump), requests
  workers/         model workers: runtime, process, Claude/Codex adapters, profiles, lanes
  delivery/        GitHub ticket delivery
    pipeline/      GitHubDelivery, stage prompts, task assembly, result acceptance, PR observation
    harness/       hands-off scope, write guards, effects wrapper, harness stages
    intake/        deterministic admission, PR discovery, pickup policy
    candidate/     worktree creation
    attempts/      restart of a dead writer run from the accepted head, worktree salvage, backoff
    publication/   PR body, publish, promote, draft/prepare stages
    board/         project board lanes
    readiness/     merge readiness, checks, merge approval
    repairs/       repair budgets and dispatch, conflict repair
    findings/      advisory findings, repair scope
    parking/       Block-lane decisions and resume
    closeout/      harness closeout
    recovery/      reconciliation of legacy records (closeout, implementation, preparation,
                   scope repair, validation)
  comments/        what the Office writes on tickets, issues and PRs: one readable shape, plain wording,
                   the words a provider stored
  jira-azure/      Jira and Azure delivery: workflow, mailbox, pilot delivery, stage runner,
                   Jira Blocked parking, promotion pull request and production deploy
  github/          GitHub provider adapters
  pipelines/       every Azure pipeline and GitHub Actions workflow with its latest runs, and the
                   changes between passing and failing
  maintenance/     project maintenance and Brain native runs
  leadership/      CTO daily review and goals
  conversations/   team conversations, outbox, notifications, Slack
  time/            time accounting and publication
  telemetry/       model routes, usage capture and estimated cost (price table, rollout and
                   result parsing, run accounting, Claude backfill)
  operations/      harness operation retention
  it/              IT specialist: per-project check context, recovery attempts, delivery
                   recoveries, recovery ledger, reports
  incidents/       office-wide incident ledger: observation of stopped work, cause identity,
                   expected waits, research eligibility; write-back of repair starts and fix
                   bindings, the `pnpm office incident` command, recognition of a bound fix
                   in the release the service runs and its withdrawal when that release no
                   longer holds it, evidence packets, and false-positive
                   dismissals that lapse when their cited code or covered stops change
    repair/        repair waits: the marker in a project's store for stopped work a repair in
                   progress covers, its admission and 48-hour expiry, and the effective cause;
                   resume after a fix: the closed inventory of resume routes, the Office-wide
                   switch for automatic repair resumes, how each bound subject stands, the
                   admission of one resume per subject and fix in its project (a recovery
                   request for a GitHub job, the ticket's own resume for a Jira/Azure ticket),
                   the outcome recorded for each resume admitted, and the move of an incident
                   to verified or recurred from those outcomes
    sources/       one collector per signal: stopped work, worker failures, IT recoveries and
                   investigations, improvement proposals, provider errors, Slack deliveries, outbox
    settlement/    stale-state settlement for the Overseer: the closed gate, the route, the Office's
                   reading of what it would settle, the three local mappings (Slack supersession,
                   conversation reconciliation, incomplete-history retirement), receipts and outcomes
  release/         release builds and identity: exact-commit build, release.json manifest,
                   the release launchd runs; deployment: controller pin and launcher, the
                   release floor a deploy does not go below, deploy lock and journal, fence
                   hold, idle wait, stop, store backup and snapshot, plist install, start,
                   verification, active-release record, rollback, STOP
  overseer/        the Overseer repair runner, outside the Office service (`area:repair`): one
                   observe-only pass, its root and private folders, pass lock, STOP and pause,
                   read-only Office client, outage journal, selection of the incident in flight,
                   and the `pnpm office overseer` controls
tests/unit/        mirrors server/ (plus ui/ for src/ logic)
```

UI domains (`src/main.tsx`, `src/shared.ts`, `src/style.css`, `tokens/`, `ui/`, `contracts/` stay put):

```text
src/
  office/          app shell, live snapshot hook, inspector, settings
  scene/           3D office scene, avatar motion, agent activity
  timing/          live clocks and time book
  work/            delivery queues, summaries, approvals, GitHub panel
  leadership/      CTO review and goals
  conversations/   team conversation panel
  health/          service health and IT agent
  people/          employee directory, org chart and reporting lines (registry: contracts/people.ts)
```

## Harness and agent boundaries

- Keep the shared [Office process](docs/office-process.md) in sync when changing
  stage order, ownership, recovery or publication boundaries. Reuse the existing
  runtime, claims and Effects; role-specific payloads do not create another
  orchestrator. Ship changed contracts, compatible historical readers and their
  behavioral checks together.
- The Overseer (`server/overseer.ts`, `server/overseer/`) is the one authorized
  exception to that rule: an independently supervised repair orchestrator with
  constrained model invocation, because it must operate when the Office service is
  broken. Today it only observes and invokes no model. It takes no Office scheduler
  claims, changes live Office state only through validated Office routes, and routes
  external mutations through the existing Effects. The exception gives ordinary
  Office employees and configured project delivery no other dispatch path; they keep
  the shared runtime and claims.
- The Overseer may settle a stale alert source only through the validated Office
  incident settlement route (`server/incidents/settle-stale-state.ts`). Its three
  operations are `supersede-slack-delivery` for an explicitly bound replacement,
  `reconcile-conversation` for a proven answered retry, and `retire-incomplete-history`
  for an eligible exact record. The Office revalidates current evidence and records the
  Overseer actor, incident and event. Writes are limited to the named local
  dispositions, their source-bound investigation resolutions, derived outbox, local
  audit and incident ledger. Sending, deleting, retrying, resuming and taking scheduler
  claims are outside this grant. Holds, unresolved questions, unsupported work and
  other uncertain effects stay protected. Housekept records settlement of the alert
  source, not a repaired defect. Live settlement and readers ship disabled
  (`staleStateSettlementGate`, `modelDispatchGate`); activation requires Joe's separate
  go-ahead.

- Models decide: research, implementation, review verdicts, repair content.
- The deterministic harness acts: worktrees, pushes, PR creation and promotion, board
  lanes, merges, issue closure, comments, time publication.
- Every external mutation goes through `server/store/effects.ts` (durable intent, preflight,
  single dispatch, read-back). An uncertain effect is reconciled by read-back, never
  resent. One exception: GitHub board hours are an absolute total, so a write read back as
  never landed after it settled is written once more (`server/time/time-readback.ts`); a
  second miss in a row for the same ticket, with no verified write between them, goes to Joe.
  A GitHub hours sync that stops before it writes anything sent nothing and is tried
  again with growing pauses (`server/time/unsent-time.ts`); that is not a resend.
  Board estimated cost (`Est. Cost (USD)`) is an absolute total too: a write read back as
  never landed (the board still at the cost from before it, on a read begun ten minutes or more
  after the attempt) is queued once more under a fresh intent, which writes only if the board
  still lacks the total; the first value is kept as the Office's own in case it lands late
  (`server/telemetry/cost-readback.ts`). A second miss for the ticket, and any other board
  value, stay uncertain: read-back goes on and can still verify the write, and nothing more is
  sent without Joe.
  A second exception: deleting a delivered candidate's remote branch a second time changes
  nothing more, so a delete read back as never landed (the branch still at the delivered head, ten minutes after
  the attempt, every removal guard passing) is sent once more under a fresh intent
  (`server/delivery/harness/resend-not-landed.ts`); a second miss for the branch goes to Joe.
  The delete goes through the provider API, not a push, so no repository hook runs.
  A Slack send is confirmed from its own send receipt when the receipt is a coherent Slack
  message link for the saved target: a `D` conversation for a person, the saved channel for a
  channel post, and a timestamp no more than five seconds before the delivery
  (`server/conversations/slack/send-receipt.ts`). It is read back only when that receipt is
  missing or not coherent, and it is never resent.
- A hands-off GitHub writer stage whose run died restarts from the accepted head
  (`server/delivery/attempts/`): the abandoned work is kept under a local ref, the worktree is
  reset, and nothing is pushed. This re-runs a model stage; it never resends an Effect. A
  `release-writer` repair resume after a verified fix grants that run one restart beyond the
  ordinary allowance, spent in the same write that records it; counters and salvage refs are kept.
- Only `holds` in the local office config and structured `prerequisites` gate work.
  Model-written findings are advisory unless the model returns a blocking `outcome`.

## Verification

- `pnpm test` (unit, isolated stores) and `pnpm build` must pass, locally or on hosted
  CI, before a change is merged.
- Browser tests (`pnpm test:browser`) use the synthetic fixture server by default.
- Office harness workers (delivery stages) commit on their owned branch only and never
  push, open a PR, merge or release; the harness publishes after review.
- Interactive sessions Joe drives in this repository hold a standing grant (2026-10-31)
  to commit, push, open and merge PRs through the Git delivery flow below: keep
  `pnpm test` and `pnpm build` green, put a review on record, merge once checks pass,
  then delete the branch and any worktree (Joe extended this to automatic merge and
  cleanup, 2026-11-18). Deploy to the launchd service only when `/api/health` reports
  `busy: false`. Other repositories and releases outside the Office's guarded merge
  still need Joe.

## GitHub issue area labels

Every new issue created with `github-issue-creator`, including delivery-tracking
issues, must include at least one applicable `area:` label in addition to its
issue-kind labels (such as `bug`, `enhancement` or `documentation`). Select areas
from the actual requested work and affected behavior, not incidental mentions.
Use multiple areas only when each is a substantive part of the issue scope.

Before filing, list the repository's labels and resolve the selected names exactly.
Use this taxonomy for `JFusco/the-office`; the areas follow the server and UI domains
above:

| Area label | Use for |
| --- | --- |
| `area:office` | Service identity: config, projects, project policy, security, health, HTTP routes |
| `area:store` | Persistence, schema, migrations, Effects, evidence artifacts and recovery |
| `area:scheduling` | Scheduler, scheduled work, coordinator poll/tick/pump and requests |
| `area:workers` | Model workers: runtime, process, Claude/Codex adapters, profiles, lanes |
| `area:delivery` | GitHub ticket delivery harness: intake, publication, readiness, repairs, closeout |
| `area:cec` | Jira and Azure delivery: workflow, mailbox, stage runner, Jira parking |
| `area:comments` | What the Office writes on tickets, issues and PRs |
| `area:github` | GitHub provider adapters |
| `area:qa` | Office QA protocol and browser QA guidance |
| `area:maintenance` | Project maintenance and Brain native runs |
| `area:leadership` | CTO daily review and goals |
| `area:conversations` | Team conversations, outbox, notifications and Slack |
| `area:time` | Time accounting and publication |
| `area:telemetry` | Model routes, usage capture and estimated cost |
| `area:operations` | Harness operation retention |
| `area:it` | IT specialist: checks, recoveries, recovery ledger and reports |
| `area:repair` | Incident ledger, repair wait and resume, the Overseer runner |
| `area:knowledge` | Lessons, retrospectives and improvement proposals |
| `area:features` | Feature planning, handoff and release |
| `area:ui` | The browser app under `src/`: scene, panels, settings and work views |
| `area:tooling` | Build, CI, dependencies, scripts, hooks and test infrastructure |
| `area:docs` | README, `docs/`, `AGENTS.md` and repository skills |

Add other areas only for independently affected subsystems; a change that calls
shared code is not also in that code's area. If no existing area fits, ask for a
label decision before filing. Never create, rename or substitute labels without
authorization, and do not silently omit the required area. Read the saved issue back
and verify its exact labels, including at least one area, before continuing.

## Git delivery flow

For repository changes that include delivery, complete this sequence:

1. Confirm the worktree is safe to switch, then switch to `main` and run
   `git pull --ff-only` so the branch point is the current remote main, then run
   `pnpm install` so the Husky hooks and commitlint are present. If
   another session owns the checkout or local work must remain in place, fetch
   current `origin/main` and use an isolated worktree. Preserve unrelated edits;
   never reset or discard work.
2. Create one actionable GitHub issue with the repository's labels, including an
   `area:` label, using the `github-issue-creator` workflow (or reuse the issue the
   request names), and read the saved issue back before creating downstream
   artifacts. When this session will deliver the issue itself, move its project
   card to `In progress` once GitHub shows it in `Backlog`, and read the card
   back; do not wait for a card that is already elsewhere or never appears.
   The Office picks up only a `Backlog` or `Ready` card, so this keeps it from
   starting the same work, but the move can lose to a poll already in flight.
   If the card or the issue's timeline shows `Ready`, or the Office has a job
   for it, stop and tell Joe; the move does not cancel work the Office already
   admitted.
3. Create `codex/<issue-number>-<short-slug>` from that updated `main`.
4. Implement only the issue scope. Before pushing, run the type-check and the
   test suites the change touches. Run the full `pnpm run verify:ci` (`pnpm build`
   and `pnpm test`) locally when the machine can finish it in reasonable time;
   otherwise hosted CI is the full gate, and the pull request says so. Never run
   two gates at once on this machine. Update `docs/office-process.md` in the same
   delivery when stage order, ownership, recovery or publication boundaries
   change.
5. Commit with a valid conventional message (`type(scope): subject`, lower-case
   scope, subject at most 50 characters, body lines at most 72), then push the
   issue branch with ordinary Git commands. Never push directly to `main`.
6. Open a pull request with a conventional title and the canonical
   `.github/pull_request_template.md` body. Keep its level-two headings exactly
   once and in order; replace every placeholder with meaningful content,
   include `Closes #<issue-number>`, record verification and risk/rollback,
   and complete every required checkbox. When PR Quality supplies the full gate,
   use the template’s pending wording on the CI item and update it once green. Run `pnpm run lint:pr < body.md`
   before opening the PR and read the saved PR back afterward. CI validates the
   body again.
7. Put a review on record, watch CI and fix failures. Once every check passes,
   merge the PR with `gh pr merge --merge` and synchronize local `main`. Leave
   failed PRs open; never merge failed checks or bypass branch protections.
8. Once a PR merges, by the Office, an agent or Joe, clean up what the
   delivery created: delete the remote branch if GitHub kept it, the local
   branch and any worktree used for it, and remove scratch or temporary files
   the delivery left outside the repository. Delete only when the PR merged
   and the branch tip is the merged head; ask before removing a worktree with
   uncommitted changes. Never delete an unmerged branch.

Keep the Husky hooks enabled. `commit-msg` runs `pnpm run lint:commit` against the
shared `commitlint.config.cjs`; `pre-push` rejects any update targeting `main`,
including explicit refspecs and multi-ref pushes. CI repeats the PR body, PR title
and commit-range checks (`.github/workflows/commitlint.yml`) and runs
`pnpm run verify:ci` (`.github/workflows/quality.yml`). `--no-verify` is not a routine
delivery workaround.

Quality classifies the full PR merge result. When a previously successful full
Quality run on the same branch covered an identical tree, or the only changes
since that run are ordinary edits to the generated wiki graph/connections and
added or edited PR journal Markdown, Quality can cite that run and skip the build
and macOS suite. The same comparison applies to the landed merge on main.
The ordinary PR wiki integrity and commit checks still run.
Use normal PR checks for those refreshes. Manual Quality dispatch always runs
the full suite. Missing evidence or other changes select full CI.

## Graphify repository workflow

Use the repository-local [Graphify skill](.agents/skills/graphify/SKILL.md) for the
shared code map of `server/`, `src/` and `scripts/`. Exact behavior comes from source;
rationale comes from `docs/`, this file, and the [Office wiki topic index](wiki/office.md).
Use Graphify 0.9.105. Run `pnpm install` to activate Husky. In a persistent
development checkout, run `graphify hook install` for local previews and the
`graph.json` merge driver. Keep ordinary validation hooks active in every checkout.
Graphify skips linked worktrees, including the harness's delivery worktrees. Set
`GRAPHIFY_SKIP_HOOK=1` for Git operations in standalone disposable editor checkouts.
Shared map PRs track only `graph.json`, `graph.html`, `GRAPH_REPORT.md`, `.graphify_analysis.json`,
`.graphify_labels.json` and its `.sig`; `manifest.json`, caches and backups stay local.
Keep `graphify-out/memory/` empty and review background graph changes before staging.
Do not install Graphify agent tool hooks. The
[Graphify refresh workflow](.github/workflows/graphify-refresh.yml) publishes
the shared map through a checked map-only PR after mapped source reaches `main`.

<!-- wiki-skill:start -->
## Context wiki

Use `wiki/` as this repository's durable record of executed plans, decisions, and substantive change history. Never bulk-load `wiki/`.

- For an exact current-code, file, symbol, or command question, inspect the named source or use targeted source `rg`; do not load history.
- For a direct single-topic history or rationale question, start at `wiki/INDEX.md` when it exists and open only the page it routes to.
- Only for a cross-page why, wiring, ownership, or impact question, run `node scripts/wiki/navigate.cjs --intent why --query "<terms>"` before opening wiki pages. Use `wiring` for ownership/dependencies and `impact` for change scope.
- Query with exact slugs, identifiers, symbols, or repository-qualified GitHub references. Never use a bare issue or PR number such as `#123`.
- When both endpoints are known, use exact `--from` and `--to` node IDs.
- Trust the router's deterministic weighted shortest route, which accounts for relationship cost, hubs, and page bytes. Open only its itinerary; never add candidates, neighbors, or adjacent pages.
- Read itinerary pages sequentially, never speculatively in parallel, and stop as soon as the answer is grounded.
- If resolution is ambiguous, rerun with one returned exact ID; never open every candidate.
- Never use `grep`, `find`, or recursive `rg` as initial wiki discovery. After a router miss, run at most one root-scoped exact search: `rg -n --fixed-strings "<exact term>" wiki/`. If it fails, inspect one known source path or ask one focused question; never widen the search.
- Never read generated graph JSON directly.
- After executing a Claude, Codex, or Cursor plan, archive it and add the journal/topic updates in the same delivery per `wiki/MECHANICS.md`.
- Run `node scripts/wiki/discover-plans.cjs` to recover missed plans, `node scripts/wiki/build-graph.cjs` after wiki edits, and `node scripts/wiki/check.cjs` before completion.
- The Sigma.js graph indexes only Markdown under `wiki/`; never add code nodes.

This managed block was installed for Codex, Cursor, and Claude (via `@AGENTS.md` in `CLAUDE.md`).
<!-- wiki-skill:end -->
