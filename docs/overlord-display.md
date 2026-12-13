# Verify a health summary repair

On an Office health panel, current stops with no recorded cause should appear
before historical failures. This trial exercises the shipped `blockedSummary`
function using one stop of each kind and zero other causes. The input is fixed.
It says nothing about the number of stops in a particular project.

## Observe

The Mac operator can opt in with the private, owner-only file
`overlord/display-check.json` in the Office data directory. It must be a
regular file with a single link, mode `0600` and exactly these settings.

```json
{"version":1,"probe":"blocked-summary-history-last-v1"}
```

The Office looks for the known source hash in its loaded manifest. Only a
verified matching release and the exact reversed text can open the incident.
An unreadable source, different rendering or disabled probe gives no new
authority. The API repeats the check before describing it as current.
The Overlord can inspect this Office-owned subject without borrowing a
project's identity or sending it to project recovery.

## Authorize a single repair

Use the [private repair policy](overlord-repair.md) and pause the agent
before changing it. A detector alone grants no delivery authority. In a
reviewed delivery policy set `mode` to `deliver` and `pilot` to
`blocked-summary-history-last-v1`, omitting `grant`. Only the first exact
episode qualifies. The harness derives an exact grant from the original
release and case and reconstructs it after restart. The alternative is an
operator-supplied exact grant with identical scope and no pilot setting.
Retain the existing CLI, review, CI, App, backup, ownership and release checks.

The only permitted proposal swaps two label entries in
`src/health/blocked-summary.ts` and adds the fixed assertion in
`tests/unit/ui/blocked-summary-history-last.test.ts`. The harness checks both
files byte for byte before the existing isolated red and green test and
independent implementation reviews. Changes to the probe, expected text,
tests already in the repository, workflows and provider behavior are excluded.

## Verify or stop

Once the exact fix is active, the Office runs the same selector again with the
same input. The repair resume switch and deployment fence still apply. The
check records admission, outcome and verdict together. Uncertain evidence
keeps the case open. A recurring failure needs operator review. A successful
result requires the expected output and matching release receipts. It counts
as a display check only. It cannot resume a ticket, dispatch a worker, publish
an external change or grant another attempt.

To stop, pause the Overlord and retain the checkpoint and any pending intents.
Reconcile an unfinished request before changing the policy. Remove the opt-in
file to disable the check. A later change of policy cannot take over an earlier
repair. Keep the verified deployment and rollback records.
