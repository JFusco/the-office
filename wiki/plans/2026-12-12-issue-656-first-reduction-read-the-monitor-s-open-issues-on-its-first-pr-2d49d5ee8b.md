---
status: "partial"
executed: true
evidence: ["JFusco/the-office#1685 delivers the Changes, Tests and Documentation sections: server/github/open-issue-list.ts and tests/unit/github/monitor-open-issues.test.ts; the post-deploy hour is not yet measured"]
source_tool: "claude"
source: "review-plan 31bff869-af54-4fb7-99c0-11172b6c7e91"
topics: ["office-ui-and-telemetry"]
digest: "2d49d5ee8b887d42f27a5d423988b44acfab99616d5ceac92bf4f50a11c10823"
---

# Issue 656, first reduction: read the monitor's open issues on its first PR inventory request

Plan only; nothing here is implemented. Written against `main` at `cfa26498` on 2026-12-12. Reviewed with
`/review-plan` (run `31bff869-af54-4fb7-99c0-11172b6c7e91`: research, independent review, one refinement,
recheck passed on all eleven findings) and then read independently by Codex Astra 6.3 at high effort (no
blocker, four warnings and two suggestions, all taken). Dispositions are in the review record.

## Goal

On each refresh the GitHub monitor reads a repository's open issues with a REST list request and its open pull
requests with a GraphQL inventory request. Read the open issues on the first page of that inventory request
instead. Keep today's REST list as the fallback when that page cannot prove it holds the complete list.

Expected, to be confirmed by a measured hour and not claimed before it: one REST list traversal fewer per
refresh per project. At one page per traversal that is about 29 pages per idle project-hour and 58 per active
one, with no added request and no added GraphQL point.

## Non-goals

- No change to the refresh cadence, the assignment poll, alert and adoption reads, the workflow catalog, the
  Actions runs read or merge notices.
- Nothing is kept across refreshes, claims, readers or restarts. Conditional REST reuse stays deferred to
  issue 629. The two reviewed and rejected candidates (reuse of a retained workflow catalog; merge-notice
  deadlines carried across restarts) stay rejected.
- No retry of the first inventory page without the issue list. No GraphQL pagination of issues.
- No new dependency, persistent field, schema migration, `TicketJob` field, route, resume or recovery route, or
  operator command. `GitHubState`, `Ticket`, readiness, approval, merge, closeout and every Effect read-back are
  unchanged.
- This delivery does not close issue 656.

## Evidence

Read-only probes on 2026-12-12, with the operator's `gh` login:

- **Cost.** The inventory's exact first-page query reported `rateLimit.cost` 1 with and without the issue list
  on seven repositories, two of them with more than 5,000 open issues.
- **Latency.** With the issue list the request took 0.33–0.72 s on five small repositories and 2.64–3.51 s on
  the two large ones (2.48–2.80 s without it), against the inventory's 8-second page budget.
- **Equality.** On five small repositories (19 open issues) the rows the monitor publishes (number, title,
  state, URL, update time) were identical, in the same order, from the REST list with pull requests removed and
  from the GraphQL list.
- **Issues disabled.** On one public repository with issues turned off, GraphQL answered an empty, complete
  list with no error, and the REST list answered 200.
- **Actions runs cannot move.** GraphQL has no repository-level list of workflow runs, so that REST read stays.

These support a trial. They are not a measurement of the deployed change.

Who reads the monitor's issue rows (`store.state.github.issues`, and the tickets projected from them):

- the UI and ticket summaries;
- candidate hints for PR discovery (`server/delivery/intake/pr-discovery.ts:28-48`), which authorizes each
  candidate through `linkedPickup` with its own poll evidence and live reads;
- "this ticket is closed" checks on the projected ticket status: Outbox questions
  (`server/conversations/outbox.ts:180-184`), stopped recovery requests and failed IT reports kept as history
  (`server/operations/stale-records.ts:20-23,98-101`, `server/scheduling/scheduled-work.ts:143-149`), and goal
  reviews, which compare the ticket's update time as an exact string (`server/leadership/goal-reviews.ts:34-37`).

A row from the new list can only say `open`. A ticket still becomes `closed` only through the by-number
`issues/N` read the monitor already makes for an issue that left the list (`server/github/github.ts:102`), or
through the REST fallback. Closeout reads `issues/N` and the board live
(`server/delivery/pipeline/accept-stage-result.ts:359-369`). Merge preflight and verification stay live. The
assignment poll keeps its own reads. None of those callers changes.

## Changes

### 1. New module `server/github/open-issue-list.ts`

One job: the open-issue list read beside a repository's pull requests, and the proof that it is complete.

- `OPEN_ISSUES`, the fixed selection
  `issues(states:[OPEN],first:100,orderBy:{field:CREATED_AT,direction:DESC}){totalCount pageInfo{hasNextPage endCursor} nodes{id number title url state updatedAt}}`.
- `listedOpenIssues(repositoryNode: unknown, repository: string)` returns rows in the shape the monitor already
  consumes (`number`, `title`, `state: 'open'`, `html_url`, `updated_at`), in the order received, or `undefined`.
- It returns rows only when all of these hold: `issues.nodes` is an array of 0 to 100 entries;
  `pageInfo.hasNextPage === false`; `totalCount` is an integer equal to the array length; every node is a
  non-null object with a distinct non-empty string `id`, a distinct positive safe integer `number`, a string
  `title`, `state === 'OPEN'`, `url` exactly `https://github.com/<repository>/issues/<number>`, and an
  `updatedAt` in the form `YYYY-MM-DDTHH:MM:SSZ` that parses to a date (the form the REST list returns, kept as
  the original string).
- A proven empty list returns `[]`. Anything missing, partial or malformed returns `undefined` for the whole
  list; it never throws and never returns part of a list.

### 2. `server/github/pr-observation-query.ts`

- Build the root query from a private function so that `ROOT_QUERY` stays byte for byte what it is today, and
  export a second constant, `ROOT_WITH_ISSUES_QUERY`, with `OPEN_ISSUES` inserted once, immediately after
  `nameWithOwner` inside `repository`.
- Every PR selection, ordering, page size, child query and the `rateLimit` selection is unchanged. The larger
  root's declared connection bound is 5,320 nodes (5,220 today plus 100 issues) against `NODE_LIMIT` 500,000.

### 3. `server/github/pr-observation-graphql.ts`

- `readOpenPRs(store, execute, check, firstRepository?: (repository: unknown) => void)`.
- When `firstRepository` is given, the first root request (no `after` cursor) sends `ROOT_WITH_ISSUES_QUERY`,
  and the callback receives the repository node once, after `repositoryOf` has verified it. Later root pages
  send `ROOT_QUERY`.
- Without the argument every request is exactly today's. The `--include` flag, the `pr-root` and `pr-child`
  operation markers, the quota check before each request, child bindings, pagination and final coverage checks
  are unchanged.

### 4. `server/github/github.ts`: call site only

In `GitHubMonitor.observe`:

- Run two reads in parallel, `readOpenPRs(..., repository => { listed = listedOpenIssues(repository, this.store.project.repository); })`
  and the Actions runs read, wait for both, and rethrow the first rejection in that order. The callback writes
  only a local variable.
- After both succeed: use `listed` when it is defined, including `[]`. When it is `undefined`, call `check()`
  and then make today's read, `this.api('issues?state=open&per_page=100', true)`. Never mix rows from the two
  sources.
- Everything after that is unchanged: the pull-request filter, the checked `issues/N` read for each previously
  open issue missing from the list, terminal PR reads, the board read, the final quota check, publication,
  tickets, and the `catch` and `finally` blocks.

No change to `projectGraphql`, `endpoint-family.ts`, `call-ledger.ts` or `provider-observation.ts`. A fallback
read is counted where the list is counted today (`monitor` / `issues`).

### Behavior compared with today

| Condition | Today | After |
| --- | --- | --- |
| Complete, valid issue list on the first page | REST list sent every refresh | List used; no REST list |
| List missing, malformed or incomplete (including more than 100 open issues) | REST list sent in parallel | After the inventory and Actions reads succeed and quota admits it, the full REST list is read |
| GraphQL `errors` caused only by the issue selection | REST list and PR inventory are independent and can both succeed | The whole inventory request fails; the monitor is blocked with the provider's message; the pipelines read is skipped. No fallback, no retry |
| Inventory or Actions read fails while the list would succeed | List already sent; observation blocked | Same failure; the list is not sent |
| REST list fails and the inventory raises `PRInventoryError` | REST error wins; `observationFailure` cleared | Inventory error wins; `observationFailure` is `pr-inventory`; the Outbox shows its inventory action |
| REST list fails and the inventory meets a quota hold | REST error wins; observation blocked | The hold wins: a deferral; prior observation restored, or a first observation left absent |
| REST list and Actions read would both fail | REST error wins | Actions error wins; the list is not sent |
| The fallback read fails | (the list read failing) blocked; prior rows kept | Blocked with the list error; prior rows, tickets and observation time kept |
| Quota hold at entry, or met during a checked read | No read at entry; a mid-read hold restores the prior state | Same, plus a check before the fallback |

The changed precedence is accepted: the inventory error is the more specific one. A blocked or deferred
monitor leaves the prior pipelines observation in place, as today.

## Data persisted

None. The issue rows live in one local variable inside one `observe` call. No store field, schema, contract or
health field changes.

## Tests

All run against isolated stores and injected command runners; no live provider.

- **New `tests/unit/github/open-issue-list.test.ts`.** REST-shaped rows in received order; a complete empty
  list; a complete 100-node list; rejection of a self-consistent 101-node list; missing or non-array `nodes`;
  a null node; `hasNextPage` absent or `true`; missing, non-integer or mismatched `totalCount`; missing or
  duplicate ids; invalid or duplicate numbers; a URL for another repository; a row that is not `OPEN`; a
  missing title; an unparseable timestamp and a parseable one in the wrong form (`2026`); malformed outer
  values, none of which throws.
- **`tests/unit/github/pr-observation-query.test.ts`.** Pin `ROOT_QUERY` to today's literal. Write the expected
  issue selection independently in the test and require `ROOT_WITH_ISSUES_QUERY` to equal that literal with the
  selection inserted exactly once. Check the `rateLimit` selection and the 5,320 bound.
- **`tests/unit/github/support/pull-fixtures.ts`.** `graphqlPulls.respond` and `isInventoryQuery` both recognize
  the two root strings. The first-page answer carries an issue connection only when a fixture supplies one, so
  existing fixtures and `noOpenPRs` exercise the fallback.
- **`tests/unit/github/pr-observation-graphql.test.ts`.** Map both root strings to `root` and keep the query
  strings actually sent. With the callback and the 25-PR fixture: one larger root, two ordinary roots, child
  queries, variables, operation markers, request count and quota checks unchanged; the callback called once
  with the verified repository, and not at all on a wrong-repository answer. Without the callback: today's
  requests exactly.
- **New `tests/unit/github/monitor-open-issues.test.ts`.** The real monitor, with the queries it emits (no
  override of `GitHubMonitor.api`), an independent REST-shaped fixture that includes a pull-request row, and a
  controlled clock (same time for both paths in a round, advanced between rounds).
  - Over two refreshes with a new issue, an edited title and a closure: the observation, issue rows, PRs and
    tickets equal those of the REST path; no REST list call on a complete page, including a complete empty
    one; exactly one `issues/N` read for the issue that left the list, and its closed state published.
  - A complete page omits a previously open issue whose `issues/N` read still says open: its row and ticket are
    kept as open.
  - That `issues/N` read fails: blocked, nothing published, prior rows and tickets kept.
  - A partial page carrying a conflicting title: one full REST read with both pagination flags, dispatched only
    after the inventory and Actions reads have both completed (proved with separately controlled promises); the
    REST projection is published and the partial title appears nowhere.
  - That fallback read fails: the list error, blocked, prior rows, tickets and observation time kept, no
    `issues/N` read.
  - A hold raised just before the fallback: the hold is returned, no REST list call, prior evidence restored;
    a first observation stays absent.
  - Actions read rejects while the list is unavailable: no REST list call, nothing published.
  - A valid, changed first page is captured and a later PR root then fails coverage:
    `observationFailure === 'pr-inventory'`, prior rows and tickets kept, no REST list call.
  - A valid, changed first page is captured and quota then stops a later PR request: no REST list call, nothing
    published, and the next admitted refresh reads the first page again.
  - First-page data with a top-level GraphQL error for the issue selection: blocked with that message, no
    inventory marker, no ordinary-root retry, no REST list call.
- **Through `Engine.observe`** (as `tests/unit/scheduling/deferred-observation.test.ts` drives it): the same
  issue-selection error makes no `actions/workflows` request, next to a successful control observation that
  does reach it. In the existing held-inventory case there, assert no REST list call before the reset.
- **Existing suites to keep green:** `tests/unit/github/pr-evidence.test.ts`, `pr-transitions.test.ts`,
  `tests/unit/scheduling/deferred-observation.test.ts`, `offices-github-calls.test.ts`,
  `assignment-board-hold.test.ts`, `tests/unit/office/projects.test.ts` and
  `tests/unit/delivery/board/github-board.test.ts`. Their monitor fixtures carry no issue connection, so a
  successful observation must reach the REST fallback and finish `idle`. Change only call sequences that pin
  the list's position or its dispatch during a failed or held inventory, and name those edits in the pull
  request.

## Documentation and delivery

- `docs/office-process.md`, "GitHub call accounting" and "Settled GitHub reads": the issue list on the first
  inventory page, its completeness proof, the checked REST fallback, the whole-request failure, the unchanged
  `issues/N` reads and decision reads; and that `monitor` / `issues` now counts fallback reads only.
- Archive the executed plan and add the journal and topic updates per `wiki/MECHANICS.md`; run
  `node scripts/wiki/build-graph.cjs` and `node scripts/wiki/check.cjs`.
- One child issue of 656 (`enhancement`, `area:github`), one branch, one pull request, through the repository's
  Git delivery flow. Implement under `/review-implementation`. Before push: `pnpm exec tsc --noEmit` and the
  suites above; `pnpm run verify:ci` locally when feasible, otherwise hosted PR Quality is the full gate.
  `pnpm build` and `pnpm test` pass before merge. The child closes; 656 stays open.

## Measuring the post-deploy hour

1. After the guarded deploy, confirm from `GET /api/health` that the serving release is the merge commit or has
   it as an ancestor. Record release, service instance, start time and collection times.
2. Start the hour at least five minutes after startup. Read `/api/health` every 30 seconds for 60 minutes on
   the same release and instance. Restart the hour if the instance changes.
3. Take counts from the last report only: one rolling `github.window`, complete, with each GitHub project's
   `pollTimings[].window.complete` true. Never add overlapping reports together.
4. From every sample, keep each project's `readiness[].providerAgeMs`. Sample time minus that age is the time
   of the last published observation. The distinct values are a lower bound on successful refreshes; an age
   beyond two refresh intervals marks a failed or deferred stretch. Successful `actions-runs` pages count
   refreshes attempted, not refreshes published. Report failures and refusals per family from the ledger.
   Pages missing because refreshes failed or were held are not savings.
5. At both ends of the hour, read `GET /api/office?project=<id>` once per GitHub project (the response is
   large) for open issue and PR counts, observation status, running and blocked jobs, and any `github-blocked`
   events among the 100 it retains. Say so where the events do not cover the hour.
6. Report per project and in total: the six recurring REST families (`monitor` / `issues`, `monitor` /
   `actions-runs`, `pipelines` / `workflows`, `assignments` / `issues`, `bot-adoption` / `pulls`, `alerts` /
   `dependabot-alerts`) as pages per project-hour; separately `monitor` / `issue`, board `graphql`,
   `monitor-pr-graphql`, pinned `it` reads and the service-wide `office` row; invocations and pages separately;
   all REST pages excluding free quota probes; GraphQL points and unknown-cost calls; opaque invocations;
   failures and refusals.
7. Checks. `monitor` / `issues` shows only fallback reads: none where every observation had a usable complete
   list, and a project can need the fallback with fewer than 100 issues. Root requests are
   `invocations - prChildInvocations` in `monitor-pr-graphql`, and should be about
   `refreshes × max(1, ceil(open PRs / 10))`. Points equal inventory invocations only when every call reports
   one point and unknown cost is zero. Investigate unexpected fallbacks, new failures or holds.
8. Compare by cadence class with the baseline below, and label what does not match. The ledger's REST pages
   are the unit of record. Do not reconcile them against `github.quota.core`: on 2026-12-12 GitHub answered
   these list reads from two core counters with different reset times, and `rate_limit` reports one.
9. Record one naturally occurring readiness, merge or closeout decision in the hour with its own live reads and
   Effect read-backs. If none occurs, say that deployed freshness is still unobserved.

Baseline (one `/api/health` sample on 2026-12-12, release `86c521d2`, four GitHub projects, one active and
three idle for the full hour; a sample, not a measured comparison hour):

| | Idle project (three) | Active project (one) | Four projects |
| --- | ---: | ---: | ---: |
| `monitor` / `issues` pages | 29 each | 58 | 145 |
| Six recurring families | 219, 220, 230 | 313 | 982 |
| All REST pages, quota probes excluded | 232, 279, 279 | 399 | 1,189 |
| `monitor-pr-graphql` invocations and points | 29 and 29 each | 58 and 58 | 145 and 145 |

### Projections to ten projects

Recompute both from the measured hour, at the measured mix of active and idle projects, scaling project
traffic by `10 / projects measured` and leaving the service-wide `office` row unscaled. The figures below
assume all 145 list pages disappear from the baseline and nothing else changes. They are projections.

- **Against the account quota** (the issue's criterion): all REST pages, `(1,189 − 145) × 10 / 4 = 2,610` an
  hour, against a 5,000 limit. GraphQL points and unknown-cost calls are reported beside it, not folded in.
- **Against the earlier plan's target** of 1,700 pages in the six families: `837 × 10 / 4 ≈ 2,093` an hour.
  This delivery alone does not reach it.

## Risk and rollback

- **A new way to block a refresh.** If GitHub answers an error for the issue selection alone, the whole
  inventory request fails, where today the separate REST list and the PR inventory could both succeed. The
  monitor is then blocked, the pipelines read is skipped, and the prior issue and PR rows stand. A stale PR row
  can delay the fresh read a stopped merge-conflict job waits for
  (`server/delivery/repairs/refresh-stopped-conflicts.ts`), and a stale ticket status can leave an Outbox
  question or a stopped request visible longer. Signal: status `blocked` with the GraphQL message, and
  `monitor-pr-graphql` failures in health. Revert if it repeats on the next admitted refresh with no wider REST
  or inventory failure. A quota deferral is not this signal.
- **More than 100 open issues.** The project pays the larger first page and then the REST list, one after the
  other, so its refresh is slower and saves nothing.
- **What the completeness proof cannot see.** A provider omission that also lowers `totalCount`, or a field
  that differs between the two APIs, passes the structural checks. Only an issue the monitor already holds as
  open gets the by-number read, so a new issue missing from the list would be late in the UI, the ticket list
  and discovery's candidates until it appears. It cannot be closed, admitted or merged on that evidence.
  Revert on a confirmed, persistent difference from the REST list for the same reader.
- **Cost and latency** are supported by seven probes on one day, not by a deployed hour. The ledger records
  points, not durations.
- **Rollback:** revert the one pull request through the guarded delivery flow. Nothing is persisted, so there
  is no migration or recovery step.
