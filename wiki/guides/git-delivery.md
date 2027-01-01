# The Office Git delivery guide

Use this guide for issue creation and interactive Git delivery. The [working agreement](../../AGENTS.md#verification) defines who can publish, merge or deploy.

## GitHub issue area labels

Every new issue created with `github-issue-creator`, including delivery-tracking
issues, must include at least one applicable `area:` label in addition to its
issue-kind labels (such as `bug`, `enhancement` or `documentation`). Select areas
from the actual requested work and affected behavior, not incidental mentions.
Use multiple areas only when each is a substantive part of the issue scope.

Before filing, list the repository's labels and resolve the selected names exactly.
The areas for `JFusco/the-office` follow the [server](../../server/AGENTS.md#where-to-look)
and [UI](../../src/AGENTS.md) domains.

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
| `area:repair` | Incident ledger, repair wait and resume |
| `area:knowledge` | Lessons, retrospectives and improvement proposals |
| `area:features` | Feature planning, handoff and release |
| `area:ui` | The browser app under `src/`: scene, panels, settings and work views |
| `area:tooling` | Build, CI, dependencies, scripts, hooks and test infrastructure |
| `area:docs` | README, `wiki/`, `AGENTS.md` and repository skills |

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
   artifacts.
3. Create `codex/<issue-number>-<short-slug>` from that updated `main`.
4. Implement only the issue scope. Before pushing code, run the [architecture check](architecture-audit.md),
   the type-check and the test suites the change touches. Address review warnings in the PR. Run the full `pnpm run verify:ci` (`pnpm build`
   and `pnpm test`) locally when the machine can finish it in reasonable time;
   otherwise hosted CI is the full gate, and the pull request says so. Never run
   two gates at once on this machine. Update `wiki/guides/office-process.md` in the same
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
8. Once a PR merges, clean up what the delivery created: delete the remote
   branch if GitHub kept it, the local branch and any worktree used for it,
   and remove scratch or temporary files the delivery left outside the
   repository. Delete only when the PR merged and the branch tip is the
   merged head; ask before removing a worktree with uncommitted changes.
   Never delete an unmerged branch.

Keep the Husky hooks enabled. `commit-msg` runs `pnpm run lint:commit` against the
shared `commitlint.config.cjs`; `pre-push` rejects any update targeting `main`,
including explicit refspecs and multi-ref pushes. CI repeats the PR body, PR title
and commit-range checks (`.github/workflows/commitlint.yml`) and runs
`pnpm run verify:ci` (`.github/workflows/quality.yml`). `--no-verify` is not a routine
delivery workaround.

Quality checks the full PR merge result and rejects a root `docs/` directory.
A change only to `graphify-out/` or Markdown outside
`skills/`, `.agents/` and `.github/` skips the build and macOS suite with no
evidence needed. When a previously successful full
Quality run on the same branch covered an identical tree, or the only changes
since that run are ordinary added or edited PR journal Markdown, Quality can cite that run and skip the build
and macOS suite. The same comparison applies to the landed merge on main.
The ordinary PR wiki integrity and commit checks still run.
Use normal PR checks for those refreshes. Manual Quality dispatch always runs
the full suite. Where neither skip applies, missing evidence, a change to
`quality.yml` or `scripts/ci/reuse-quality.mjs`, or other changes select full CI.
