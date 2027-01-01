# Server

Apply the [root agreement](../AGENTS.md) to server code and its tests.

## Extend the owning domain

- Keep `index.ts`, `dev.ts` and `cli.ts` as entry points. Parse requests in
  `office/http/` and pass typed inputs to the domain. Reuse that operation
  when the CLI, scheduler or a recovery path needs the same decision.
- Keep `delivery/pipeline/github-delivery.ts` and
  `delivery/pipeline/accept-stage-result.ts` to call-site changes. For example,
  put a board move in `delivery/board/` and use its lane Effect for the write.
  Keep policy out of transport adapters.
- Pass dependencies such as `store`, `job` and `execute` explicitly. Use
  `store.clock` for store time. For a write, test the result and dispatch count
  on a failed preflight or an uncertain read-back. See
  [Effects tests](../tests/unit/store/effects.test.ts).
- For each new provider write, trace the caller through the Effect to dispatch
  and read-back. Cite the owning operation and its test in the PR. The
  [architecture check](../wiki/guides/architecture-audit.md) flags common
  literal writes for review. It cannot verify the call chain.
- For persisted changes, read an older record in a test and check what happens
  after save and reopen. Keep compatibility in the owning reader or migration.
  Put shared shapes in the [contract domain](../src/AGENTS.md).

## Where to look

Paths start in `server/`. The delivery subfolders are relative to `delivery/`.
Update this map when adding or moving a domain.

- `office/` owns service identity, project policy, security, health and timers.
  `store/` owns persistence, migrations, Effects, evidence and recovery.
- `triage/` admits work. `scheduling/` dispatches it. `workers/` runs model
  processes and owns their profiles and adapters.
- `delivery/` owns GitHub ticket work. Start with `intake/`, `candidate/` or
  `attempts/` for pickup, worktrees and restarts. Use `pipeline/` for stage
  assembly and acceptance, `harness/` for deterministic stages and write guards,
  `publication/` for PRs, `board/` for lanes and `readiness/` for merge checks.
  `findings/` classifies review findings, `repairs/` schedules repairs and
  `parking/` handles blocked jobs. `stopped-card/` reconciles stopped cards,
  `recovery/` reconciles saved work and `closeout/` finishes delivery.
- `github/` owns provider adapters. `jira-azure/` owns Jira and Azure delivery.
  `pipelines/` reads CI runs. `qa/` owns browser assignments and reports.
- `features/` owns feature planning and handoff. `initiative/` owns team proposals
  and trials. `knowledge/` owns lessons and retrospectives. `maintenance/` runs
  project maintenance and Brain work. `leadership/` owns CTO review and goals.
- `comments/` formats ticket and PR comments. `conversations/` owns team messages,
  notifications, the outbox and Slack.
- `time/` accounts for local time. `telemetry/` tracks usage and cost.
  `operations/` manages harness operation retention.
- `it/` handles project diagnostics and recovery. `incidents/sources/` collects
  signals. `incidents/` owns the ledger, dismissals and `pnpm office incident`.
  `incidents/repair/` owns repair waits, resume eligibility and outcomes.
  `release/` owns builds, guarded deploys and rollback.
