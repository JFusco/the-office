# Context wiki and GitHub verification

The [wiki](../INDEX.md) holds the current guides alongside decisions and history. The root README points readers to the wiki. Quality rejects a separate root `docs/` directory, including on Markdown-only pull requests. Graphify provides the code map. The context-wiki installer provides shared agent navigation, a Husky pre-commit hook, integrity checks, and two GitHub reconciliation workflows. The writers use a dedicated repository Actions secret named `BOT_TOKEN` and open reviewable branches. Commit lint validates the compact writer PR body against the canonical account, branch and changed files.

The merge writer resolves and checks out the repository default branch. Batch replay and the scheduled issue-state job share a concurrency group when writing the maintenance branch. Compact maintenance PR bodies must report zero errors and consistent totals.

The reconciliation CLI drains its JSON summary before exit so the weekly reader can parse every per-PR result, including failures. [Summary repair](../journal/2026-12-02-complete-reconciliation-summary.md)

Quality classifies the tested revision once. Each PR checks the instruction pairs. For code changes, the final `quality` check requires the [architecture check](../guides/architecture-audit.md) as well as the selected Ubuntu build and macOS test evidence. The architecture job compares the current merge against its actual base even when the other two jobs reuse evidence. The macOS job bundles the UI for the startup test, which exercises the production HTML response. Documentation and generated graph changes can skip those jobs and still receive a Quality result. Markdown used by repository automation counts as code. Local and harness verification use `pnpm run verify:ci`.

The unit suite checks malformed GitHub fields directly at the provider reader. Recovery tests exercise one issue and one comment failure on each side of the worker call. Tests for simulated retries advance a fake clock, while the Office HTTP test uses a real socket to check behavior during a stall. [Unit suite maintenance](../journal/2026-11-24-trim-unit-suite.md)

The [delivery import changes](../journal/2027-01-01-delivery-dependency-cycles.md)
reduced the largest cycle by reusing the existing owners of two rules.
Review file boundaries by responsibility. File length has no effect on CI.
The [closeout and admission changes](../journal/2027-01-01-delivery-closeout-cycle.md)
show how to verify a reduction against the previous commit and check
on-demand imports separately.
The [final four delivery changes](../journal/2027-01-01-delivery-cycle-completion.md)
removed the last cycles in the original 202-file group. Check recursive
evidence readers against independently reconstructed historical records.
The [board and Effects changes](../journal/2027-01-01-board-effects-cycle.md)
show how to remove a cycle while leaving write authorization in place.
Test each reader with its own rules for settled and unsettled attempts.
The [notice state change](../journal/2027-01-01-notice-state.md) shows how
to share saved defaults across settings while keeping receipt matching
independent of sending. Check short initializers by hand because they can
fall outside the duplicate detector.
The [QA report change](../journal/2027-01-01-qa-report-paths.md) shares one
path check across callers. Test matching report bytes on both sides of the
root to distinguish a path refusal from a content mismatch.
The [Work link change](../journal/2027-01-01-work-links.md) shares one
renderer across three screens. Compare the destinations and the plain-text
fallback before sharing a control. The queue PR uses that renderer while
queue evidence keeps its project-specific artifact links.

## Shared code-map refresh

The shared Graphify map refreshes after mapped source reaches `main`. The
workflow compares the source revision in the checked-in graph with the latest
`main`, runs pinned code-only extraction when needed, and publishes changed
artifacts through `bot/graphify-refresh`. The generated PR merges only after
Quality, commit lint, and Wiki integrity succeed for its exact head. The map
commit does not trigger a second publication. Use **Run workflow** on
`main` to retry after a failed or interrupted refresh.

After a leased push, an existing canonical open Graphify PR can show the exact
previous bot tip on its initial read. The publisher waits up to three five-second
intervals for the pushed head. A different identity stops the run with the failed
comparison named. The existing exact-head checks and fresh-main check govern the
merge. [Bounded PR read-back](../journal/2026-12-02-graphify-pr-read.md)

## Evidence

- [Wiki mechanics](../MECHANICS.md), [Quality workflow](../../.github/workflows/quality.yml), and [installation issue](https://github.com/JFusco/the-office/issues/553)

The map refresh verifies the recorded source revision after rebuilding. [Freshness check](../journal/2026-11-29-verified-graphify-source.md)

Development and CI use the Corepack pin in package.json for pnpm 12.26.0. [Toolchain upgrade](../journal/2026-12-03-pnpm-12.md)

- 2026-12-19 — The Office uses the personal Obsidian reader for wiki visualization. The wiki integrity checker and agent navigator derive relationships from Markdown at runtime. Wiki automation publishes authored Markdown without generated graph files; the Office retains legacy repair handling for separately managed projects. See [Office issue 2214](https://github.com/JFusco/the-office/issues/2214).

The integrity checker validates authored links to the retired generated connections summary, including active Obsidian properties. Archived plan bodies preserve historical evidence. The [Office topic index](../office.md) is linked directly from the wiki root. [Adoption issue](https://github.com/JFusco/the-office/issues/2219).

- 2026-12-21 — Use repository access for discovery, spread the scheduled sweeps and verify the outcome of a failed merge without repeating it. [Journal](../journal/2026-12-21-wiki-merge-recovery.md)
