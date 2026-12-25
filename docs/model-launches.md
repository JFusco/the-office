# Which Office actions can start a model?

Run these checks from the repository root with the pinned dependencies installed.

```sh
node scripts/model-launches/audit.ts
node scripts/model-launches/audit.ts --trace --summary
pnpm exec vitest run tests/unit/tooling/model-launches
```

The first command reports the checked-out files against the [reviewed inventory](../scripts/model-launches/inventory.tsv). Use a clean checkout for revision evidence. The report names the base commit and reads the working tree, including nonignored new sources. The second command adds macOS isolation checks and exercises synthetic adapters. Omit `--summary` for the per-site results. The unit tests check inventory classifications and synthetic examples. They also compare the checked-out [GitHub runner](../server/github/metered-runner.ts) with its reviewed fingerprint. Run the full audit to check all tracked launch sites.

The [offline subscription report](subscription-report.md) compares selected commands with the isolated trace. It keeps all actual routes unverified.

## Findings

Office already has a common launch point for most model work. A future check at that point would miss separate helpers. Keep eligibility undecided until those boundaries are understood.

| Origin | Route to inspect | What remains open |
| --- | --- | --- |
| Scheduler, delivery, repair, follow-up, readback and maintenance | [Scheduled work](../server/scheduling/scheduled-work.ts) and [Agents](../server/workers/agents.ts) enter [WorkerRuntime](../server/workers/worker-runtime.ts). The developer normally uses Claude Code. Other roles use Codex. | Stage and read access select a [profile](../server/workers/worker-profiles.ts). A reader can still have tools. Sign-in, configured endpoints and billing remain unverified. |
| Discussions and continuations | [Initiative scheduling](../server/initiative/schedule.ts) passes a discussion to the runtime. Dedicated argument builders restrict tools. A resumed developer assignment can fork a Claude session. | An adapter sample cannot establish that a job may resume or that effects are safe to repeat. |
| Quota and dispatch | [Bound writer](../server/workers/bound-writer.ts) can bind a qualifying developer assignment to Codex. [Command](../server/workers/process.ts) forwards to [spawn](../server/workers/spawn-command.ts). [Offices](../server/scheduling/offices.ts) supplies Coordinator and GitHubDelivery with the [metered GitHub runner](../server/github/metered-runner.ts), which sends non-`gh` commands directly to `spawnCommand`, bypassing `command`. | Status, account and tool inventory probes are distinct from inference. The fixture supplies the binding and tests its restrictions. It never evaluates a real account. |
| Feature review | [Review steps](../server/features/review-run.ts) call an installed Python helper. | Model selection, fallback and downstream processes belong to that installation. |
| QA and Brain | The runtime can query QA model policy. [QA continuation](../server/jira-azure/qa/continue-access-only-plan.ts) can invoke a batch. [Brain maintenance](../server/maintenance/brain/brain-maintenance.ts) combines an Office worker with separate project commands. | The batch and other repositories' tools remain outside execution coverage. |
| Automation, qualification and project commands | Workflows, hooks, validation and package commands can delegate again. The standalone [qualification script](../scripts/qualify-source-review.py) can run a native binary against a loopback simulation. | The audit executes none of these. Child destinations outside the repository stay unknown. |

An Office launch identifies the runner. It cannot establish who supplied a suggestion through a shared helper. All rows remain unapproved and suggestion origin remains unverified. The audit grants no task, capture or publication permissions.

## How to review a difference

Each tab-separated row records source owner, detection kind, expression key, family, trigger, executable class and tool profile. Keys include digests to avoid copying raw arguments. Worker keys also carry role, stage and access when statically known. The report adds the current line and the account, environment, endpoint, fallback and stop rules for each route. A selected role or profile must be resolved by the runtime. No destination is authorized by this list.

A missing, changed, duplicated or stale site fails the check. Investigate the source and its callers, then update only reviewed rows and their cases. Never accept unexplained destinations. Support records include ordinary process, HTTP and same-name operations examined during review. The scanner recognizes syntax, local forwarding functions and selected policy sources. It fingerprints whole scripts for shell, Python, Ruby, workflows and hooks. It cannot prove coverage of generated code, arbitrary aliases, dynamically loaded dependencies or a remote service.

The scanner can omit calls through the Office command wrappers (`execute`, `command`, `exec`) when the executable is a literal `git`, `gh`, `twg`, `az`, `tar`, `unzip`, `plutil`, `security`, `launchctl`, `rm` or `/bin/ps`, so a file without a process row may still run those tools. Recognized native calls and aliases can still produce rows for these executables, and the command wrappers remain in scope for dynamic executables and explicit `shell: true` options.

## What the trace proves

The harness creates a disposable Git checkout, home and data directories. Its macOS sandbox denies network access and restricts execution to a private Node copy and two inert stub names. A binary, file and connection probe must be denied first. Each stub checks that the execution restriction reaches its descendants. The observer checks the sequence of subprocesses and records unexpected Node socket connections. This is a fixture-level observer with OS restrictions, not a machine-wide trace.

The initial comparison matched eleven stub launches and two injected queries. It covered both native argument formats, discussions, resume, restricted review, substitution, Brain, QA, Slack and Jira profiles. A per-site adapter sample marks the adapter code or the bound Codex inventory probe exercised with synthetic inputs. The injected QA policy callback contributes to the query count. Caller workflows, including the runtime's Python policy command, have static evidence only. The trace does not exercise the scheduler, real CLIs, service configuration, account access or charges. Without isolation, the static report remains available and execution is incomplete. A requested trace that cannot prove its checks exits unsuccessfully.

Reverting the tooling, tests and documentation removes the inventory. No service rollback or data migration is required.
