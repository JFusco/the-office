# Verify a display repair

Office can reproduce a small set of presentation errors using fixed inputs.
These checks exercise the functions loaded by the running service. They
do not fetch deliveries, contact build providers or inspect project tickets.

| Check | Input and required result | Only permitted selector and new test |
| --- | --- | --- |
| `blocked-summary-history-last-v1` | One stop without a cause and one historical failure. Show history last. | `src/health/blocked-summary.ts` and `tests/unit/ui/blocked-summary-history-last.test.ts` |
| `slack-activity-expiry-v2` | A cached receipt at exactly 24 hours. Describe the last recorded delivery without claiming recent activity. | `src/health/service-health-view.ts` and `tests/unit/ui/slack-activity-expiry.test.ts` |
| `build-observation-skew-v1` | A build observation 20 seconds ahead of the snapshot. Even after 21 seconds the same snapshot must still show 70 seconds last confirmed. | `src/timing/live-timing.ts` and `tests/unit/ui/build-observation-skew.test.ts` |

## Observe one check

The Mac operator selects one row in `overlord/display-check.json` under
the Office data directory. Use a regular, owner-only file with one link,
mode `0600` and exactly these settings, replacing the probe value as needed.

```json
{"version":1,"probe":"slack-activity-expiry-v2"}
```

Only the verified startup manifest, known source hash and exact failing
output can open an incident. The API repeats the observation when reporting
a current failure and on both sides of the provider lookup for a repair.
A disabled, unreadable, changed or unknown selection supplies no new evidence.
Selecting another check preserves the previous incident. While a display
repair is in progress, another check cannot begin a repair.

## What the investigator and reviewers receive

For Slack, Office runs the cached row one millisecond before expiry and at
expiry. It also calculates the server response for the same synthetic receipt
at both times. For the build timer, Office compares the same snapshot at
receipt and after 21 seconds. Each check must reproduce the control and the
observed result, including when the service checks a deployed fix.

The investigator and both reviewers receive the synthetic inputs, control,
observed result, expected result and the exact original selector source.
Each review reads the current incident again and verifies its revision, episode,
source and comparison. The final reviewer also checks the candidate commit. The subject digest covers the
comparison. A changed control, mismatched packet or unknown source cannot
supply evidence. The investigator may still decline a repair.

The original `slack-activity-expiry-v1` decision remains in history. That
identifier can only confirm a passing observation when separately selected.
It cannot open a new failure or grant a repair. The independently checked
version requires its own first episode and explicit approval. A version
change never rewrites the earlier decision.

## Authorize a single repair

Pause the Overlord and confirm it has no pending claim or unresolved write.
Use the [private repair policy](overlord-repair.md). A detector alone cannot
publish anything. Each new check needs a separately approved exact grant for
its first episode. Verify that the deployed source is also the current main
commit. From the reviewed Overlord installation, preview the grant locally
with that full commit and the chosen identifier.

```sh
node --import tsx --input-type=module - "$sourceCommit" "$probe" <<'JS'
import { displayAuthority } from './server/overlord/display-authority.ts';
const [source, probe] = process.argv.slice(2);
const target = probe && displayAuthority(source, probe);
if (!target) throw Error('Unknown source or check');
console.log(JSON.stringify(target.grant, null, 2));
JS
```

Compare its identity, source, files, test and binding with the observation.
For an approved case set `mode` to `deliver`, supply that object as `grant`
and omit `pilot`. Only the original summary trial supports a derived grant
via `pilot`. A past approval does not carry over. Keep the normal independent
provider and checklist settings unless a scoped exception was granted.
Resume the agent only after checking its policy, detector and App readiness.

The writer must return the exact approved edit and fixed literal regression.
Two fresh reviews, an isolated failing assertion followed by a pass, local
checks, hosted CI and the guarded deployment still apply. Office checks the
actual GitHub merge parents and file contents before accepting a binding.

## Inspect a held review

Read the private Overlord status under `repairs`. The `proposalReview` and
`candidateReview` fields show each independently checked reply. A null means
there is no known result, including for old records. Keep those decisions intact.

| Result | Meaning |
| --- | --- |
| `approved` | The reviewer approved the exact display change. Later checks can still stop it. |
| `refused` | The reviewer declined it. |
| `scope` | The reviewer did not confirm a display-only change. |
| `fingerprint` | The reply referred to a different target. |
| `session` | The review session was missing or reused. |

Read the hold reason separately. It can identify an unverified comparison,
a changed release or owner, a failed checkout, or an isolated candidate build
or validation that did not complete.
An unknown failure stays unclassified. The private checkpoint binds each new
review to its claim, step, head, target and digests of the session, native
result and comparison when present. It retains no free-form review text.
A saved result cannot grant a retry, execute a change or replace a live check.

## Verify or stop

Once the repair is active, Office runs the selected check again.
The repair resume switch and deployment fence still apply. The incident ledger
records the admission, result and verdict together. Verification requires
the passing file hash, output, deployed release and matching event history.
A display result cannot resume a ticket, dispatch a worker or grant another
attempt. An unexpected result leaves the case unresolved.

### When another release carries the fix

A newer Office deployment may already contain the merged correction while
the Overlord is waiting for idle. Leave the original check selected for
verification. The Slack expiry and build timer checks have fixed controls.
For these checks Office can verify a later release without deploying the
older merge. The summary and historical Slack checks still require the
exact merge.

Office checks GitHub's comparison of the original merge and the running
commit, including both endpoints and the common ancestor. It checks the
startup manifest and reads the installed selector and regression bytes.
It runs the loaded selector and its control again before clearing the
original episode. A change of activation before clearance requires a fresh
deployment mark. A missing file, different behavior or inconclusive
comparison leaves the incident open.

The incident keeps the repair merge in `commit` and the actual activation
in `release`. The Overlord checks that activation against the local receipt
and two health readings. It also checks the original episode, both reviews,
the candidate and all five App receipts. A drive wake can finish the original
private case in diagnosis mode after the grant is removed. Look for
`independentRelease` alongside the original `commitId` in repair status.
No controller launch, publication, worker run or ticket retry follows from
this evidence. A reserved launch or unresolved write keeps its original
reconciliation procedure.

To stop, pause the agent. Preserve the checkpoint and reconcile outstanding
requests before changing policy. Remove the selection and restore diagnosis
mode without the grant or delivery options. Retain the original evidence.
If a release needs rollback, follow the [deployment procedure](deployment.md)
and verify the active release again. A return to the faulty selector after
clearance is a new episode and cannot reuse the old grant. Before moving to
another check confirm the earlier case is complete, refresh the source and
obtain the next grant.
