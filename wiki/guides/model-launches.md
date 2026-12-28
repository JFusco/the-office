# Where Office can start a model

Most model requests go through [WorkerRuntime](../../server/workers/worker-runtime.ts).
Alex normally uses Claude Code. Sam and the other roles use Codex.
A [bound writer](../../server/workers/bound-writer.ts) can handle an eligible developer
assignment on Codex during a Claude usage hold. Review helpers, QA and project
commands can also start processes outside the worker runtime.

## Check a change

Run these commands at the repository root after installing the pinned dependencies.

```sh
node scripts/model-launches/audit.ts --summary
pnpm exec vitest run tests/unit/tooling/model-launches
```

The audit compares source files in the working tree, including new files visible to
Git, with the [reviewed inventory](../../scripts/model-launches/inventory.tsv).
Omit `--summary` to inspect each classification. It reports the checkout revision.
Use a clean checkout to verify a particular commit. This static check never calls
a model or grants permission to run a command.

When a site changes, inspect the caller, executable, arguments and permissions.
In particular, check the [GitHub runner](../../server/github/metered-runner.ts),
which can pass non-GitHub commands directly to [spawnCommand](../../server/workers/spawn-command.ts).
Update only the affected rows and their test expectations.

## How to review a difference

Each tab-separated row records source owner, detection kind, expression key, family, trigger, executable class and tool profile. Keys include digests to avoid copying raw arguments. Worker keys also carry role, stage and access when statically known. The report adds the current line and the account, environment, endpoint, fallback and stop rules for each route. A selected role or profile must be resolved by the runtime. No destination is authorized by this list.

A missing, changed, duplicated or stale site fails the check. Investigate the source and its callers, then update only reviewed rows and their cases. Never accept unexplained destinations. Support records include ordinary process, HTTP and same-name operations examined during review. The scanner recognizes syntax, local forwarding functions and selected policy sources. It fingerprints whole scripts for shell, Python, Ruby, workflows and hooks. It cannot prove coverage of generated code, arbitrary aliases, dynamically loaded dependencies or a remote service.

The scanner can omit calls through the Office command wrappers (`execute`, `command`, `exec`) when the executable is a literal `git`, `gh`, `twg`, `az`, `tar`, `unzip`, `plutil`, `security`, `launchctl`, `rm` or `/bin/ps`, so a file without a process row may still run those tools. Recognized native calls and aliases can still produce rows for these executables, and the command wrappers remain in scope for dynamic executables and explicit `shell: true` options.
