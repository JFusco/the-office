# Context wiki

The Office keeps its guides, decisions, plans and change history here. Run commands from the repository root unless a guide says otherwise.

## Get started

- [Requirements and setup](./guides/setup.md) · [GitHub App](./guides/setup.md#office-github-app) · [Jira and Azure](./guides/setup.md#add-a-jiraazure-project)
- [Coding standards and examples](./guides/coding-standards.md) · [Architecture checks and baseline](./guides/architecture-audit.md)
- [Development and verification](./guides/development.md) · [Office QA](./guides/development.md#office-qa) · [Frontend styling](./guides/frontend-styling.md)
- [File an issue and deliver a pull request](./guides/git-delivery.md)

## Follow work through the Office

- [Office process and flowcharts](./guides/office-process.md) · [Who writes and verifies](./guides/write-ownership.md)
- [Feature discovery and planning](./guides/feature-planning.md) · [External sessions](./guides/session-awareness.md)
- [Harper’s knowledge loop](./guides/knowledge-loop.md) · [How lessons are grouped](./guides/harper-lesson-groups.md)
- [CMS source handoff](./guides/cms-source-handoff.md) · [Pin Courier companion issues](./guides/pin-courier-companion-issues.md) · [Wiki automation](./guides/wiki-sync-adoption.md)
- [Offline release comparison](./guides/offline-release-comparison.md)

## Run and recover the service

- [Office operations](./guides/operations.md) · [Deployment and rollback](./guides/deployment.md) · [Backup retention](./guides/backup-retention.md)
- [Incidents and repair](./guides/incidents.md) · [IT investigations](./guides/it-investigations.md) · [Dependency recovery](./guides/dependency-recovery.md)
- [Model launches](./guides/model-launches.md) · [Worker diagnostics](./guides/worker-lifecycle-diagnostics.md) · [Recovery baseline](./guides/recovery-baseline.md)
- [SQLite save profile](./guides/state-save-profile.md) · [Retiring incomplete history](./guides/history-retirement.md)

## Decisions and history

- [The Office topic index](./office.md) — project decisions and delivery history.
- [Wiki mechanics](./MECHANICS.md) — authoring, plan capture, validation, and automation.
- [Plan ledger](./plans/INDEX.md) — executed-plan archives and historical audit results.
- `wiki/topics/` — durable decision and domain pages.
- `wiki/journal/` — chronological substantive-change entries.

For a direct single-topic history or rationale question, use the links above and open only the page they route to. Only for a cross-page question, run `node scripts/wiki/navigate.cjs --intent why --query "<terms>"` (or `wiring` / `impact`) and read only its byte-counted itinerary. Never bulk-load `wiki/`. If navigation returns candidates or no route, retry with exact `--from` and `--to` node IDs; if ambiguity remains, ask one focused question or use one targeted `rg`.

Open the Markdown wiki in Obsidian for personal browsing and visual exploration. Agent routes are computed directly from Markdown.
