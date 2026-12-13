# Deployment

How a release of the Office is built, activated and rolled back on this machine. The process
rules are in the Office process, under [Deployment](office-process.md#deployment).

## What runs a deployment

`pnpm office deploy` does not deploy from the checkout it is typed in. It starts the **controller**
from a pinned release: `.local/controller-pin.json` names a release under `.local/releases/`, and
that tree's `server/release/controller-entry.ts` runs the whole operation. The target release's own
code never drives its own activation unless the pin names the same commit.

Files, all under the data root (`.local/`):

| Path | Holds |
|---|---|
| `controller-pin.json` | The release that runs deployments |
| `deploy.lock` | The one deployment in progress |
| `deployments/<operation>.jsonl` | The operation's journal: its facts and every step |
| `deployments/<operation>.token` | The fence token, owner-only, removed once the fence is released |
| `deployments/<operation>.prior.plist`, `.target.plist` | The plist before, and the one prepared for the target |
| `deployments/<operation>.launch.json`, `.outcome.json` | That the controller was launched, and how it ended |
| `deployments/controller.sqlite` | The controller's Effects: one record per mutation |
| `deployments/STOP.json` | Present when a deployment needs a person |
| `backups/<operation>/` | Store copies, `inventory.json` and, for version 2, `recovery/` for the controller and release records. A configured project with no store file yet is listed under `absent`, not copied |
| `active-release.json` | The receipt of the last verified activation |

## Commands

```text
pnpm office release build [COMMIT]   build .local/releases/<sha> (never activates)
pnpm office release current          the release the launchd plist names, verified against its manifest
pnpm office deploy COMMIT [--idle-minutes N] [--below-floor]
pnpm office deploy status            pin, lock, STOP record, last operations (reads files only)
pnpm office deploy resume OPERATION  continue an operation whose controller died
pnpm office deploy end OPERATION     release the fence that operation holds, nothing else
pnpm office deploy pin COMMIT        name the release that runs deployments
```

`deploy COMMIT` takes a full 40-character SHA of a release already built. It exits 0 only when the
target serves and was verified. The service may be busy when it starts: the fence stops new work
being admitted, and `--idle-minutes` (default 5, at most 240) bounds how long the work already in
flight may take to drain. No new work starts in any project while the fence is held, so a long wait
is a long pause. If the service is not idle in time, the fence is released and nothing else changed.

`deploy COMMIT` launches nothing unless the target is the **release floor** or descends from it.
The floor (`server/release/release-floor.ts`, now `252f140`) is the oldest commit whose release can
read the stores as they are saved. A store keeps its state in parts and drops the whole state row
at its first saved change beyond what a start writes. An older release reads only that row: on a
store without it, it would start from nothing, and a row it then saved would disagree with the
parts and stop later releases opening that store
([A store whose saved copies disagree](office-process.md#a-store-whose-saved-copies-disagree)).
The command reads the history of the checkout it is typed in, since a release directory carries
none of its own. It reads commits as they were made (no replacement refs or graft file) and fetches
nothing. A shallow clone, a target or a floor that checkout does not have, and a git failure are
refused as well: the floor holds only on proof from a complete history. `--below-floor` skips the check and prints that
it did. It is a person's decision, for stores that still hold the whole state row, such as a backup
from before the row was dropped. Before going below the floor, stop each affected database's
writers and take a current consistent copy as described in the [Office process](office-process.md#saved-state-in-parts-and-the-rollback-floor).
`resume`, `end`, `pin` and `status` are not checked, and a release
activated by hand never passes through the command.

## Outcomes

| Outcome | Meaning | Service | Fence |
|---|---|---|---|
| `deployed` | The target serves; `/api/health` confirmed its hash and a new instance | Target | Released |
| `refused` | A precondition failed before anything changed, including a read of the service that failed before the fence was taken | Unchanged | Untouched |
| `aborted` | The service did not become idle in time, or could not be read before the stop was sent; it was left running | Unchanged | Released |
| `rolled-back` | Activation failed, or the store backup or snapshot before it failed, and the previous release serves again | Previous | Released |
| `stopped` | A person is needed; `deployments/STOP.json` says where | See the record | Usually held |
| `ended` | A person had that operation's fence released with `deploy end` | Unchanged | Released |

## A normal deploy

1. `pnpm office release build <sha>` and confirm it reports the manifest.
2. `pnpm office deploy <sha>`, with `--idle-minutes N` when work in flight needs longer than five
   minutes to drain. A deployment is refused while an earlier one is unfinished.
3. Read the outcome. `pnpm office release current` and `/api/health` should agree with it.

## Bootstrap: the first deployment and the first pin

The controller needs a service that reports the deployment fence in `/api/health` and a pinned
release that contains the controller. Neither exists until this is done once, by hand:

1. Build the release that contains the controller: `pnpm office release build <sha>`.
2. If the running service does not yet report `fence` in `/api/health`, replace it by hand one last
   time, the way releases were activated before: stop the service at `busy: false`, back up the
   stores, point the plist at the new release, start it, and check `loadedHash`.
3. Pin the controller: `pnpm office deploy pin <sha>`. The release must verify and contain
   `server/release/controller-entry.ts`.
4. The first `pnpm office deploy <next sha>` is run by a person who is watching it.

The launchd commands the controller issues (`launchctl bootout` and `bootstrap` in the `gui/<uid>`
domain) are covered by tests with an injected runner only. Their behaviour on this machine is
confirmed by that first watched deployment, not before.

Changing the pin later is also a person's decision. A release that changes `server/release/` is
still activated by the pin that was in place when its deployment began.

The controller validates the local `office-config.json` with its own release's rules when it
starts, and the pin can lag behind the service release. Every launch first loads the controller's
start-up modules with this data root, and a release that cannot load them is refused with nothing
written: no launch record and no STOP. The refusal names the controller release and its error. If
the release rejects a configuration that only a newer release accepts:

- **Fresh deploy.** Either correct the configuration, or have a person pin a release that accepts
  it.
- **Resume, or an end with a journal.** The operation keeps the controller its journal recorded.
  The configuration must be one that release accepts.
- **End without a journal.** It uses the current pin.

A refused end changes nothing, so any STOP and any held fence still stand.

## When a deployment stops

A STOP record refuses every further deployment until a person removes it. Start with:

```text
pnpm office deploy status
pnpm office release current
curl -s http://127.0.0.1:4318/api/deployment-fence
```

The record names the operation and the last journaled step. Then, by case:

- **The controller failed before journaling.** Read the saved `<operation>.launch.json` and
  `deploy status`. Resolve the start-up failure and confirm the controller is gone before clearing
  STOP and retrying the deployment. This covers a launch that passed the start check and then
  failed, for example after the configuration was edited in between. A start check that fails
  refuses the launch with no record and no STOP.
- **The controller died with a journal and no outcome.** Check the lock and confirm the controller
  is gone. Follow the STOP instruction for the deployment ID, including when a rollback was
  interrupted or the last step already completed. Clear STOP before running
  `pnpm office deploy resume <operation>`. A pending mutation is settled by read-back.
- **The controller timed out or exited non-zero after saving an outcome.** Read that outcome in
  `deploy status` and check the service and fence before clearing STOP.
- **An `end` launch failed.** Read its launch record and check the fence for the owning deployment
  named in STOP. After confirming the service state, use `deploy end <operation>` for that
  deployment if its fence is still held or its outcome is unfinished.
- **A step could not be confirmed** (`fence`, `stop`, `backup`, `snapshot`, `record` or `release`,
  or a rollback's `halt`, `plist`, `start`, `verify` or `release`, shown as
  `rollback-…:<step>`). Look at what launchd runs
  and what the fence says, put the service in the state you want by hand, then
  `pnpm office deploy end <operation>` and remove the STOP record. `<operation>` is always the
  deployment's ID, also when the step named is a rollback's. A `backup` or `snapshot` here is
  uncertain: the service was no longer confirmed stopped, or the step's outcome is unknown. A
  backup or snapshot that failed for a known reason is not this case. No target plist was intended,
  so the deployment rolls back once the service is confirmed stopped and ends `rolled-back` with no
  STOP.
- **The journal ends in a cut-short line**: its last step is unknown, so nothing is undone on its
  word. Treat it as the case above.
- **A rollback could not prove the stores were unchanged.** From target plist intent onward the
  rollback needs a complete baseline. A missing baseline, an unreadable store, an admission, or a
  changed store blocks restoration. A target that only started under the fence is not a change; one
  that added a table or index, migrated saved state beyond what a start rewrites or wrote any other
  row is, so a release with a store change is not rolled back once it has opened the stores. A
  project store that was absent at the snapshot and exists now is also a change. The snapshot has
  nothing to compare it with, so nothing shows the previous release can read what it now holds.
  Check the STOP reason, confirm the service is down and the fence is held, then decide between
  fixing forward and restoring a complete backup from `backups/<operation>/` by hand. When the
  service runs what you want, run `pnpm office deploy end <operation>` and remove the record.

`deploy end` releases only the fence that operation's token holds. It does not resume a project,
change a pause or clear a drain, and it leaves the STOP record for you to remove. An operation that
had recorded no outcome is recorded `ended`. After that it cannot be resumed, and it no longer
refuses later deployments.

`deploy resume` answers "already ended" for an operation that recorded an outcome. There is nothing
to continue: read the outcome in `deploy status` and act on the service by hand if it is not what
you want.

Ctrl-C or a closed terminal can end the launcher while the detached controller continues. The
launcher owns the overall deadline and writes STOP for a controller crash or hang. If the launcher
exits first, a later crash or hang can leave only an unfinished journal. Use
`pnpm office deploy status` to check the lock and saved outcome. After confirming the controller is
gone, use `deploy resume <operation>` or `deploy end <operation>` to settle an unfinished journaled
deployment.

## What a deployment never does

- Restore a store from a backup.
- Resend a step whose outcome is unknown.
- Pause, drain or resume a project.
- Switch controller code in the middle of an operation.
- Release a fence another deployment holds.

## Check a backup

From a checkout with the restore checker, run
`pnpm office release check-restore .local/backups/<operation>`. Use the original directory
or a private copy preserving the data root layout. Keep the deployment journal, the
project evidence and the monthly archives available at their original relative paths.
Leave the running Office and the backup files untouched.

The command prints JSON with the operation, inventory SHA-256, status and gaps.
Only `verified` exits zero. Keep every `unverified` or `failed` set and its report.
A failed check calls for better coverage and a new drill. It grants no permission to
remove a backup, replay an action, or start a service on restored data.

- The **pinned controller** must include the version 2 writer to produce new evidence.
  With the service stopped and the deployment lock held, SQLite's backup API captures
  committed database content including the WAL. This includes a separate copy of the
  controller's database at `recovery/deployments/controller.sqlite` while its own backup step waits.
  The inventory records a gap if that snapshot could not be captured. The frozen journal ends at
  that step's intent. Its later receipt binds the inventory bytes. Release manifests,
  the active record and the controller pin are saved separately. They identify the
  binaries needed for recovery. Keep those release trees available.
- Evidence files and monthly history remain external dependencies. Each saved range
  starts at zero and ends before `bytes`. The whole range is hashed. For archives the
  checker also verifies the count and ordered digest of JSON record IDs, including
  repeated IDs. An append after the saved range is safe. A missing, rewritten or
  torn prefix invalidates proof. The checker never trims an archive.
- Every database is copied to a fresh private directory. The drill checks its size,
  hash, SQLite header, schema, integrity and foreign keys. It reads the saved row and
  parts with the normal conflict checks, then opens, upgrades and closes the private
  stores twice. It checks claim and admission links, delivery owners including bot
  adoptions, open outbox sources, time records, lesson citations and bound evidence.
  Harper’s acceptance ledger preserves source IDs beyond the 100 displayed retrospectives.
  Earlier lessons retain inline evidence. Lessons with a saved source subject depend on
  the matching frozen packet unless a retired lesson has a recorded expiry. Pending
  packet digests must match. Azure goal documents are checked against their saved text.
  The drill compares outstanding writes and lesson references after both starts.
  No scheduler or provider adapter runs. A verified backup can contain an uncertain
  write. Its original intent and receipt still govern any later read-back.
- The Overlord wake lock under `overlord/` is independent of the deployment
  lock. Without an observer directory the backup leaves the original version 2
  layout alone. Under the wake lock it records an empty installation as absent,
  or uses SQLite backup to capture the private Store at
  `recovery/overlord/checkpoint.sqlite` and hashes any monthly history prefixes.
  A busy writer, orphan SQLite sidecar or failed export leaves a gap. The drill
  reads only the isolated database and checks the decision, claims, admissions
  and Effect receipts across both restarts. This does not wake the observer or
  restore its LaunchAgent, owner configuration or pause setting.
- Version 1 has no proof of the controller snapshot or archive prefixes and stays
  unverified even when every SQLite copy passes. Absent project files, unsupported
  evidence outside owned storage, and a separately running Overlord writer without
  a coordinated checkpoint also prevent verification. A drill checks the recorded
  material only. It cannot validate live provider state or substitute for a controlled
  restoration by an operator.

## Generated updates after a repair

The automatic wiki and Graphify refreshes can land before the next Overlord
wake. The repair controller can still deploy the original, reviewed merge if
only those generated updates followed it. The repair must have been based on
the exact running source. Its release floor, known candidate tree, exact paths,
verified backup, controller pin, fence and idle checks still apply.

Before reserving a launch, the Overlord refreshes the private checkout and
checks each intervening PR against GitHub. It verifies the repository, branches,
actor, merge signature and parents, producer run and successful PR workflows.
It rereads the remote tip and Office state. Both the private builder and the
pinned controller verify local Git history again. The deployment journal binds
the exact GitHub-verified main commit. Every admission and fence preflight,
including a resumed operation, requires that same tip. Older bindings without
this evidence still require main to equal the original repair merge.

At most three merges qualify. These are one generated wiki journal for the
repair, one Office map refresh and one journal for that refresh. The allowed
changes are regular generated files with exact paths and blob changes that
match their original bot commits. A manual change, new runtime code, changed
mode, unrecognized parent, missing evidence or code change followed by a
revert stops deployment. A different tip never becomes the release target.

Keep the previous controller available for rollback. An older pin accepts
only the exact main tip. An interrupted launch is read back from its original
journal. Do not repeat the launch to clear a hold.
