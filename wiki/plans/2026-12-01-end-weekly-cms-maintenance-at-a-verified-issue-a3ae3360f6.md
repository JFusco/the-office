---
status: "implemented"
executed: true
evidence: ["tests/unit/maintenance/vendor-handoff.test.ts"]
source_tool: "codex"
source: "codex:/Users/joe.fusco/.codex/sessions/2026/12/01/rollout-2026-12-01T06-17-03-01a23152-88cb-7770-a54a-47dd9e2deff0.jsonl"
topics: ["delivery-and-recovery"]
digest: "a3ae3360f6058c89ffc8a0bebac06ecaecf3022b4087a80ce9471bf9e399df65"
---

# End weekly CMS maintenance at a verified issue

Weekly maintenance researches the vendor change and drafts an actionable issue. The Office files or verifies that issue. Ordinary ticket delivery then owns the worktree, implementation, review, push, and draft PR. This uses the publication path that already records which description the Office wrote for which commit. [Existing publication code](https://github.com/JFusco/the-office/blob/a0ad1d1/server/delivery/publication/publish-pr.ts) · [#531 stale-description fix](https://github.com/JFusco/the-office/pull/637)

Grok recommended this handoff. Cursor initially favored keeping the maintenance implementation and replacing its publisher. Its strongest objection was that delivery could lose the vendor evidence or pick up an issue while an older maintenance run still owns it. The plan addresses both.

## Implementation

1. **Start fresh.** File `[Bug] Hand weekly CMS findings to ticket delivery` with `bug` and `area:maintenance`. Verify the saved issue, then create `codex/<issue>-cms-issue-handoff` in a new sibling worktree from the latest `origin/main`. Share the issue and branch with the Office delivery coordinator. Plan Mode leaves filing and worktree creation pending. [Paused draft #772](https://github.com/JFusco/the-office/pull/772)
2. **Make the issue sufficient for the next engineer.** Each actionable finding from the read-only weekly review supplies the official source and exact passage, affected profile, proposed change, required checks, and any source-lock decision. Save that draft before publication. A review with no actionable finding files nothing. A review with one evidenced change and one unresolved observation can hand off the former and retain the latter in the ledger.
3. **File once and hand off once.** Reuse the existing GitHub issue publisher through Effects. Identify the finding across weekly runs by its source change and affected surface. Adopt an exact existing issue or create one with canonical labels, then verify the saved issue. A closed match or ambiguous result goes into the ledger. An uncertain create is reconciled under its original writer before pickup. Use the existing board and assignee rules, preserve human owners and holds, and let ordinary intake admit the issue once. [Issue publisher](https://github.com/JFusco/the-office/blob/a0ad1d1/server/github/issue-publication.ts) · [Existing pickup rules](https://github.com/JFusco/the-office/pull/861)
4. **Remove the weekly maintenance coding and PR stages.** New weekly runs finish at the issue handoff. Ordinary delivery applies the repository checks and its existing source-lock review, including decisions explicitly reserved for Joe. Historical records remain readable. A partially completed legacy run with a possible issue, commit, or PR goes through its existing read-back route before ownership can change. Update the Office process documentation in the same PR. [Existing review authority](https://github.com/JFusco/the-office/blob/a0ad1d1/server/delivery/readiness/delegated-acceptance-note.ts)

## Acceptance

- Reproduce the original failure with an isolated store and injected GitHub runner. One weekly finding produces one issue and one ordinary delivery job. Delivery publishes a draft at commit A. After a push to commit B, #531 can prove the unedited description belongs to A and refresh it. A human edit is preserved.
- Repeat the finding in a later weekly run, interrupt issue creation after GitHub accepts it, and poll intake during handoff. Each case must settle with at most one issue and one delivery job. A lost PR-create response can establish that the PR exists without claiming authorship of unproven text.
- Exercise a historical run stopped during draft publication. Its evidence and ownership survive, and pickup cannot start a competing job. Run the focused checks and the repository’s full verification gate before merge.

## Coordination

The delivery coordinator confirmed that Harness owns the paused #612 worktree and that CMS #189/PR #192 and #195/PR #196 have existing recovery owners. The #629 owner confirmed that weekly issue handoff can use the currently authorized publisher independently of the daily CMS board/comment work or a GitHub App rollout. Coordinate the shared test and merge slots through the delivery coordinator. [#629](https://github.com/JFusco/the-office/issues/629)
