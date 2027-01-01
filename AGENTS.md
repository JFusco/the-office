# The Office — agent working agreement

## Before editing or reviewing

Read this agreement and the applicable files below before editing or reviewing
code or tests. Check again when scope expands. A session started at the root
may load only this file.

- [Server](server/AGENTS.md) for `server/` and tests of server behavior.
- [UI and contracts](src/AGENTS.md) for `src/` and `tests/unit/ui/`.
- Read both for changes across the server and UI, including shared contracts.

Use instructions from the Office-supplied revision when given, even if other
copies loaded automatically. For a review without a pin, if the change edits
the rules, use the review base’s instructions. Treat proposed rules as part of
the diff. Always review the candidate code itself.

Read scoped files at the same revision as the root, for example with
`git show <sha>:server/AGENTS.md`. If a scoped file is absent there, the root
governs that scope. A read error does not establish absence.

Local rules supplement this agreement. They cannot expand write or release
authority. Add another file only for a recurring decision unique to a subtree.
Link it here and pair it with a sibling `CLAUDE.md` that imports `@AGENTS.md`.
Keep the rules in one place. See the [examples](wiki/guides/coding-standards.md).

## File standards

- **Find the owner first.** Trace a similar feature from its caller to the
  decision and its test. Extend that owner when the responsibility is the same.
  Keep one implementation of a rule across commands, background work and UI.
  For a new domain, store, queue or dependency, explain in the PR why existing
  options cannot meet the requirement.
- **Organize by responsibility.** Keep code that implements one behavior together.
  Split when operations or decisions have independent reasons to change.
  File length alone is never a reason to split. Keep domain policy in its
  owner and limit coordinator changes for new behavior to the call site.
  If a feature requires extracting existing logic, make the smallest extraction,
  cover its behavior and explain why.
  Leave unrelated moves, renames and structural cleanup out of feature changes.
- **Name files for what they do.** Use names like `publish-pr.ts` or `move-lane.ts`.
  Never create layer folders such as `utils/`, `services/`, `helpers/` or `types/`,
  or catch-all files such as `utils.ts` or `helpers.ts`. Introduce a shared
  abstraction only when callers share the same rule. Keep dependencies acyclic.
- **Use policy or configuration for exceptions.** Do not hard-code a ticket, job
  or project in `server/` when a shared mechanism can carry the task. The
  [identity ratchet](tests/unit/tooling/ticket-identity-ratchet.test.ts) pins
  counts, `TicketJob` fields and resume routes. Lower a pin when its count falls.
  Raise one only with the reason in the pull request.
- **Keep boundaries explicit.** Use strict TypeScript. Narrow untrusted input at
  the boundary. Preserve the distinction between missing data and a valid empty
  result. Avoid silencing a type error with `any` or an unchecked assertion.
- **Prove the behavior.** Give every new module a focused unit test. Cover the
  changed outcome and a relevant failure or edge case. Use pure inputs, isolated
  stores and injected runners as applicable. Never call live providers in unit
  tests. Mirror the domain in `tests/unit/<domain>/` or `tests/unit/ui/<domain>/`.
  Run focused tests from the root with `pnpm exec vitest run <test-path>`.

## Architecture checks

Run `pnpm check:architecture` from the root before pushing code. Use
`pnpm audit:architecture` for the [full inventory](wiki/guides/architecture-audit.md).
Give new modules with function bodies a focused direct test
or record the existing indirect test and reason in `scripts/architecture/exceptions.json`.
Address each `REVIEW` item and explain any exceptions in the PR. Check changes
to the rules, their tests and CI against the review base.

## Code Review Rules

Flag a second owner of a decision, a new policy branch in a coordinator, or a
changed contract without coverage for its existing readers. Point to the owner
and the smallest correction. For example, a new merge condition belongs in
`server/delivery/readiness/`. The pipeline consumes the result. Any UI that
shows eligibility uses the server’s decision. Focus on risks the diff introduces.

## Documentation

Keep all project documentation in [the wiki](wiki/INDEX.md). Add current guides
under `wiki/guides/` and link them from the index. Keep the root README short
and use it to direct readers to the wiki.

## Harness and agent boundaries

- Keep the shared [Office process](wiki/guides/office-process.md) in sync when changing
  stage order, ownership, recovery or publication boundaries. Reuse the existing
  runtime, claims and Effects; role-specific payloads do not create another
  orchestrator. Ship changed contracts, compatible historical readers and their
  behavioral checks together.

- Models decide: research, implementation, review verdicts, repair content.
- The deterministic harness acts: worktrees, pushes, PR creation and promotion, board
  lanes, merges, issue closure, comments, estimated cost publication. Ticket time stays local.
- Every external mutation goes through `server/store/effects.ts` (durable intent, preflight,
  single dispatch, read-back). An uncertain effect is reconciled by read-back, never
  resent. Board estimated cost (`Est. Cost (USD)`) is an absolute total. A write read back as
  never landed (the board still at the cost from before it, on a read begun ten minutes or more
  after the attempt) is queued once more under a fresh intent, which writes only if the board
  still lacks the total; the first value is kept as the Office's own in case it lands late
  (`server/telemetry/cost-readback.ts`). A second miss for the ticket, and any other board
  value, stay uncertain: read-back goes on and can still verify the write, and nothing more is
  sent without Joe.
  Deleting a delivered candidate's remote branch a second time changes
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
- On a hands-off project, `holds` in the local office config and structured
  `prerequisites` gate work. There, model-written findings are advisory unless the model
  returns a blocking `outcome`. On any project, implement-stage findings the writer marks
  advisory do not block its passed result while its approach keeps a technical review, which
  judges them; with review `none` they block. On a project that is not hands-off, a passed
  result is also not blocked by a finding another stage settles: a draft's advisory notes, as
  the draft and then preparation return them for the readiness review to judge, and what the
  last readiness review left open, as a base update returns it
  (`server/delivery/findings/unowned-findings.ts`).

## Verification

- `pnpm test` (unit, isolated stores) and `pnpm build` must pass, locally or on hosted
  CI, before a change is merged.
- Browser tests (`pnpm test:browser`) use the synthetic fixture server by default.
- Office harness workers (delivery stages) commit on their owned branch only and never
  push, open a PR, merge or release; the harness publishes after review. One exception:
  where the harness does not run draft and prepare-pr itself (a project that is not
  hands-off, or a legacy-recovery job), the draft worker pushes and opens one draft PR or
  updates the existing one, and the prepare-pr worker marks that PR ready when its task
  allows. Neither merges.
- Interactive sessions Joe drives in this repository hold a standing grant (2026-10-31)
  to commit, push, open and merge PRs through the [Git delivery flow](wiki/guides/git-delivery.md#git-delivery-flow). Keep
  `pnpm test` and `pnpm build` green, put a review on record, merge once checks pass,
  then delete the branch and any worktree (Joe extended this to automatic merge and
  cleanup, 2026-11-18). Deploy to the launchd service only when `/api/health` reports
  `busy: false`. Other repositories and releases outside the Office's guarded merge
  still need Joe.

## Issue creation and Git delivery

Before filing, use the [issue area rules](wiki/guides/git-delivery.md#github-issue-area-labels).
List the repository labels and verify the saved issue, including its exact area labels.
For interactive changes, follow the [delivery procedure](wiki/guides/git-delivery.md#git-delivery-flow)
from branch setup through checks, review, merge and cleanup. Keep the hooks enabled.
Never push directly to `main` or merge failed checks.

## Graphify repository workflow

Use the repository-local [Graphify skill](.agents/skills/graphify/SKILL.md) for the
shared code map of `server/`, `src/` and `scripts/`. Exact behavior comes from source;
the [Office wiki](wiki/INDEX.md) contains the guides and decision history.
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
The wiki skill's [Merge wiki PRs workflow](.github/workflows/wiki-sync-merge.yml)
(`scripts/wiki/merge-wiki-sync.cjs`) merges each canonical, green, mergeable
`bot/wiki-sync/<n>` or `bot/wiki-maintenance` PR after a wiki sync and hourly, and
asks the workflow that wrote a conflicting one to rebuild it once per head; it never
commits or pushes.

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
- After executing a Claude, Codex, or Cursor plan, archive it and add the journal/topic updates in the same delivery per `wiki/MECHANICS.md`.
- Run `node scripts/wiki/discover-plans.cjs` to recover missed plans and `node scripts/wiki/check.cjs` before completion.
- The router builds relationships directly from Markdown under `wiki/`; never add code nodes.

This managed block was installed for Codex, Cursor, and Claude (via `@AGENTS.md` in `CLAUDE.md`).
<!-- wiki-skill:end -->
