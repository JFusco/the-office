# GitHub delivery and recovery

The original adoption can hold the next major even after the Office cancelled
its job. [The Outbox explains that wait](../journal/2026-12-29-major-upgrade-reservations.md)
without changing which PR can proceed.

Run the [offline recovery baseline](../guides/recovery-baseline.md) before changing dispatch. It checks ownership, retained work, restart limits, completion proof and external writes. A queued retry starts a new attempt. A blocked run must stay stopped until its cause is resolved.

Before changing worker dispatch, check the [offline model launch inventory](../guides/model-launches.md). Review, QA and project helpers can start separate processes outside the shared worker command. A fixture match grants no permission to run a job. The [GitHub runner check](../journal/2026-12-25-github-runner-inventory.md) compares the full runner source with its reviewed entry, including the runner’s calls to the failure observer.

On an opted-in GitHub publisher, the Office checks the target’s release before merging. A pending release defers the merge through normal observation. See the [publisher wait](../journal/2026-12-14-publisher-merge-wait.md).

A stopped candidate review runs again when a person puts its card back in In review after the stop; one placement answers one stop, and no other stage is rerun this way. [A card return runs a stopped review again](../journal/2026-12-06-card-return-runs-a-stopped-review-again.md)

A technical review the harness declines and leaves blocked records its stop at the decision time, so that card return can rerun it once the cause is fixed. A decision that queues or parks the job records none. [A declined technical review records a stop](../journal/2026-12-11-declined-review-records-a-stop.md)

A candidate review parked for a decision resumes when its card returns to the pickup lane: the resumed start moves the card to In review once, under an Effect keyed to that park return. [A parked review resumes from the pickup lane](../journal/2026-12-07-parked-review-resumes-from-the-pickup-lane.md)

A pull request review parked for a decision resumes the same way; the recorded park return carries its stage, so a return at one review stage grants no move at the other. [A parked pull request review resumes from the pickup lane](../journal/2026-12-07-parked-pr-review-resumes-from-the-pickup-lane.md)

A stopped job whose card a person moved to Backlog is retired in every project mode, for each job the Office may act on; the card then rests in Backlog and the same placement is not promoted again. [Backlog retires a stopped job in every mode](../journal/2026-12-06-backlog-retires-a-stopped-job-in-every-mode.md)

A Jira pilot that produced nothing of its own is released as history once Jira confirms its ticket is resolved or no longer assigned to the Office: it returns to the retired-mailbox state, nothing is written to Jira or Azure, and assigning the ticket back starts a fresh pilot. [A Jira pilot that produced nothing is released when its ticket is taken back](../journal/2026-12-06-jira-pilot-released-when-ticket-taken-back.md)

On the Jira and Azure path, a stage whose read-only worker died, timed out or was refused wrote nothing: the runner keeps the worker layer's typing, a resume runs the stage again, and the Office requests that resume itself at most three stops in a row. [A Jira stage whose read-only worker stopped runs again](../journal/2026-12-06-jira-read-only-stop-runs-again.md)

An issue closed as completed retires its Office job from one provider read, with no closing pull request or ownership proof; a job with its own pull request, an unsettled write, another owner or a Dependabot alert's closeout stays as it is, and the rule also runs for a project in runtime-only triage. [An issue closed as completed retires its job](../journal/2026-12-06-completed-issue-retires-its-job.md)

The shared ownership gate stops recovery only when the session inventory reports `owned`, a live session shown working the exact ticket; incomplete, expired or uncertain coverage is unavailable context, and the inventory reports `owned` ahead of incomplete coverage for every provider. [Ownership stops only on a positively identified owner](../journal/2026-12-05-ownership-stops-only-on-owned.md)

A blocked implement records no approach and skips the approach guard, so the worker's reason is the stop reason; one that names structured prerequisites on a hands-off project still takes the refusal park, and a blocked result at any other stage keeps the guard. [Blocked verdict at implement](../journal/2026-12-05-blocked-verdict-at-implement.md)

Server code may not gain a new literal that names one ticket, job or project, a new `TicketJob` field or a new resume route without a deliberate change to the pinned counts. [Ticket identity ratchet](../journal/2026-12-05-ticket-identity-ratchet.md)

A retired Brain attempt may record later native completion independently of incomplete Office
execution history. Exact native publication, capture dispositions and cleanup are verified;
original uncertainty remains visible. [Later Brain completion](../journal/2026-12-05-later-brain-completion.md)

A Brain nightly run an earlier worker left active is released by the next night's worker with Brain's own `failed` command, only when its author is recorded as ended, it published nothing and it left no work; that night ends skipped and the next claims normally. [A Brain nightly run left active is released](../journal/2026-12-07-brain-nightly-run-left-active-is-released-by-the-next-worker.md)

Jira and Azure delivery now lives under `server/jira-azure/`. Configured projects supply their own ticket keys, workflow and authority. [Jira and Azure delivery naming](../journal/2026-12-05-jira-azure-delivery-naming.md)

The assignment listener runs provider-specific triage before a new automatic handoff. The run of each provider can be exercised with isolated tickets and the production intake code. [Deterministic batch triage](../journal/2026-12-05-deterministic-batch-triage.md)

Refused QA and undispatched conflict assessment recovery share a fresh Effect check by exact delivery work key. A dispatched rejection holds both routes even after a never-landed read-back. [Recovery Effect settlement](../journal/2026-12-03-recovery-effect-settlement.md)

An adopted Dependabot tracker can enter linked delivery from In progress after a verified GitHub Projects automation move. The original tracker write and native PR link bind the one read-only admission. Incomplete evidence holds that tracker for a later poll. [Dependabot tracker pickup](../journal/2026-12-03-dependabot-tracker-progress.md)

A Slack history entry can distinguish the delivered message from its GitHub preview. When detailed output combines the two, the verifier requests concise history for the exact timestamp. [Concise Slack history](../journal/2026-12-04-concise-slack-history.md) The same comparison governs the first verification and recovery. [Slack preview read-back](../journal/2026-12-03-slack-preview-readback.md)

Brain intake checks a stopped nightly’s reservation against the verified producer of a filed lesson or adopted pull request. [Independent Brain issue handoffs](../journal/2026-12-03-independent-brain-issue-handoffs.md)

Accessibility PM source review has a closed native read-boundary route. The selected fixture verifies the original comparison and local work-state inventory before dispatch, with approval escalation disabled. Production qualification and retained fragments are separate decisions. [Accessibility source-review boundary](../journal/2026-12-03-accessibility-source-review-boundary.md)

Accessibility maintenance records a wait for a matching full scan when a verified index comparison otherwise qualifies for baseline review. The next checkpoint reads fresh history, and any actionable disposition still requires fresh ownership and acceptance checks. [Full-observation waits](../journal/2026-12-04-accessibility-full-observation-waits.md)

An open checkpoint follow-up shows its saved stop and current maintenance linkage in the Outbox. Missing linkage leaves work history unverified, including after a Store restore. [Checkpoint work history](../journal/2026-12-03-checkpoint-work-history.md)

The alert poll can prove a fix from an isolated Git repository when its project checkout lacks the current target. Queued owner discovery, landing attribution and retirement recheck the same target. [Covered-alert history](../journal/2026-12-02-covered-alert-history.md)

A refused review downgrade on a blocked implementation keeps the writer’s blocker visible to Morgan. A validated prerequisite can park the issue on its retained candidate and hold pickup until the dependency is satisfied. [Blocked implementation results](../journal/2026-12-02-blocked-implementation-refusal.md)

The first writer for a tracked Dependabot alert needs a current exact open reading. Fixed observations stay on the original job while closeout verifies the covering change. [Alert writer admission](../journal/2026-12-02-dependabot-writer-admission.md) Stopped-writer recovery checks the earlier admission claims before counting actual writer attempts.

A stopped alert job can follow a fixing PR owned by another delivery. Reconciliation assesses
the original native actions, and the alert poll independently verifies the current fix, original
checkout and scoped Effects before issue closure and local retirement. [Covered alert closeout](../journal/2026-12-02-covered-alert-closeout.md)

Weekly CMS maintenance hands evidenced vendor changes to ordinary delivery as verified issues. The delivery job publishes the draft and records the description for its commit. [Weekly CMS handoff](../journal/2026-12-01-cms-weekly-issue-handoff.md) A verified weekly App create distinguishes the original issue POST from recovery by marker. [CMS issue creator](../journal/2026-12-03-weekly-cms-issue-creator.md)

The CMS operator read-back checks the active reader, the returned issue and all-state marker uniqueness. An immediate check can repeat when the exact issue matches and the inventory has yet to show its row. The original Effect retains its POST receipt and first refusal reason. [CMS operator issue verification](../journal/2026-12-03-cms-operator-issue-verification.md)

Weekly CMS vendor reviews can also leave an unverified, unassigned release-index report in the project-level Maintenance drawer. Each contributing run remains visible. A verified handoff needs independently authenticated captures, a pinned offline comparison and separately verified issue ownership. [CMS source coverage reports](../journal/2026-12-02-cms-source-coverage-reports.md)

The disabled-by-default CMS handoff consumes an authenticated sealed comparison, verifies the existing issue assignment separately and groups dated observations locally. The captured evidence and weekly reports retain separate provenance. [Verified CMS source handoff](../journal/2026-12-02-verified-cms-source-handoff.md)

Codex receives each CMS vendor finding's source URL as a required string. Office validates and cleans it before saving the review, then validates saved findings again at issue handoff. [CMS vendor-review output schema](../journal/2026-12-01-cms-vendor-review-output-schema.md)

A qualified adopted bot's current-head Quality failure can carry a verified job link and dependency age evidence. An inconsistent open PR inventory keeps the last verified snapshot and waits for the next normal poll. [GitHub check and inventory diagnostics](../journal/2026-12-03-github-check-diagnostics.md)

The Office gives models implementation and review decisions. The harness owns candidate worktrees, GitHub and board mutations, merge readiness, and closeout. Durable Effects preserve mutation intent and reconcile uncertain outcomes through provider read-back.

An ordinary GitHub technical review binds its input to the accepted implementation, candidate and issuing claim. The saved receipt records the original verdict, the harness decision and the transition it authorized. A superseded verdict stays inspectable without supplying review credit. [Technical review receipt](../journal/2026-12-01-github-technical-review-receipts.md)

A source repair can use private writer evidence from the review's exact issued assignment. The historical review recovery records a separate receipt and leaves card return to the stopped-card scheduler. [Issued review evidence for source repair](../journal/2026-12-04-issued-review-source-repair.md)

The initial hands-off rollout introduced this division for Brain. Later changes extended retry and recovery without giving abandoned model runs authority to publish. The simplification in PR #212 and deterministic intake in PR #335 consolidated work around the ordinary delivery path. Approved prerequisites are evaluated as structured gates. A reviewed PR that starts to conflict after its readiness review stopped is refreshed by the harness on the next observation, under the same eligible-head rule, budget and exclusions as any conflict refresh, with the stopped verdict kept in the job's steps ([journal](../journal/2026-11-26-refresh-stopped-review-conflicts.md)). A stopped job those refresh rules refuse on local state alone costs that sweep no GitHub read ([journal](../journal/2026-11-26-stopped-sweep-local-eligibility.md)). A verified saved writer that declares prerequisites is adopted without a replay when its paid-run count is `0` or not reported (`null`); a reported positive count prevents adoption.

The Office adopts eligible Context Wiki reconciliation PRs on hands-off GitHub projects with a configured board, unless an explicit `autoAdopt` list leaves wiki-sync out. It validates the bot account, commit history, and Markdown and graph-data scope. A standard wiki PR title may carry exactly one trailing ` [skip release]` marker, for repositories whose release policy needs it; no other title variation qualifies ([journal](../journal/2026-11-25-wiki-sync-skip-release-titles.md)). Numbered UI Design Brain PRs use the exact title `docs(wiki): reconcile merged PR #<parent>` and may change `scripts/graph/data/graph.json` ([verified workflow runs](../journal/2026-12-02-ui-design-brain-wiki-adoption.md)). Qualified wiki PRs proceed directly to required current-head GitHub checks and repository merge rules. A conflicted adopted bot PR (wiki-sync, Dependabot or Pin Courier) is redone by its own bot, once per conflicted head and never by an Office commit; its qualified replacement head merges on the ordinary path, and a numbered wiki PR whose regeneration left it unchanged is closed as superseded only on a proof that its target already contains it ([journal](../journal/2026-11-26-bot-pr-conflict-redo.md)). A numbered redo with a stale inventory base waits for new read-only evidence before another containment claim ([journal](../journal/2026-12-02-wiki-inventory-base-wait.md)).

Office writes are moving to the Office's own GitHub App identity one route at a time. Every route stays on the operator's login until a recorded qualification and explicit activation say otherwise, a route that was activated holds rather than silently writing as the operator, and a rollback must name its activation. See [the identity foundation](../journal/2026-11-26-app-identity-foundation.md). An issue-comment trial needs the saved POST ID, an exact actor and body read-back, and one matching marker in the complete issue conversation. A marker-only recovery can settle delivery while leaving the trial unqualified. See [the issue-comment proof](../journal/2026-11-27-app-issue-comment-qualification.md). One approved trial is sent by `pnpm office app-trial` with an exact public packet. A rejected trial is spent and never gets a successor, and the live receipt must be in the durable project store. See [the trial command](../journal/2026-11-28-app-trial-comment-command.md). A pull request conversation comment is proved separately. It uses the real `github-pr-comment` operation and the PR comment adapter it shares with Dependabot redo, with the PR's head and base bound in the approved digest. See [the PR comment trial](../journal/2026-11-28-app-pr-comment-trial.md).

Dependency-bot PRs (Dependabot, pin-courier, wiki-sync) are [adopted automatically by default](../journal/2026-11-26-auto-adopt-defaults.md) on hands-off GitHub projects with a configured board; an explicit `autoAdopt` list narrows or disables it.

A delivery job stopped by a transient GitHub failure is [retried by the harness](../journal/2026-11-27-transient-github-retries.md), including a read-back-first retry of a hands-off draft; an uncertain write is only ever read back, never resent.

An owned, published base update has one counted preflight read retry before writer dispatch. The original claim identifies the failed read and must be free of a worker. A later PR card read can qualify when the preceding issue-card Effect and its Status revision have verified. [Base-update preflight recovery](../journal/2026-12-04-settled-conflict-board-preflight.md)

An uncertain board move in a later conflict update is read back against the original attempt and can continue on the same job and PR. The reentry claim checks its retained field revision, current target and writer ownership. [Later conflict board read-back](../journal/2026-12-01-later-conflict-board-readback.md)

An opted-in project (CMS by default) [refuses to push a `[skip release]` commit that changes the npm package](../journal/2026-11-27-release-marker-check.md). A range proven unmarked locally needs no npm or extra provider reads, undecidable coverage stops for a person, and an ordinary unpublished writer gets at most two messages-only corrections that the harness applies. The CI commit-message repair push remains outside the check.

A workflow recovery audit binds the original stopped job and retained attempt evidence. It records which checkout an attempt inspected and inventories the original log archive when available. A successful rerun can inspect a newer checkout while the original effect stays uncertain. [Stopped workflow audit](../journal/2026-12-02-stopped-workflow-audit.md)

A stopped delivery records the original issue-card lane before moving it to Block. Its recovery restores that lane after checking for human moves. [Stopped delivery cards](../journal/2026-11-29-stopped-delivery-cards.md)

A blocked bot redo keeps one stopped-card episode across repeated observations and temporary PR read failures. A fresh episode uses its own identifier and the actual observed time. [Bot redo stops](../journal/2026-12-03-bot-redo-stop-identity.md)

A completed and verified PR metadata repair can be followed by a new handoff on a later head. The old binding and its Effect stay available, and a repeated stale description whose edit history lacks attribution uses the existing operator decision path. [Repeated PR metadata repairs](../journal/2026-11-29-repeat-pr-metadata-repairs.md)

A PR base can lag behind the live target. Existing-PR publication can reconcile the two when both live tips are already in the candidate. The reconciled refs bind the push through preflight. [PR base snapshots](../journal/2026-11-30-pr-base-snapshot.md)

Draft card and PR reads share the start-of-read claim binding and paired artifact and attempt writes. Each proof keeps its own protocol and retry rules. [Draft publication read receipts](../journal/2026-12-03-publication-read-receipt.md)

An older pre-dispatch marker stop can be resumed with an exact operator packet after the original card and candidate pass their current checks. [Unsent draft recovery](../journal/2026-11-30-unsent-draft-recovery.md)

An interrupted draft recovery can finish using the exact revision in its own verified In review mutation receipt, after a fresh read of the admitted issue card. A later edit or a receipt without that revision holds the original job. [Final issue-card move recovery](../journal/2026-11-30-recover-final-issue-card-move.md)

Verified Pin Courier informational dashboards are excluded from implementation pickup. Morgan can retire a mistaken unpublished pickup under its exact project hold and retain the historical board field and Effects. [Dashboard disposition](../journal/2026-11-30-informational-dashboard-pickups.md)

The retirement commands were removed on 2026-12-07. Intake still excludes those dashboards, and
the two helpers other recovery code shared moved to `harness/` and `board/`. [Dashboard retirement commands removed](../journal/2026-12-07-provider-dashboard-retirement-commands-are-removed.md)


An ordinary Slack read-back recognizes the exact bare hostname label of a literal root URL while retaining the destination and the other message checks. A confirmed original delivery can resolve its outbox item without another send, with earlier failures available in event history. [Slack root URL read-back](../journal/2026-12-01-slack-root-url-readback.md)

## Evidence

- [Office process](../guides/office-process.md)
- [Wiki sync adoption](../guides/wiki-sync-adoption.md)
- [Initial hands-off delivery](https://github.com/JFusco/the-office/pull/1), [Brain hands-off rollout](https://github.com/JFusco/the-office/pull/19), [harness simplification](https://github.com/JFusco/the-office/pull/212), and [harness-owned intake](https://github.com/JFusco/the-office/pull/335)

[Hands-off issue pickup](../journal/2026-11-29-human-assignee-and-pickup.md) retains the verified human assignees on each delivery. New unlinked issues enter from Ready. The harness can [prepare an eligible Backlog card](../journal/2026-12-04-hands-off-backlog-ready.md) by confirming its first placement, verifying the human owner, and moving it to Ready once. Assessment and delivery wait for a later observation of that verified card. Changing the project default applies to new assignments.

After three accepted base updates, a target advance before draft publication may qualify for one separately recorded integration of the retained merge. Morgan establishes the original job and refs. Alex integrates the approved target, and Sam reviews the exact candidate before the existing draft claim can push it. [Stale unpublished conflict repair](../journal/2026-11-30-stale-unpublished-conflict-repair.md)

After a verified recovery push, GitHub can refresh the PR base to the authorized target. Office checks both live refs before completing the final issue-card move. A historical job can continue on the corrective release with its original receipt and review evidence. [Published draft base refresh](../journal/2026-11-30-published-draft-base-refresh.md)

Morgan can integrate a new target after a recovered draft has already published its candidate. Each target has an explicit disposition bound to the original job, published push and returned issue revision. A further advance preserves the worker's attributable local merge or verified publication for a new disposition. See [the published target integration record](../journal/2026-11-30-integrate-published-target.md).

A hands-off repair diagnosis preserves advisories alongside Sam’s selected fixes.
Older unpublished refusals can receive one independent read-back against current
human inputs before Alex continues the original bounded repair.
[Repair diagnosis read-back](../journal/2026-11-30-revalidate-repair-diagnosis.md)

A saved QA report can retain a direct-parent negative control alongside two independently sufficient candidate checks. Morgan requests one read-only Riley attestation on the original job. [QA case comparison](../journal/2026-11-30-qa-case-comparison.md)

Four original Alex assignments may use a project-, job- and stage-bound Codex writer after operator configuration. The original scheduler and verified-fix release own restart eligibility. See [the scoped routing decision](../journal/2026-11-30-bound-original-writers.md).

The PM queue and outbox show a queued writer route check separately from a stopped writer’s ordinary restart deadline. The stopped delivery retains its original refusal, and an exact-run repair grant is shown with its admission receipt and any remaining read-back. [Writer restart and account wait](../journal/2026-12-02-writer-restart-disposition.md)

The bound Codex child suppresses its CLI startup notice so the existing native turn check can validate its response. [Startup notice and recovery evidence](../journal/2026-11-30-bound-codex-startup-notice.md)

The original Accessibility GH-23 update can be adopted after verification of the completed writer, its direct approval guardian and the original provider receipts. Sam retains the focused review on the adopted head. [Original writer read-back](../journal/2026-11-30-attributed-codex-writer.md)

That adoption and its route were removed on 2026-12-07. No job carried its record, and the
superseded-base report now always reads its adoption as absent. [Attributed-writer route removed](../journal/2026-12-07-one-ticket-attributed-writer-recovery-route-is-removed.md)

A stopped QA read can resume on the original request after Office matches the unique blocking Status option to its saved move receipt. [Blocked QA card read-back](../journal/2026-11-30-qa-blocked-lane.md)

A confirmed Claude subscription refusal can route an ordinary hands-off developer stage to its
configured Codex writer. The original claim, candidate, independent reviews, restart allowance
and publication evidence belong to the job throughout the switch. A stopped writer with a
verified linked PR continues through the existing-PR path on that job.

A typed nonblocking review note can accompany the reserved metadata finding after a head change.
On that path a repository body or title lint rejection admits the repair. The stale-description
decision still requires the Office's saved history. [Advisory metadata findings](../journal/2026-12-01-advisory-metadata-findings.md)

An accepted conflict integration can carry an explicit advisory from the original technical review to the metadata gate. A published park can be rechecked by an operator on the exact head. Original review, comment and board evidence govern which cards the Office returns before it queues the ordinary metadata assessment. [Conflict metadata recovery](../journal/2026-12-04-conflict-metadata-recovery.md)

A later checked and published conflict head can supersede a verified description while its previous readiness review is pending. An exact operator attestation binds one new review, the original stopped-card settlement and the body revision. Fresh review and provider checks govern merge. [Attested metadata recheck](../journal/2026-12-04-attested-metadata-recheck.md)

The three-refresh limit for a reviewed PR charges every base update except a proven unpublished source repair on that candidate. The original job supplies the named request, writer dispositions, next review and first publication receipt. [Counting conflict refreshes after source repair](../journal/2026-12-01-published-conflict-refresh-budget.md)

A stopped original implementation can retire after native proof of owner delivery and individual proof that every writer refused before tools. The checkout, original stop and worker history are retained. See [the owner completion change](../journal/2026-12-01-owner-completion.md). Older assignments can establish the original candidate from the worker’s native prompt and the refusal from its terminal receipt and transcript. [Historical writer refusals](../journal/2026-12-02-historical-owner-refusals.md)

Morgan can inspect an interrupted integration's verified push, retained local merge and original worker separately. A failed writer owes native evidence, and a sealed writer result still requires Sam's exact-head review. [Retained candidate assessment](../journal/2026-12-01-retained-candidate-assessment.md)

Morgan can record a target advance observed after the integration writer failed. The observation preserves the original failed claim, and the separate work assessment shows the missing authority and remaining allowance. [Later target advances](../journal/2026-12-02-later-target-advance.md)

Accessibility Standards maintenance requires the scanner attempt and the exact bound source passages before routing a contract or baseline change. The Office records missing evidence against each original run and retains the original Effect readback rules. [Accessibility source comparison](../journal/2026-12-01-accessibility-source-comparison.md) Exact passage checks use streaming UTF-8 stdout decoding across subprocess chunks. [Observed passage decoding](../journal/2026-12-02-observed-source-utf8.md)

Morgan can inspect a stopped completed base update against the exact current
target. The report binds the original merge and its check evidence, preserves
the saved stop and allowances, and distinguishes local object availability from
provider ancestry. Running the assessment leaves the original delivery and
provider state intact. [Superseded base assessment](../journal/2026-12-02-superseded-base-assessment.md)

A fresh integration on the original stopped base update requires an explicit
operator grant for the exact target. Admission spends one ordinary conflict
refresh. Its writer, review and publication stay tied to the original PR, and
the card return requires the Office’s own mutation receipt. [Fresh-target grant](../journal/2026-12-02-original-stopped-base-grant.md)

That grant and its route were removed on 2026-12-07. An unfinished job still carrying its
episode is cancelled at start-up, and the Effects store still refuses to verify a board move the
route marked as conflicting. [Fresh-target route removed](../journal/2026-12-07-one-ticket-fresh-target-recovery-route-is-removed.md)

The saved-candidate adoption written for two tickets was removed as well, with its start-up
admission and its operator command. The candidate record that generic implementation recovery
writes stays. [Saved-candidate adoption removed](../journal/2026-12-07-one-ticket-saved-candidate-adoption-is-removed.md)

The scheduler's unrefreshed ownership reader those routes used went on 2026-12-08, once it had no
caller left. The refreshed read the saved-prerequisite handoff uses stays. [Unused ownership reader removed](../journal/2026-12-08-unused-delivery-ownership-reader-is-removed.md)

The one-time requeue for jobs that had stopped on the harness's own parked pull request card was
removed on 2026-12-08, its backlog long gone. The move of that card stays. [Parked-card refusal requeue removed](../journal/2026-12-08-finished-parked-card-refusal-requeue-is-removed.md)

The stopped-base recovery, an audit and continuation for one kind of dead base-update writer in
one project, was removed on 2026-12-08 with no replacement. That project now gets writer restart
and, past it, a job stopped for a person, as every other project does. The two request actions it
shared stay. [Stopped-base route removed](../journal/2026-12-08-one-project-stopped-base-recovery-route-is-removed.md)

The helpers that live code imported from the five publication recovery folders moved out on
2026-12-08, ahead of those folders' removal: a retired stage claim to `harness/`, a stopped card's
lane receipt to `stopped-card/`, and bounded command output and read-only Git inspection to
`closeout/covered-alert/`. No behaviour changed. [Shared helpers moved](../journal/2026-12-08-shared-helpers-leave-the-recovery-folders-step-9c-removes.md)

The five publication recovery folders and their seven operator commands were then removed on
2026-12-08 (`refresh-stale-draft`, `resume-unsent-draft`, `continue-published-draft`,
`integrate-published-target`, `record-published-target-advance`, `inspect-superseded-base`,
`inspect-retained-candidate`). A draft that stops on a stale target after three base updates is
finished by hand; an unfinished job still carrying one of their records is retired at start-up.
[Publication recovery removed](../journal/2026-12-08-publication-recovery-routes-and-their-seven-commands-are-removed.md)

A completed board preflight can encounter a later ownership stop before its
writer starts. Morgan binds that stop to its own retired claim, verified Block
Effect and separately verified PR-card move. One admitted continuation can
return the issue and reach the original writer on the pinned target. A refusal
before writer admission restores the same ticket-job decision. The implementation
and its historical fixture are recorded in [Office #1062](https://github.com/JFusco/the-office/issues/1062).

Bound implementation workers retain an existing PR read as `pr-read` at the local candidate commit. A blocked result can cite that evidence. The harness reads a publication proposal from the owned `pr.json` cited as `pr`. [Existing PR read evidence](../journal/2026-12-02-existing-pr-read-evidence.md)

## Accessibility workflow cache disposition

Avery owns the local application of Joe’s December 2 decision for GH-39. The accepted
audit covers attempt 1 of run `46347775605`. The original reader also fetched logs for
run `46347855032`, whose cache evidence awaits Avery’s validation. This wider
uncertainty keeps the original PM and outbox items active. [Decision and verification](../journal/2026-12-02-workflow-cache-disposition.md).

The route that applied this decision was removed on 2026-12-07 with its command, state field
and outbox callback; its suppression could no longer be reached, so those items follow the
ordinary rules. [Cache disposition route removed](../journal/2026-12-07-one-ticket-workflow-cache-disposition-route-is-removed.md)

Prospective App metadata PATCHes have a supplemental observation on the original delivery or CI Effect.
It records the winning baseline and the first post-write read, including a PR response followed by a failed
link lookup. An identical edit by another holder of the App credential can produce the same evidence,
so the existing creation proof and human-edit fallback still govern refresh admission.

## Daily checkpoint eligibility

Daily work requires a handler for the project. Azure mailbox intake, Brain maintenance, CMS follow-up
and the registered Accessibility source scan each use the configured Eastern calendar. Delivery-only
GitHub projects keep assignment polling and their existing checkpoint history. [Admission and ownership](../journal/2026-12-02-daily-checkpoint-admission.md)

## Post-merge workflow log evidence

For a supported future diagnosis, GitHub CLI reads a specific failed run and attempt,
and the Office writes the archive consumed by the PM. The receipt identifies the
bytes the Office observed itself writing. Other shell-cache activity remains unknown.
The delivery owner rechecks the saved evidence and current claim before first PM
dispatch. [Diagnostic receipt and ownership](../journal/2026-12-02-post-merge-workflow-log-receipts.md)

A verified executable refusal can establish that the Office capture stopped before
launch. The original worker's own tool effects and workflow failure cause remain
separate questions. [Prelaunch refusal read-back](../journal/2026-12-05-workflow-log-prelaunch-refusal.md)

Keep stopped work in the PM queue and retain its original outbox item when follow-up is needed. Verify the outcome against the original ticket or maintenance run. A successful IT check, an accepted command or the disappearance of a blocked row alone cannot establish completion.

## Slack merge recipient identity

The Office resolves the recipient from current directory reads before the sender checks the destination independently. A saved mapping or previous message alone never proves identity. Without a workspace ID on the current profile, require a matching organization, exact provider email and confirmed workspace for that same Slack user. Keep the lookup record distinct from the delivery attempt so recovery can repeat a read without repeating a send.

## Shared promotion and optional evidence

A staging promotion can cover several tickets. Recover an uncertain creation against the same repository and branches before allowing another create. Joining a PR cannot establish which request opened it. A separate, optional comparison observation can reuse a passing result for the same verified inputs. It has no role in accepting a change or authorizing a write. [Evidence and ownership](../journal/2026-12-15-evidence-ownership.md)

[Project recovery and learning](../journal/2026-12-18-project-recovery-ownership.md) keeps delivery decisions with the owning project and verified lessons with Harper.

A stopped card request and a failed writer can both hold the same job. The local report separates automatic and explicit checks and names evidence still needed before retirement. [Explain closed delivery holds](../journal/2026-12-25-retirement-reasons.md)

A delivery stop can identify a failed GitHub CLI invocation by error identity and candidate. The process and first response header are observations only. They cannot establish dispatch or settle a write. Historical stops remain unchanged. [Identify failed GitHub invocations at delivery stops](../journal/2026-12-25-delivery-stop-evidence.md)

Alert scan health separates a complete empty scan from a limited poll or a failed read. It preserves the previous completed counts, counts repeated failures and never consumes the interval clock. The deployment health check stays lightweight. [Report Dependabot alert scan health](../journal/2026-12-25-alert-scan-health.md)

Historical validation requires the original refusal, evidence of independent verification and a matching closing merge. Both reads require clear ownership. The confirmation retains the checkout and records the prior job without restarting work. [Retain historical validation repairs on closure](../journal/2026-12-25-historical-validation.md)

The explicit superseded-writer decision preserves the failed worker, retained result and checkout. It withdraws the exact unsent card request only inside the cancellation transaction after a distinct closing merge. [Retain superseded writers on explicit closure](../journal/2026-12-25-superseded-writer.md)

A separate closing merge can precede the source-closed stop. The operator must confirm a closed, unmerged Office PR and its exact publication alongside the PR that closed the issue. Cancellation keeps both histories and never schedules cleanup. [Account for a closed draft after alternate delivery](../journal/2026-12-25-alternate-publication.md)

### Accessibility comparison decisions

A document-wide source still has a registered scope. The reviewer lists the
empty fragment with its contract IDs. A changed passage blocks a baseline update
even when the reviewer judges the meaning unchanged. The [handoff rules](../guides/office-process.md)
describe the distinction. A rejected comparison retains identifiers and a
fingerprint so operators can distinguish scope errors from unreadable evidence
without exposing the private text.

## Retired subscription studies

[The retirement change](https://github.com/JFusco/the-office/commit/88f0ad688f691f5a2183e891b1fb14b104daa06c) removed these studies. The following links describe their last revision.

The [manual subscription pilot](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/manual-subscription.md) has one reservation for both clients. Each reply must carry the current exercise code. Addition requires the correct sum. A [fixed code review](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/subscription-review.md) requires [one plain line from Claude or one JSON answer from Codex](../journal/2026-12-25-claude-review-line.md), with accuracy graded separately. A confirmed limit ends the attempt. A lost result holds the reservation until the operator reconciles it. The terminal distinguishes [review format, request code and choice failures](../journal/2026-12-25-fixed-review-failures.md) without printing the rejected reply. A [local Claude rejection record](../journal/2026-12-25-local-claude-rejection.md) can accompany the hold. A Codex catalog or a Claude screen refresh alone does not establish tool use. Ordinary worker recovery is unchanged.

The [subscription report](https://github.com/JFusco/the-office/blob/75e1e100e5200fdbad5e7190bd3338aa1f4d33c7/docs/subscription-report.md) separates adapter samples from verified provider observations. Its synthetic results cannot authorize a launch, prove a charge or replace a receipt.

## Separate Brain dependency delivery from nightly observations

The [Brain maintenance assignment](../../server/maintenance/brain/brain-dependency-merges.ts) supersedes older automerge wording. Office delivery owns both Pin Courier and retained Dependabot PRs. Nightly maintenance records observations without treating bot identity as proof of who merged. Unattributed observations stay distinct from the run's own uncertain writes. See the [delivery process](../guides/office-process.md). The revised prompt takes effect when this change is deployed.

[Decision and evidence](../journal/2027-01-01-brain-dependency-ownership.md)

## Dependency review instructions

The [major review assignment](../../server/delivery/readiness/major-upgrades/assignment.ts) uses the accepted target guide while keeping the worker in its evidence directory. The [instruction reader](../../server/delivery/pipeline/fresh-instructions.ts) verifies the full Git blob before supplying a root guide. A partial read cannot establish absence.

[Decision and evidence](../journal/2027-01-01-dependency-project-instructions.md)
