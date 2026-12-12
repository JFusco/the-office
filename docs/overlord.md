# Overlord observer

The observer is an independent macOS user LaunchAgent. It runs once after login and every five minutes while the user is logged in and the Mac is awake. Closing the desktop apps has no effect. Launchd can coalesce missed intervals on wake. A powered-off or logged-out Mac cannot observe the Office.

## What a check does

One process reads the service health, active release receipt, open incident subjects and open GitHub issues and PRs. It uses a bounded read-only GitHub CLI call. An explicit incident ID or fingerprint in an open issue or PR is sufficient to defer work. A match never binds a fix. Record work still private to another session in `overlord/owners.json` under the Office data root as a JSON object keyed by incident ID, with short owner names such as `Claude`. Clear that entry only after the owner finishes. A missing GitHub result or invalid owner file prevents selection.

A held subject, unverified release, deployment lock, STOP, paused service, stale owner, missing eligibility or unresolved Effect prevents admission. Ellis receives an investigation recommendation for unexplained causes. The Overlord ranks remaining harness candidates by affected subjects. The selected incident still needs diagnosis. No model is invoked. There is no publication, GitHub write, job resume or deployment command.

The observer keeps a private `overlord/checkpoint.sqlite` and PID lock inside the data root. It never joins project intake or uses the deployment database. A selection claim and its completion commit together. A prior open claim or uncertain write requires reconciliation before a new selection. A successful unchanged observation returns a fresh report without another durable admission. The most recent changed decision and its check time survive a restart. The first failed health read in an outage reports `escalate: true`. Failed checks back off up to an hour. Recheck a service failure locally.

## Install an approved version

Use a separate installation for the observer. From the Office checkout, set `commit` to the full reviewed merge commit and `data` to the absolute service data root. Set the real Office loopback port in the plist command. The pinned Node and GitHub CLI binaries must remain available to the user LaunchAgent. Use a new version directory on each upgrade.

```sh
set -eu
git rev-parse --verify "$commit^{commit}"
agent="$HOME/Library/Application Support/The Office/Overlord/$commit"
plist="$HOME/Library/LaunchAgents/com.jfusco.office.overlord.plist"
mkdir -p "$HOME/Library/LaunchAgents" "$(dirname "$agent")"
mkdir -m 700 "$agent"
git archive "$commit" | tar -x -C "$agent"
cd "$agent"
pnpm install --frozen-lockfile
node --import tsx server/overlord/main.ts plist "$data" "$(command -v gh)" 4318 > "$agent/observer.plist"
/usr/bin/plutil -lint "$agent/observer.plist"
node --import tsx server/overlord/main.ts check "$data" "$(command -v gh)" 4318
install -m 600 "$agent/observer.plist" "$plist"
/bin/launchctl bootstrap "gui/$(id -u)" "$plist"
```

## Inspect, pause or disable

Run these commands from the pinned installation directory. `status` reads the last durable decision, selected owner, reason, model, next check and prior claim state. During an outage, `last.outageEscalatedAt` shows the first escalation time across retries and skipped health reads. The next successful health read clears it. Run `check` for a current report. Check the observer's last exit and registration with `launchctl print`.

```sh
node --import tsx server/overlord/main.ts status "$data"
/bin/launchctl print "gui/$(id -u)/com.jfusco.office.overlord"
node --import tsx server/overlord/main.ts pause "$data"
node --import tsx server/overlord/main.ts resume "$data"
```

To disable, pause the observer, boot it out and move its plist out of the login directory. Keep the checkpoint.

```sh
node --import tsx server/overlord/main.ts pause "$data"
/bin/launchctl bootout "gui/$(id -u)" "$plist"
mv "$plist" "$agent/disabled.plist"
```

## Roll back the observer

Before pausing for rollback, record whether `status` shows `paused: true`. If the current agent is registered, unload it using the disable steps above. Keep `overlord/checkpoint.sqlite` and use the same `$data` root. Set `prior_agent` to the absolute path of the prior reviewed installation and load its saved observer plist using the same label and login path.

```sh
cd "$prior_agent"
install -m 600 observer.plist "$plist"
/bin/launchctl bootstrap "gui/$(id -u)" "$plist"
```

From the prior installation, run `node --import tsx server/overlord/main.ts resume "$data"` only if observation was enabled before the temporary rollback pause. Leave an intentional pause in place. Run `node --import tsx server/overlord/main.ts status "$data"` there and confirm `paused` matches the original state.

## Supervised publication and future repair authority

Before enabling any repair, verify a coordinated backup of the private store and an isolated end-to-end recovery. Use the [supervised App procedure](./overlord-app.md) for the separate Office-only binding and a verified route for each operation. A comment receipt grants no permission to push, create a PR or merge. No fallback to the operator is authorized for autonomous publishing.
