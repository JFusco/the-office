# Overlord observation and recovery

The observer is an independent macOS user LaunchAgent. It runs once after login and every five minutes while the user is logged in and the Mac is awake. Closing the desktop apps has no effect. Launchd can coalesce missed intervals on wake. A powered-off or logged-out Mac cannot observe the Office.

## What a check does

One process reads the service health, active release receipt, open incident subjects and open GitHub issues and PRs. It uses a bounded read-only GitHub CLI call. An explicit incident ID or fingerprint in an open issue or PR is sufficient to defer work. A match never binds a fix. Record work still private to another session in `overlord/owners.json` under the Office data root as a JSON object keyed by incident ID, with short owner names such as `Claude`. Clear that entry only after the owner finishes. A missing GitHub result or invalid owner file prevents selection.

Each open incident can include `actionFacts` in `GET /api/incidents?open=1`. The Office checks the local owner records. The observer matches each fact to the project, incident revision, subject and digest. Older services can omit these facts. Missing or conflicting evidence keeps the incident visible and out of repair selection.

A held subject, unverified release, deployment lock, STOP, paused service, stale owner, missing eligibility or unresolved Effect prevents admission. Every open subject in a group needs evidence of a current harness failure before the group can compete for diagnosis. The observer ranks those groups by the number of affected subjects. The selected incident still needs diagnosis. The observer makes no model call, publication, GitHub write, job resume or deployment.

### Reading the next action

Each saved row contains `actions` for its open subjects. Use the project and digest to match the stop to its original ledger entry. The owner, action, missing evidence and recheck condition describe who can move it forward. These are recommendations. They never clear a wait.

| Evidence | Next step |
| --- | --- |
| Interrupted refresh or poll | Match the original request and its outcome. Verify any downstream adoption or publication separately. A fresh poll proves only its own outcome. |
| Recovery in progress | Follow the existing owner and its receipts. Keep a linked checkpoint visible with the original run. |
| Uncertain provider action | Read the original target. After two confirmed GitHub hours misses, the Overlord investigates and Joe can approve a specific correction. |
| Improvement proposal or unexplained stop | Check existing coverage or ask Ellis to investigate. A Harper reference indicates a learning opportunity alongside the operational decision. |
| Rejected planning request | Verify the exact ticket owner. Wait for any active session. Incomplete findings cannot establish who was at fault. |
| Current, unowned harness failure | Consider diagnosis after checking all guards for every subject. |

The first positive check covers a request schema that a worker adapter rejected before dispatch. The rejection must match the current stage, provider, schema evidence and incident episode within the worker failure window. Other causes stay with the appropriate owner until the Office can verify their current state. A completed claim cannot establish the result of a provider read.

The observer keeps a private `overlord/checkpoint.sqlite` and PID lock inside the data root. It never joins project intake or uses the deployment database. A selection claim and its completion commit together. A prior open claim or uncertain write requires reconciliation before a new selection. A successful unchanged observation returns a fresh report without another durable admission. The most recent changed decision and its check time survive a restart. The first failed health read in an outage reports `escalate: true`. Failed checks back off up to an hour. Recheck a service failure locally.

## Following blocked work

The optional `drive` wake makes the Overlord responsible for following eligible work.
The Office executes a closed set of read-only investigations and local reconciliations.
The normal `check` and `plist` commands remain passive.

1. Install the reviewed version as described below. Deploy the compatible Office first.
2. With the Office's automatic repair resumes enabled, create a random 32-byte key
   encoded as 64 lowercase hex characters in `$data/overlord/recovery.key`. Use a private
   directory and a new owner-only regular file with mode 0600. Never put the key in a
   plist, a command argument, an issue or a log.
3. Use `drive-plist` in place of `plist`. Stop the earlier agent before bootstrapping
   its replacement. The label and checkpoint directory stay the same.
4. Inspect `status` for the most recent drive summary. Read
   `GET /api/overlord/recoveries` with the private `x-office-overlord` header.
   It shows the latest receipt for each of the 100 most recently updated cases per project.
   Compare the original rows with the current blocked queue and open incidents. A missing
   row alone cannot prove that the original operation succeeded.

The wake hands over only exact incident revisions and digests for fresh, eligible
groups. The service rechecks these against its own records at
`POST /api/overlord/recoveries`. It rejects a changed instance, disabled switch,
deployment, paused owner or mismatched credential. The caller cannot specify a command,
provider target, remedy or successful result.

| Case | Evidence required |
| --- | --- |
| Rejected implementation plan | Fresh, clear ticket ownership and a matching hands-off stop. A held referral uses complete pre-work finding counts. A restart requires the sealed original advisory-only result and any retained counts must match it. |
| Failed internal IT report | Same read-only assignment, answered reply and matching receipts without an outstanding write |
| Native checkpoint | The original linked owner and accepted run with matching independent completion evidence |
| Pre-worker source comparison failure | One shared read per admitted batch, matching workflow identity, complete saved packet and proof for every covered pair |

The Office groups the blocked rows by their underlying failure. Its case journal survives
restart and retains every reservation and result. A stop that reopens after verification
keeps the prior proof and requires inspection. A transient read waits ten minutes, then twenty. The third unsuccessful check holds
for changed evidence. An interrupted claim spends an attempt. The original external operation
is never repeated. A final verified disposition supplies one material learning opportunity
to Harper. A case marked held records the missing decision or evidence. Inspect its reason
before acting. An unsupported stop retains its existing owner and controls.

For a rejected plan, inspect the subject action in `status`. The Overlord rechecks the
ticket on each observation. A competing intake review, IT investigation, shared branch
or checkout prevents the handoff. A recorded worker mistake can still go to Harper.
If the original stop lacks counts, the service can inspect the sealed result while
the candidate remains intact. A missing result or unresolved blocker keeps the hold.
Only an advisory-only rejection with a verified original assignment, current open
issue, clear ownership and untouched candidate can return to independent Lead review.
Every open pull request must be linked to other work before an automatic return.
Known competition is checked again after 30 minutes. It spends no handoff and
transient read failures retain their separate bounded budget.
The recovery receipt records one local handoff per job. It grants no writer approval,
board change or lesson credit. See [reviewed planning](office-process.md#reviewed-planning-requests-during-github-implementation).
Another session's work can settle through the Office's existing
[completed issue check](office-process.md#an-issue-closed-as-completed-retires-its-job)
after ownership clears. No planning diagnosis writes to GitHub or grants a retry.

Use `pause` to suspend wake admissions. Restore the previous passive plist or remove the
private key to disable active recovery. Retain the journal, failed records and comparison
packets. A rollback to a build without these proofs can display earlier blocks again.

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

Run these commands from the pinned installation directory. `status` reads the last durable decision, owner, reason, model, scheduled recheck and prior claim state. `decision.recordedAt` stays unchanged on an identical wake. `decision.withoutActions` counts subjects in older checkpoints that still need a fresh assessment. The Harper count overlaps with the operational actions. During an outage, `last.outageEscalatedAt` shows the first escalation time across retries and skipped health reads. The next successful health read clears it. Run `check` for a current report. Check the observer's last exit and registration with `launchctl print`.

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

## Archive a failed native attempt

Use only after Joe explicitly accepts incomplete history for one failed run.
The supported case is an exhausted scheduled catalog attempt that stopped at
the frozen install. Preserve missing command outputs and detached task results.
Do not open transcripts to fill those gaps.

1. Read the held native case from the authenticated recovery list. With the
   same local recovery credential, request
   `GET /api/overlord/recoveries?nativeArchive=<case key>`. Keep the credential
   private. The response contains the exact record and evidence hashes only.
2. Confirm the original run and checkpoint, completed claims, inactive process
   groups, failed native attempt, unchanged local checkout, issue, visible
   comments and project card. The Office requires fresh, complete session
   coverage with clear ownership for that issue. Publication, unsettled
   writes, competing work or an open diagnosis or retrospective stops the
   procedure.
3. Use the existing `retire-incomplete-history` Office command on that project.
   Set `historyRetirement.acceptIncompleteHistory` to true, record the decision
   and remaining gaps in `reason`, and pass the returned `target` as the sole
   element of `targets`. Office verifies the evidence again at execution.
4. Inspect the original request and its saved disposition before any further
   action. The failure and linked checkpoint leave the active queue together.
   Their original statuses, counters and Overlord hold stay in history.
   No provider write, successful recovery, extra run or scheduling change
   follows from this command. Check the next ordinary slot separately.

## GitHub hours corrections

With active recovery enabled, the Overlord sends the current incident revision
and its complete set of subject digests. The Office derives each eligible hours
item from its own records. In a shared incident, an approval for one item gives
no authority over any sibling. Investigations are read-only by default.

1. Run the installed Overlord's `status` command. Inspect
   `recovery.lastDrive.hours` after a successful wake. A proposal lists the project,
   day, failed publication, previous board value, attempted total, current measured
   seconds, proposed absolute total, last field update, release and evidence digest.
   Confirm the held day and inspect the saved receipts. A proposal is advisory.
   The measured seconds and proposed absolute total can include later, never-attempted
   pending days of the same ticket, so check those days against the work log before creating the grant.
2. For one approved proposal only, create `$data/overlord/hours-approval.json`
   as a new private regular file with mode 0600, one link and the same owner as
   the recovery key. Copy exactly `commit`, `projectId`, `entryId`, `publicationId`
   and `fingerprint` from that proposal. Add numeric `version` 1 and UTC ISO
   timestamps `issuedAt` and `expiresAt` at most 15 minutes apart. Never put
   a desired value in the grant. To withdraw an unused grant, remove the file.
3. Let the next drive check the original receipts, item, hours field, permission,
   unchanged value and timestamp again. It remeasures the covered days, including
   additional confirmed work on the held day and any later, never-attempted pending
   days with exact measured seconds and matching sources. It requires the same proof at
   the final claim. GitHub does not offer a conditional update on this field.
   Avoid editing it during the short interval between the last read and update.
4. Remove the grant after the wake. Confirm the separate verified correction Effect,
   the posted revision, current number on the same card and cleared outbox item.
   Preserve the original publications. If dispatch is uncertain or interrupted,
   let scheduled read-back reconcile the existing Effect. If the local evidence
   changes or read-back cannot confirm the exact receipt, the outbox explains why
   the item stays on hold. Ordinary `reconcile-time` cannot release a dispatched
   correction. Joe reviews the saved Effect, current board field and work log
   against the original publications. Never resend the correction.

Before an Effect is admitted, recheck the current evidence after a refusal such as
`ledger-conflict`, `board-identity-or-permission`, `field-changed`, `unavailable` or
`approval-mismatch` before considering a new proposal. Once an Effect is admitted,
a preflight or claim refusal due to pause, drain, a ticket hold, an expired grant,
changed evidence or a failed read records a `rejected` Effect with an empty
`dispatchedAt` and spends that publication's correction without sending it.
The drive reports `held` for the rejected Effect, the publication gets no new
proposal, and Joe reviews the original attempts and board history by hand.

Disabling active recovery stops new admissions. Existing provider
writes still need read-back. There is no authority here to run a ticket, change
an estimate, write a Jira worklog, send a message or update any other field.

## Investigating unfamiliar stops

Set `investigate` to `true` in the private repair policy to enable working sessions. Older policies leave them off. Keep the existing worker qualification and mode. Both the pinned drive and the running service must include this capability. A successful drive reports `investigation` as started, idle, busy, disabled or held. Check the selected project's **Service health** → **Blocked work investigations** for the original item, latest finding, owner and next review. A queued check or a model's conclusion is never proof of delivery.

The authenticated drive wakes the service without specifying a project, target or command. The service consults blocked scheduler rows and open incident subjects, even when no existing automatic recovery applies. A project pause, drain, deployment fence, disabled repair resumes or Overlord pause stops admission. The worker may research when ownership is unclear. A team referral needs clear ownership and Harper's ordinary admission checks.

Session inventory can expire during an investigation. If ownership becomes unknown and every other fact is unchanged, Overlord can finish the read-only turn. The original evidence still identifies its saved work. A change of known owner, a hold or a change in the case stops the turn. A pause, lost claim or policy change also stops it. Service health gives a short reason and a count of any saved tool results. An unconfirmed result requires checking the saved work before another attempt.

A temporary loss of visibility alone does not reset the retry count or move a deadline forward. A brief prepared under clear ownership stays pending until the original evidence matches a fresh, clear reading. The Office checks admission again before passing it to Harper. Advice prepared with unknown ownership needs fresh assessment when ownership clears.

A qualified model can request scoped repository reads and run scripts in a private macOS sandbox. The project checkout contains the filtered current tree and, when available, the preceding relevant first-parent revision. Its synthetic commits identify their original source hashes. Use the original hash for provider checks. The Office tree remains a separate filtered archive. The sandbox supplies Git, Node and shell tools for local edits and tests. It has no live refs, installed project dependencies, credentials or network access. A full project build may require the normal delivery checkout.

Within a wake, the investigator sees the remaining turns and reads, the per-turn
time limits and the stop rule. It can ask for independent sources together,
for example `history,changes`. Completion is recorded per read. An interruption
reports saved results and leaves any missing outcomes for reconciliation. The
next wake retains the existing backoff and checks ownership again.

The private project journal records claims, evidence changes and next steps. A team brief that cannot be delivered stays pending. The drive retries admission while the evidence is current. When new evidence arrives, the investigator reassesses the unsent brief. Only a bound, eligible Harper follow-up can reach Morgan. Other findings remain with Overlord in Service health. The private Overlord investigations directory holds per-episode scratch work, tool outputs and worker receipts. Keep these files private. Each wake admits at most one investigation, with up to six model turns. An unfinished experiment can continue later. The drive rechecks unchanged waits without paying for another turn until new evidence or a requested deadline. A stopped worker leaves its evidence and a timed recheck. To roll back, remove the opt-in, let the running operation drain and retain the journal and pending Effects.

## Supervising the queue from outside

The independent drive can ask the Office for a project-by-project inbox. With the existing recovery key, a local GET of `/api/overlord/recoveries?supervision=1` returns version 1. It includes blocked or interrupted PM jobs, stopped assignment reviews, open outbox actions, employee decisions, investigation leads and follow-ups. These lists overlap. Match by project and ticket, and use the underlying work identity for follow-through. Rows without an offered action can still be investigated. They grant no authority to write.

Enable supervision by setting `"supervise": true` alongside `"investigate": true` in the private repair policy after comparing the inbox to the live queues. Remove the supervise field to turn it off. The independent drive gives the working investigation priority. Only an idle result lets the short supervisor check the combined inbox for a complementary action. That fallback selects one revision, explains its finding and names the next check. A prior reserved session for the same release and offers prevents another dispatch.

The Office checks the service instance, active release, resume switch, ownership, policy, project and evidence again. In a transaction it takes the original investigation claim, records the intervention and saves a local request, a Harper referral for Morgan or a decision to wait. Reconciliation is available for a completed quota writer missing settings proof or an eligible finished conflict update. Pending advice stays with the original investigation and prevents a duplicate referral. It does not consume an independent read-back. A proven stale conflict can lead to an ordinary guarded base refresh with fresh checks. The harness still has to verify the original evidence. Unlinked outbox decisions, publication, card changes, hours approvals and held work gain no new authorization.

The session can compare recent redacted check summaries and open findings across stages. When the Office offers `reassess`, the session can request review of a specific published stop. The Office binds the offer to the original decision, branch, head, publication and review evidence. This allows judgment about new wording and unfamiliar projects without turning ticket text into instructions. The session can defer when the evidence is inadequate.

Only one such request is admitted for a published decision. An authenticated request records a distinct Overlord receipt on the job and in the investigation journal. It grants no operator approval. An ordinary claimed pass verifies the original card returns and can enter the existing body-only assessment. A changed description, changed human scope or uncertain write still stops the operation. Check the original receipt if that happens.

The investigation journal keeps the receipt and next check through later wakes. If a progressing delivery blocks again, observation marks the investigation interrupted and due, even when another case gets the next model turn. Check the original work for progress or another stop. A missing row or a request receipt alone cannot verify the outcome. Where an original follow-up exists, owner-confirmed completion supplies Harper with evidence of the intervention without claiming it caused the result.

The service refreshes session ownership before admission. Only a response explicitly declining the selected revision before intervention allows a later submission. The private observer retains that decision for up to thirty minutes under the original service instance, release, policy and offer set. A matching model receipt and fresh eligible offer are required. One exclusive claim consumes the follow-up before sending. A lost reply, an older generic refusal or an incomplete attempt stays held. Check the investigation journal for actual admission.

### Following a case

Open Overlord beside PM queue to see cases across projects. Select a PM or outbox link for the same history. A successful investigation claim starts the notice. Use Pause to stop new actions while preserving the record of actions already in progress. Refresh a stale selection before changing it. The local case view at `/api/overlord/cases` reads the journal and source outcomes. Its controls use the current case revision.

The working session chooses its approach even when the short supervisor has no suggestion. It can edit and test locally, read provider evidence, request a project refresh, check prerequisites, recheck lesson coverage, reconcile a completed stage, correct a reviewed description or develop a source repair. Each tool binds to the original subject. The session checks the result before its next decision. A read does not consume a separate corrective action. A hold, outstanding write, lost claim or changed evidence prevents conflicting work.

When a blocked job has an authorized source repair with unresolved findings and remaining repair budget, Overlord can leave a diff in its isolated checkout. It must keep changes against the checked-out revision and include any new file with `git add -N`. The Office rechecks the original scope and candidate, records a private proposal bound to the source head and repair round, and queues the existing repair. The writer receives untrusted patch text, inspects it, applies only in-scope corrections and runs required checks. Normal review, verification and publication follow. The Office never executes workspace configuration on the host. A submitted proposal alone proves neither adoption nor delivery.

Read the case timeline to distinguish observations, requests, verified operations and known operator help. The original case must still satisfy its own completion checks. Harper receives a recovery observation on supported subjects after verification. A lesson coverage check leaves filing decisions untouched. Operator assistance can only be identified when the source retains evidence.

Where an eligible Office publication has sufficient evidence, the working session can draft a complete replacement body with references to the supplied checks. The Office verifies the original publication, unchanged target and authority. The independent Lead and normal publication checks still apply. A changed human description, stale revision or unconfirmed effect requires further investigation.

Use Office Brain to follow the linked retrospective. During an investigation, Harper can brief Morgan and bring back a reply. After verification, the Office records the recovery against the original subject for Harper to review. Harper checks existing lessons and can record a hypothesis. Active hypotheses remain available for retrospectives. An independently confirmed action can promote a hypothesis to guidance. Assignment selection then checks the project, stage and space available. A dispatch record shows which lesson revision reached a worker. A separate observation shows how the worker used it. Keep the outcome unknown when that evidence is missing.

For a proposed repository instruction, the coverage review must identify a current gap in guidance, tests or existing work. A recheck can update that evidence. It cannot file an issue or reverse a filing decision.
