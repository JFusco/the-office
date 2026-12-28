# Development and verification

```sh
pnpm build
pnpm test
pnpm test:browser
```

Unit tests use isolated stores and injected transports. Global setup owns a temporary run directory; setup creates a separate data root before each test file imports Office configuration. Fixtures close Stores before deleting state. Browser tests reset the synthetic fixture server before every test and run with one worker. A live provider result, a local fixture result, and a production deployment are distinct evidence.

`pnpm test` runs the real Office startup test on its own, then uses two isolated forks for the remaining files. Use `pnpm test --no-file-parallelism` to diagnose a failure with one worker. Vitest keeps test results and transforms under `node_modules/.vite/vitest` and `node_modules/.vitest-cache`. It uses the results to schedule previously slow or failing files first. `pnpm test --lastFailed --passWithNoTests` retries cached failures. macOS Quality restores both caches between runs and uses full verification or a qualifying prior full run.

Use `pnpm test:changed` for feedback on branch and working-tree changes since the merge base with `origin/main`. Pass another base with `pnpm test:changed HEAD` for uncommitted changes or `pnpm test:changed HEAD~1` for the last commit. The selector follows Vitest's import graph for TypeScript modules and tests and includes the startup and source-guard tests that read source outside that graph. Shared fixtures, setup, lockfiles, deletions, moves and unavailable Git history select the full suite. Build `dist/` with `pnpm exec vite build` in a fresh checkout for tests that start the service.

In GitHub Actions, choose **Incremental unit tests**, select the branch, and enter the comparison base. This on-demand macOS check gives early feedback. The required **Quality** check verifies the full PR merge result, including dependencies that Vitest cannot discover through imports.

Retain tests for distinct Office behavior and integration boundaries. Rewrite brittle assertions; consolidate only equivalent inputs, decisions, outcomes, failure timing and trust boundaries. Remove library-only assertions or duplicates with named surviving coverage. Record each changed assertion and its coverage replacement in the implementation handoff. Test count alone is not a target.

Keep browser evidence outside installed Office state. For each invocation, allocate a new temporary directory, choose an unused loopback port and record the Chromium executable/version:

```sh
office_run=$(mktemp -d)
OFFICE_DATA_ROOT="$office_run/state" pnpm test
env -u OFFICE_TEST_BASE_URL OFFICE_DATA_ROOT="$office_run/state" \
  OFFICE_EVIDENCE_DIR="$office_run/evidence" OFFICE_FIXTURE_PORT="$office_port" \
  OFFICE_FIXTURE_DIST="$office_dist" PLAYWRIGHT_EXECUTABLE_PATH="$office_chromium" \
  pnpm test:browser --output="$office_run/playwright" --retries=0
```

Set `office_dist` to the built UI and `office_chromium` to the recorded browser executable. Preserve reports and failure evidence; remove only owned disposable state after processes stop. The historical evidence default remains `.local/evidence`, so use the explicit override above. To verify no installed-state writes, use a matching source copy without `.local`; never diff or delete the running Office's state for this check.

For performance comparisons, record source/tool identities, build separately, and use one warm-up plus three full measured runs with consistent caches. Report median and min/max, retaining failures. Verify parallel runs with shuffled files and watch for state or process leaks. Retain the current worker count unless the median improvement exceeds the larger timing spread.

To profile test and file durations, run `pnpm test --no-file-parallelism --reporter=dot --reporter=json --outputFile.json=/tmp/office-unit-profile.json`. Vitest reports wall time and runner phases in the console, with per-test durations in the JSON report.

Useful read-only endpoints include `/api/health`, `/api/office`, `/api/time`, `/api/goals/history`, and `/api/daily-cto`. Health includes the loaded source/assets hash separately from event revisions.

## Maintainer code map

Graphify 0.9.105 maps `server/`, `src/` and `scripts/`. `.graphifyignore` excludes tests,
documentation, styles, JSON, generated files, dependencies and local state. The
repository-local [Graphify skill](../../.agents/skills/graphify/SKILL.md) covers queries and
refreshes. Run `pnpm install` to activate Husky. In a persistent development checkout,
run `graphify hook install` and verify with `graphify hook status` to enable native
previews. Run `PYTHONHASHSEED=0 graphify update .` for a foreground local preview.
The [Graphify refresh workflow](../../.github/workflows/graphify-refresh.yml) publishes
the shared map through a checked pull request after mapped changes reach `main`.
Keep `manifest.json`, caches, backups and query memory local.

## Office QA

Morgan proposes the testing route and focused checks; Alex confirms it after source
inspection. Code/API changes use focused independent checks, while changed user
workflows use browser QA. Riley performs routine QA in one independent worker,
without QA Team, its model policy or automatic specialist delegation. A named
specialist capability needs explicit scope; missing capability blocks with an owner.
Repository requirements and current-head checks still apply.

QA verifies setup first: candidate version, owned application/database/browser,
callback origin, signed-in actor and test-data permissions. A visible sign-in
handoff precedes any request for human login. Setup blocks are not product
failures or passed tests. Every selected acceptance check and adjacent regression
case needs an observed disposition and saved evidence. Unknown effects and usage
stay blocked. The fixer and QA worker remain separate.

Open the ticket to see **QA Results**: setup state, checklist, exact build, findings,
screenshots, next action and owner, and **View full report**. A new result produces
a **View results** notification. Successful QA is not an outbox approval request.
Older QA Team runs retain their original protocol, evidence and recovery gates;
this change neither replaces their artifacts nor declares unfinished QA passed.
The standalone QA Team skill remains available for separately requested audits.

An existing unsealed, zero-provider-usage QA setup block can move to independent
Office QA through an explicit `resume-ticket` decision with `qaHandoff` (original
worker ID, exact commit, incomplete-history acknowledgment and setup handoff).
The scheduler requires fresh ownership and Jira/PR eligibility, a completed native
worker/claim and absent process group, unchanged clean source, settled effects and
no sealed plan, packets or pending calls. It consumes the decision once, retains
the old result/artifact hashes and all counters, and requires a new Office QA
report. Ordinary resumes do not change old protocols. Sealed or uncertain runs
remain blocked for reconciliation.

An operator can name its coordinator session in that handoff. Office still requires
complete, fresh session coverage and Morgan's current ownership read-back. Only one
exact, active, reference-only coordinator outside the project worktree qualifies;
unknown actors, execution evidence and competing writers continue to block. The
handoff records the scoped coordination proof without changing global ownership.

If that explicit, unconsumed handoff stopped at a completed ownership reader,
newer complete native coverage can qualify one internal check of the same request.
The scheduler verifies the original reader's artifacts, closed claim and absent
group, settled effects, unchanged clean candidate and current authority before
queuing one fresh independent PM read. A single reference-only coordinator may
qualify this read; Morgan must still positively verify coordination before QA.
The continuation is saved before checking, never automatically repeated, and
preserves the original request, blocking observation, QA attempt and counters.
Ownership is observed again after candidate verification; an older in-flight
inventory is allowed to settle before one new observation. The normal freshness
window is unchanged. A legacy check that expired before queuing any PM read can
receive one separately linked forward check after its closed claim, original
snapshot, reader and zero subsequent PM work verify. Its failed record remains
unchanged. New failures stay blocked without an automatic retry loop.

Ellis links an earlier CTO input rejection or uncertain implementation warning to
an explicitly bound, completed replacement when its native artifacts and accepted
result verify. The warning is superseded; the original failure, uncertainty and
counters remain. Empty request IDs never group unrelated workers. An inactive
read-only reconciliation with missing output can instead receive an explicit
**retire as incomplete history** decision bound to its exact record and closed
native claim. This preserves missing evidence and does not assert success or a
fixed cause. Live related work and unsettled writes still prevent retirement.


In Office Brain, the **Brain** tab opens the universe directly below a compact
page toolbar. External read-only Brain notes start visible. Filters live in
**View options**, outside the dark canvas. Hover highlights without pausing the
universe; fine pale particles keep moving through navigation. Click empty space
to clear a selection, drag to orbit and use the mouse wheel to zoom. There are
no Overview or Pause controls; the normal reduced-motion preference still applies.

## Historical checkpoint

**Checkpoint status — October 31, 2026:** This is a stable implementation checkpoint. End-to-end autonomous queue-clearance validation remains incomplete. Further reviewed recovery changes were preserved privately and were not activated.
