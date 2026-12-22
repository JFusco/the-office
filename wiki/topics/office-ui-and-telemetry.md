# Office interface and telemetry

The office scene and work drawers share project, employee, and delivery state.
The directory and org chart use a single persona registry. Settings and
operational views have distinct drawer entry points.

A global control opens a fresh drawer. Inside it, a topic or record opens on a new page and Back names the parent. The Office frame stays in place while the pages slide. Reduced motion switches pages immediately. Returning restores the originating row and its reading position. A project or floor change starts a fresh path. See the [drawer navigation decision](../journal/2026-11-24-drawer-navigation.md).

Estimated model cost comes from worker accounting. The Office records its
estimates alongside time and publishes board cost through Effects with
provider read-back.

A board cost write read back as never landed is queued once more, once per ticket, because the
field holds an absolute total. A second miss and any other board value stay uncertain.
[Cost write that never landed](../journal/2026-12-07-board-cost-write-that-never-landed-is-written-once-more.md)

GitHub calls are counted per source and family in `/api/health`. Observation reads stay within the account's hourly
quota. The monitor reads each project's open pull requests as
[one GraphQL inventory](../journal/2026-11-26-batched-pr-observation.md) instead of four REST reads per PR. The
inventory's first page also carries the repository's open issues, and the REST issue list is read only when that page
[cannot prove the list complete](../journal/2026-12-12-monitor-open-issues-on-the-inventory-page.md). Background
GraphQL work holds while any live reset window of the quota is at or below its 10% reserve. A board read GitHub refused
[stays visible as the monitor's error through the hold](../journal/2026-11-26-board-refusal-diagnostic.md). Its advice
[says to wait for the rate limit to clear](../journal/2026-11-26-board-refusal-advice.md), not to refresh auth.

PR descriptions and goal documents are bounded in bytes and
[cut at a complete UTF-8 character](../journal/2026-11-26-utf8-evidence-cut.md), so a split character is dropped whole.

## Live ticket timeline

The PM queue and ticket drawer share a progress summary for GitHub and Jira/Azure.
The queue shows the current step, owner when known, and next action. Keep provider
board status separately labeled so the team can distinguish the delivery step
from the provider's lane. Qualify ticket identity with the project so progress
stays attached to the right ticket when the user switches projects.

The PM queue lists projects alphabetically with current ticket counts. Open a
project to see its active, queued, waiting, and stopped groups. The toolbar
badge counts work across projects. [PM queue grouping](../journal/2026-12-03-project-pm-queue.md) and [browser coverage](../journal/2026-12-05-browser-queue-and-coverage-tests.md).

Build the history from recorded events and outcomes. Preserve earlier visits to
QA and repair, show skipped stages explicitly, and keep the existing merge
approval control by the current status. The drawer shows the five newest
events and expands to the available history. Older tickets show the records
they have.

A blocked Jira/Azure history row does not repeat the blocker the status box already shows. It
keeps its own event and time and drops only the repeated sentences. GitHub labels stay as recorded.
[Blocker shown once](../journal/2026-12-10-jira-azure-timeline-shows-a-blocker-once.md)

Animate a newly observed handoff once per live observation, with a brief pulse
in the queue and a Motion envelope in the drawer. Both motion preferences
retain the labels and symbols with instant updates. Use **Last confirmed**
and the observation time when the stream disconnects.

[Executed plan](../plans/2026-11-24-live-ticket-timeline-e55e366158.md) · [Delivery journal](../journal/2026-11-24-live-ticket-timeline.md) · [PR #550](https://github.com/JFusco/the-office/pull/550)

## Project guidance

Office Brain opens on Project guidance unless a map node was requested.
Current shows grouped project and office-wide guidance from the selected
snapshot. Observations await confirmation. Review holds human decisions
on proposed changes and wider use. History retains earlier records.
Harper’s desk keeps its compact Lessons pages and the same commands.
Private reports remain in the Mac app. A confirmation alone grants no
sharing permission.

[Delivery notes](../journal/2026-12-22-project-guidance.md)

## Evidence

- [Office settings](https://github.com/JFusco/the-office/pull/52), [people directory](https://github.com/JFusco/the-office/pull/64), and [live ticket timelines](https://github.com/JFusco/the-office/pull/550)
- [Cost capture](https://github.com/JFusco/the-office/pull/81), [board publication](https://github.com/JFusco/the-office/pull/83), and [Telemetry drawer](https://github.com/JFusco/the-office/pull/84)

[Office sounds](../journal/2026-11-27-office-sound.md) are optional global preferences. Each browser plays its own local interactions with cached recordings. The hover click plays on panel navigation rows.

The project selector opens the selected GitHub project’s committed Graphify viewer in a separate tab. The Office reads the fixed artifact from its local remote-tracking target branch and serves it in a sandboxed document. [Graphify delivery](../journal/2026-11-29-project-code-graph.md)

The Brain tab uses amber segmented rings. Larger note domains get wider arcs, and the overview fits the ring above the dock at common desktop sizes. Search, filters, and selection use the same saved graph. A revert of the UI delivery restores the previous presentation. [Brain graph delivery](../journal/2026-12-01-office-brain-segmented-rings.md)

The GitHub call ledger attributes each project-board page's reported GraphQL points to its caller, including points on failed queries. A cost-only response contributes no balance sample. [Board cost measurement](../journal/2026-11-29-board-query-cost.md)

The GitHub health report records each project's assignment poll phases and selected refresh cadence across a rolling hour. [Poll timing and cadence](../journal/2026-11-30-poll-timing-and-cadence.md)

The GitHub health report explains repeated merge-notice verification for individual issues and PRs. [Candidate evidence](../journal/2026-11-30-merge-notice-evidence.md)

The optional stopped-writer report attributes open-PR inventory reads within
scheduled assignment polls. It records first looks, adoption and salvage
rereads, and PR-create Effect observations. [Stopped-writer read attribution](../journal/2026-12-03-stopped-writer-read-attribution.md)

[Ellis’s desk](../journal/2026-12-03-ellis-desk-blockers.md) shows the follow-ups behind the blocked badge and opens a linked maintenance alert directly.

The [Office timestamp convention](../journal/2026-12-04-office-local-times.md) uses New York time with the zone at the actual instant. Calendar dates keep their original day. Structured records and provider receipts keep the exact source timestamps.
