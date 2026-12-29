---
status: "partial"
executed: true
evidence: ["server/delivery/intake/dependency-bots/major-reservation.ts"]
source_tool: "codex"
source: "Office reliability roadmap approved December 29"
topics: ["delivery-and-recovery"]
digest: "3e3106be3f789464495cc2137f45108eb32b4afe00e164b436ac8120b2ba691b"
---

# Office reliability PR roadmap

December 29, 2026 · Approved sequence for [JFusco/the-office](https://github.com/JFusco/the-office/issues)

**Start with [#2530](https://github.com/JFusco/the-office/issues/2530) → [#2531](https://github.com/JFusco/the-office/issues/2531) → [#2532](https://github.com/JFusco/the-office/issues/2532).** First explain the hold, then prove what landed, then let the next eligible upgrade start. The clearance investigation identified four reservations. Three held up 14 later majors across Brain, Module Catalog and Context Wiki. CMS had no matching job and could obstruct the next major. These are historical cases to replay in isolated tests.

**Owner decision recorded in [#2532](https://github.com/JFusco/the-office/issues/2532).** When the configured project owner closes the PR unmerged and the matching tracker is closed, record **Declined** and automatically free that upgrade’s place. No confirmation, merge credit or post-merge check is needed for work that never landed. Verify the last closure, owner, absence of a later reopen and clear ownership first. A missing PR in a list proves nothing. An actual merge still needs matching post-merge evidence. Ship both outcomes with the stricter admission rule.

## Proposed PRs

The rows describe one reviewable PR per issue. The order within each track is intentional. The tracks can overlap where their dependencies allow. The issue numbers link to the detailed regression cases.

### 1. Restore the upgrade queue

| PR | Issue | Change | Evidence before proceeding |
|---|---|---|---|
| 1 | [#2530](https://github.com/JFusco/the-office/issues/2530) | Explain each reserved place, including a cancelled or absent job. | One explanation per hold. No provider writes, premature admission or new human request for an automatic wait. |
| 2 | [#2531](https://github.com/JFusco/the-office/issues/2531) | Verify an owner merge against the tracker, target and exact landed commit. | Changed heads and an unavailable historical squash base do not strand proven work. Failed, missing or incomplete landing checks stay visible. The four historical commits had nine matching successful push runs. |
| 3 | [#2532](https://github.com/JFusco/the-office/issues/2532) | Release on a verified owner merge or decline. Preserve admission order and downstream work. | Across two polls and restart, admit one successor exactly once. Simulate both orders of observing an edit and closure, requalification of a refused PR, a reopening, a late claim and a cross-project dependency. Keep time, notices, cleanup and old verdicts intact. |

PR 3 is the first change that should release a reservation. Avoid deploying a stricter hold before both exits work. A recheck must preserve evidence when another owner, active work or an unresolved write prevents retirement.

### 2. Keep recoverable stops with the Office

| PR | Issue | Change | Sequencing and proof |
|---|---|---|---|
| 4 | [#2533](https://github.com/JFusco/the-office/issues/2533) | Repair a missing native issue link immediately. Delay the card move, comment and human alert. | Coordinate with PR 3 because both touch adoption. Test the observed 130-second restoration, a proposed three-minute window, restart, expiry and a later QA failure. Preserve the internal repair trigger. |
| 5 | [#2541](https://github.com/JFusco/the-office/issues/2541) | Check competing checkout ownership before claiming, moving a card or commenting. | Follow PR 4 in the shared card path. A late owner prevents further actions. A previously sent action is verified once. |

### 3. Make messages useful

| PR | Issue | Change | Sequencing and proof |
|---|---|---|---|
| 6 | [#2534](https://github.com/JFusco/the-office/issues/2534) | Remove generic “Send & recheck” wherever it can only refresh unrelated information. | Can start alongside PR 1. Test old tabs, queued messages and CLI calls. Keep real IT, maintenance, Slack, inventory, intake and Jira/Azure actions. |
| 7 | [#2535](https://github.com/JFusco/the-office/issues/2535) | Separate conversation status from delivery progress. | Follow PRs 1 and 6. A question cannot claim a worker, a retry cannot look finished, and a board move cannot clear QA. Check the badge, PM view, Outbox, detail and conversation together. |
| 8 | [#2536](https://github.com/JFusco/the-office/issues/2536) | Replace internal terminology with the result, next owner, next step and known timing. | Follow PR 7. Test stopped workers, actual unconfirmed changes, Slack, hours and maintenance. Coordinate with the diagnostics in PR 10. |
| 9 | [#2544](https://github.com/JFusco/the-office/issues/2544) | Keep stale GitHub and Azure observations visible until a successful check. | Reuse PRs 7–8 and the evidence from [#1692](https://github.com/JFusco/the-office/issues/1692). Distinguish a timeout, IT ownership, quota delay, bad credentials and recovery. |

### 4. Enable agent-led QA

| PR | Issue | Change | Sequencing and proof |
|---|---|---|---|
| 10 | [#2537](https://github.com/JFusco/the-office/issues/2537) | Preserve sanitized test failures from both output streams. Separate installation, test, timeout, interrupted process and unknown write. | Can start alongside PR 1. Reproduce failure with empty stderr and a failing sibling test. Keep evidence outside disposable scratch. |
| 11 | [#2538](https://github.com/JFusco/the-office/issues/2538) | Bind results to the exact file, case and revision. | Follow PR 10. Reject a matching title in the wrong file, skipped controls, altered evidence and a stale candidate. Keep historical evidence readable. |
| 12 | [#2540](https://github.com/JFusco/the-office/issues/2540) | Exercise the configured release host in an offline pilot and capture useful lessons for Harper. | Follow PR 11. Cover the five corrected and eight unchanged upgrades. Prove the wrong active plugin fails and a deliberately bypassed copy has no effect. Use synthetic fixtures or separately authorized copies. |
| 13 | [#2539](https://github.com/JFusco/the-office/issues/2539) | Allow QA to propose missing tests, see failures and try another method. The harness runs the tests in isolation. | **Approved for implementation.** Use PRs 10–11 and the pilot results. Test one worker per attempt, interruption, fresh evidence, escalation and independent review. Two supplemental attempts per candidate is a proposed starting point. |

The pilot preserves the seven projects’ existing `verify:ci` conventions and each publisher’s release process. CEC retains its own Jira/Azure workflow. No project-wide rollout, live publication, new merger or bot-branch takeover is included.

### 5. Independent operational fixes

| PR | Issue | Change | Sequencing and proof |
|---|---|---|---|
| 14 | [#2542](https://github.com/JFusco/the-office/issues/2542) | Move recursive scratch removal off the polling thread. | Can start immediately. Coordinate evidence retention with PR 10. Health and scheduling must progress during slow removal. Prove safety across restart, active claims and path changes. |
| 15 | [#2543](https://github.com/JFusco/the-office/issues/2543) | Settle all unchanged days covered by one verified board-hours total. | Can start immediately. Test two pending days, lost acknowledgement, later accrual and a second miss. Preserve existing resend limits. |
