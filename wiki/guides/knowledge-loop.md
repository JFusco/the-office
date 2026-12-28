# The knowledge loop

Harper (the `knowledge` role) owns what the Office has learned. She reflects on finished and blocked work, curates the set of lessons, and puts the right ones in front of a teammate when they save time. Models decide what a lesson says; the deterministic harness in `server/knowledge/` stores, selects, supplies and retires it. Only checks tied to retained evidence can confirm a specific action. Usage counts never grade a lesson.

For the original design and the parts later retired, see [Harper’s implementation plan](../plans/2026-11-09-harper-continuous-learning-3de619a9eb.md).

## Flow

```text
WORK   accepted stage results (delivery, CEC, maintenance, feature readers and plan reviews,
       IT investigations and resolutions, admission), completed, cancelled and parked work,
       exhausted repair budgets, blocked or completed maintenance runs, material changes in a blocker
       follow-up (IT recovery records are excluded)
  v
HARPER REFLECTS   events for one subject collect in an open batch; once a retrospective
                  starts, later events form the next batch
  her packet also lists what the harness supplied to that work, what accepted results cited
  and what teammates looked up (history, never a score)
  proposes lessons (when / do / check / why) and, for blocked work, may propose an unblock brief
  v
HARPER CURATES    per proposal: add | update | supersede | share
  the harness applies the decision (curate-lesson.ts)
  v
LESSONS           project lessons in each project store; office lessons in the control store,
                  mirrored read-only into every project
  v
EXITS             superseded | graduated | expired | retired by Joe   (project lessons reversible)
  v
HARPER TEACHES    at dispatch, at a block, and on lookup
```

## Private Brain suggestions

The pilot is off by default. With the Office server flag `OFFICE_HARPER_PREVIEW=1`, open **Knowledge → Lessons → Brain suggestions** and select a project. Each project starts off. Turning it off again stops new suggestions and keeps earlier feedback. Removing the server flag hides the panel and closes both APIs.

Only a single completed engineering delivery can qualify. Harper checks accepted validation and closeout evidence against the locally available merge and its candidate parent. Missing history, mixed changes and private or curation evidence stop the suggestion. Eligible reviews omit other projects’ guidance and use the ordinary retrospective call. A validation check supports a **Proposed practice** only. Possible overlap or incomplete Brain coverage holds the wording back.

**Useful** and **Skip** are reversible feedback in the project’s private database. The list keeps up to 100 outcomes per project. Rating or opening a preview sends nothing to Brain. The preview reads no Project Memory records and supplies no suggestions to agents.

### Harper authorization directory

Use a private authorization directory outside Git when Office stores its project databases under a checkout. This setting affects only Harper authorization. The databases, feedback and request queue stay in place.

1. Choose a canonical absolute directory outside every checkout. Set `OFFICE_HARPER_AUTHORITY_ROOT` in the Office service environment to its exact path, without a trailing slash. The service user must own it with mode 0700. Use no symlink components.
2. Create a 0700 subdirectory there for each authorized project, named by its exact supported project ID. The same user must own it. Project metadata cannot choose the root. Install `harper-inbox.json` there for staging. For automatic submission add `harper-sender.json` and `harper-sender.pk8` in that same subdirectory. Each file must be regular, singly linked, owned by the service user and mode 0600.
3. Set only the service switches needed for the intended operation. Apply environment changes through the normal guarded service restart. Enable Harper lessons and Brain suggestions for each selected project. A directory alone enables nothing. The worker launcher removes the root setting and the preview, inbox and sender switches from child environments.

When the setting is present, even an empty value, an unsafe path or a missing project grant leaves the corresponding operation disabled. Harper never searches the project store as a fallback. When the setting is absent, existing installations keep using the project’s private Office data directory. Automatic submission still requires that directory to be outside Git.

For a migration, disable sending, reconcile outstanding receipts, revoke old grants and remove obsolete authorizations before switching locations. Provision fresh grants and keys for the new location. Existing requests do not transfer. To roll back, disable sending and revoke the new grants first. Only unset the root after checking for older authorizations in the project data directories. Keep credential files out of every checkout.

### Private proposal staging

Staging is off by default. It creates a local reference for a potential Brain submission. This step has no sender, credentials or permission to publish. No feedback click is needed. Enabling the preview alone leaves staging off.

The service switch `OFFICE_HARPER_INBOX=1` and a separate grant are both required in addition to the existing preview controls. The operator keeps `harper-inbox.json` in the project’s [authorization directory](#harper-authorization-directory). The directory and file must belong to the service user with no group or other access. The file must be regular and singly linked. Keep keys and source material out of this file.

Use compact UTF-8 JSON with these fields in order and at most one final newline. The limit is 4,096 bytes.

| Field | Required value |
| --- | --- |
| `version`, `producer` | Number `1` and string `harper` |
| `project`, `repository`, `checkout` | The configured project ID, GitHub repository and checkout directory, matched exactly |
| `destination`, `destinationSha256` | `brain-private-inbox` and the lowercase SHA-256 hex digest of the canonical Brain checkout path |
| `mode`, `grantId` | `shadow` or `live`, and a distinct lowercase version 4 UUID issued for this grant |

Neither mode transfers data during staging. The digest binds the destination for the separate sender. Staging alone cannot establish that a receiver is available or trusted. Remove the grant or switch off the feature to stop new staging. Replacing the file invalidates a pending review’s binding.

For a single supported condition in accepted delivery evidence, Harper may choose a matching practice and reason from a short list. The current choices cover filtered tests, pagination, uncertain writes and dialog focus. Only a newly inserted **Proposed practice** with matching phrases and context can stage a request. The closed vocabulary limits what can be expressed. A match cannot prove relevance or success. Other suggestions retain their ordinary private behavior.

Each queue row holds the project ID, a preview reference, a random request ID, grant and proposal digests, and creation time. The source wording remains in the private preview. A failed review transaction leaves no request. Staging retains up to 12 requests per project, drops duplicate proposals within a grant and removes references older than 72 hours or missing their preview on the next staging attempt. A full queue or unavailable staging table skips the new request. Ratings and historical previews never generate requests.

### Automatic private submission

Submission is independently off by default. The operator authorizes a project once. A newly staged, eligible practice then needs no save, rating or approval. A staging-only request stays local even if the operator enables submission later. Such references share the 12-slot limit and can temporarily block a new proposal or the same practice under the same grant. They retain their ordinary lifetime until expiry or removal of the source preview. Shadow creates only a receipt in Brain. Live offers the proposal to the private inbox for normal nightly curation. Neither can publish a note.

Provision the dedicated Brain receiver outside any checkout and record the SHA-256 digest of its approved `manifest.json` during installation. Keep the release and its parent owner-only (0700), files owner-only (0600) and the release immutable while authorized. The trusted Office installation must use native Node 24.15 or later in the Node 24 series. Use a fresh grant UUID and Ed25519 key pair for each project and mode. Register only its public key, grant, producer and mode with Brain. Never reuse a revoked grant. The project’s authorization directory must also be outside Git.

In addition to the preview and staging controls, set `OFFICE_HARPER_SEND=1` and supply two private files in that project’s authorization directory. Use owner-only permissions and regular, singly linked files. Never paste private material into a prompt, issue, command argument or review.

- `harper-sender.json` uses the same compact encoding and size limit as the staging grant. Supply these fields in order.
  - `version` is `1`. Copy `grantId`, `mode` and `destinationSha256` from the staging grant.
  - `release` is the canonical absolute directory of the approved receiver. `releaseSha256` is the lowercase hex digest of the exact manifest bytes.
  - `publicKey` is the unpadded base64url encoding of the Ed25519 SPKI DER public key.
- `harper-sender.pk8` holds the matching private key in PKCS#8 DER. Office uses it only for local signatures.

Each existing Office tick may start one background request. The service checks the source, validation digest, project, settings, holds, age, grant generation and receiver pin again. A project hold at review time keeps the proposal local even after the hold lifts. A later hold pauses an already authorized request. **Skip** suppresses unsent work. It cannot recall a submission. Office runs its own Node executable against the dedicated release only. Signed requests go through standard input. The receipt must match the request ID, mode and exact lesson digest.

Before admitting a new reference, Office frees slots held by malformed, stale, skipped and terminal requests. Holds preserve otherwise valid work. A positive receipt at preflight leaves a grant-scoped practice digest and its queue status. Subsequent reads cannot authorize a submission even if Brain reports the receipt absent. The digest survives queue cleanup until the next grant replaces it. An unavailable preflight waits at least 30 minutes before another read. Only a recorded preflight hold or an explicit local refusal before the receiver launched permits a fresh intent. An unknown process failure gives no such permission. After a submit attempt, only a matching status read can settle uncertainty. No response, an absent receipt and a malformed result grant no retry. The private queue tracks pending curation by status while the source and authorization remain current, for up to 72 hours. Expiry stops polling. Effects retain the original dispatch outcome, including unresolved uncertainty. Expired or invalid sources cannot be used for recovery. A later review of the same practice under the same grant cannot reopen an expired request, trigger another submission or settle the old outcome. A confirmed receipt describes intake only. Brain owns the final disposition.

Disable the sender switch to pause transfers or remove its authorization file to invalidate queued work. Revoke the corresponding Brain grant to refuse further receipts. These controls cannot undo an already accepted write. Receiver upgrades and mode changes require fresh authorization.

## When Harper runs

Each accepted observation keeps its source reference. A new event ID, a later read time or reworded diagnostic alone cannot spend another review. The decision uses the project, typed subject, run, progress since a stop, stage, result and structured facts that affect the next decision. A maintenance readback shares the stopped run's `maintenanceStopKey`. Work that advances and hits a fresh stop can be reviewed again.

| Producer | Evidence and end condition |
| --- | --- |
| GitHub delivery and accepted QA recovery | Stage results accumulate until completion or cancellation. A published park, exhausted repair window, changed finding or reroute can run sooner. |
| Jira and Azure | Stage results accumulate through verified staging completion. Confirmed pilot take-back retires the original run. A published park or changed decision can run sooner. |
| Project and Brain maintenance | Each run owns its evidence. A stop gets one unblock review. A verified completion closes the run. |
| Feature discovery, plan and review | Each accepted discovery or plan decision closes that unit of work. |
| IT investigation | An accepted diagnosis or verified resolution closes the decision. Existing exclusions for failed follow-ups and provider refusals remain in force. |
| Admission, conversation and blocker follow-ups | An accepted disposition or verified owner change ends the observation. Repeated IT recovery records remain excluded. |

The scheduler checks the same material identities before claiming a review and again before charging an attempt. The prior daily budget, blocker priority and busy-work checks apply. A claimed or frozen packet remains fixed while later observations collect separately. Acceptance saves covered identities, references, lessons and the report together. Terminal reports can include earlier conclusions as context only. A retired job never establishes Office delivery.

Harper can review two ready routine completions together in one project. Both must have only a completion to review and match on subject kind and final stage. Maintenance also matches on weekly cadence. The scheduler never delays work to fill a pair. Urgent work, conflicts, blockers, earlier failures, uncertain receipts, retries and historical records without material identities stay separate.

One paired call spends one daily attempt. Each subject keeps its own trigger, proof digest, citations, report, improvements and proposals to share. A report may be useful even when it adds no lesson. If the combined evidence exceeds the existing limit, the second packet waits for its own turn without spending an attempt. A missing or duplicated result, a citation outside its own catalog or conflicting edits to a lesson leave both subjects for separate retries. Both evidence packets are checked before any proposal is filed. Each report then uses the ordinary single-subject transaction. If the second filing fails, the first report and proposal stand and only the failed subject retries. New blockers retain their priority and bypass the daily limit.

For isolated backlog inspection, `previewReviews(store)` in `server/knowledge/review-eligibility.ts` lists pending subjects, reference counts, due times and waits. It reads retained owner evidence and claims without running workers or changing records. The older `previewReviews(knowledge)` form can show only what the knowledge record itself establishes.

An older batch with one complete recovery can duplicate a later direct report. A cancelled job needs a verified retirement receipt. A blocked maintenance run needs the same stop, error and readback with no intervening progress or replacement. The latest follow-up fingerprint and the full observed result must match. The direct report must have the same typed subject and trigger, an unchanged owner snapshot in the facts packet and a completed worker on the same claim that started after the observation. A consumed ID alone can be a baseline. Without proof the historical input keeps its original deadline and evidence. With proof, maintenance records the input and links it to the accepted report without changing any budget counter, lesson, brief or report.

For a producer rollback, set `OFFICE_LEGACY_REVIEWS` to a comma-separated list of subject kinds before startup, for example `job,ticket`. Existing material batches drain on their recorded rules. New batches for those producers use the earlier quiet window and phase boundaries. Preserve consumed IDs and pending records across the rollback.

## A lesson

| Field | Meaning |
| --- | --- |
| `when` | The situation, named by stage and what the worker is about to do |
| `statement` | The one action to take |
| `check` | How to tell it worked |
| `detail` | Why, in a sentence |
| `stages`, `paths` | Where it applies; stages filter, paths only rank; never wording |
| `validUntil` | Only for a lesson tied to a ticket, version or temporary condition |
| `tier`, `revision` | Curation, tier and status changes raise the revision. A hypothesis stays out of assignments. An independent check can establish project guidance. Procedures and rules require reviewed code. |

A lesson states a rule and a check. It does not narrate an incident, name a teammate or cite a run-specific path.

## Curation

Harper's retrospective result names one action per proposed lesson (`server/knowledge/retrospective-result.ts`). The harness applies it (`accept-retrospective.ts`):

- **Add** a project hypothesis.
- **Update** an active hypothesis in place, retaining the previous revision and its evidence.
- **Supersede** a hypothesis by retiring it and recording its replacement together.
- **Share** by filing an Office proposal for Joe.

If Harper proposes replacing approved guidance, preserve it and record the new wording as a separate hypothesis. A proposed tier, citation, approval of a pull request or merge cannot verify a method.

## Checking a local method

The local store keeps `observedActions` and `lessonHistory` private. Each observation names the canonical repository, subject, assignment, accepted input, source, exact method revision, conditions, check and independent result. Offered and cited are separate facts. Reopening an accepted assignment with the same inputs contributes one observation. Only the bounded action and check verified by the harness may become guidance for that stage. Unverified wording stays with Harper.

- Implementation handoff compares each declared file digest with the owned, retained bytes. For a declared GitHub comparison URL with both full commit IDs, the harness also checks the complete linear history from merge base through head. This tests the submitted comparison's internal consistency. Publisher identity requires separate proof.
- A source reviewer proposing no impact must match the original scan, both reproduced source digests and the complete mapped record set. The harness rehashes each passage in its private comparison packet. Source review keeps its existing read-only access and receives only guidance checked specifically for that stage.
- Missing or unrelated evidence leaves the method unchanged. A contradictory check suspends the affected guidance for that repository and stage and keeps its prior version for investigation. A corrected method or a suspended checked lesson Joe retires and reactivates needs fresh confirmation.

The briefing gives the owner the situation, action, check and next authorized step. Existing holds and effect verification remain with the delivery harness.

Joe accepts or declines Harper's Office proposals in the Lessons panel, and can promote a reviewed note (`promote-note-lesson.ts`). The harness also adds hand-written project and Office seed lessons, approved by Joe, once by ID (`seeded-lessons.ts`, `seeded-office-lessons.ts`). These approvals keep their own wording, source references and decision history.

## Sharing a verified method

The harness can share reviewed advice from `server/knowledge/sharing/methods.ts` when two independent repositories prove the same version of a method. Each must have active local guidance and a matching committed result from the registered check. A citation is optional. Repository aliases, repeated attempts, copied inputs, model votes and proposals cannot establish independent support. Local release markers and other unregistered methods stay local.

A confirmed upstream range can recur in the same accepted writer handoff. The Office
can reuse the optional continuity check within the process when the repository,
candidate revision, base, comparison inputs, evaluator, runtime, acceptance criteria
and verified output match. It rechecks the writer and retained bytes first. Missing
bindings, changed inputs and unsuccessful comparisons require fresh evaluation.
This saves only the repeated comparison. Technical review, independent validation,
QA and hosted CI retain their own checks.

Four delivery checks can qualify alongside the original wiki check. The Office tests each action against accepted project work.

| Method | What confirms it | What prevents confirmation |
| --- | --- | --- |
| Implementation handoff | Each declared comparison has its original producer, an owned file and the declared digest | A missing file leaves the check inconclusive. Altered bytes contradict the handoff. |
| Comparison evidence | The retained provider comparison matches the full revision endpoints and every parent in the claimed linear range | Incomplete history gives no credit. An inconsistent starting revision contradicts the range. This check cannot establish publisher identity. |
| Validation | The harness runs the configured commands on the unchanged candidate, records successful exits and rechecks its manifest and output | Missing logs give no credit. Changed retained bytes contradict the check. |
| Validation recovery | The existing recovery process accepts a separate reader's verification of the failed session, checkpoint, candidate and retained check outputs | The same session cannot confirm recovery. Altered evidence contradicts it. |

For these methods, the existing poll must also observe a successful pull request Quality run for the same repository, branch, pull request and candidate. The workflow definition must match a reviewed Git blob at both revisions. Unknown definitions stay local. Missing proof, a repeated provider run or identical inputs cannot supply a second independent repository. A superseded run or contradiction that removes the last independent pair withdraws that shared method. New independent support can restore it. Human retirements and invalidated versions remain in force.

The original wiki check covers a base update that preserves disjoint authored Markdown changes while regenerating the wiki graph and connections. A successful GitHub pull-request run must identify the same repository, branch, pull request, base, head and reviewed workflow. The worker's saved assignment and sealed result must match the accepted update. The harness reads Git object metadata to compare both parents and the result. It never runs candidate scripts. Unsupported checker revisions, absent bindings, incomplete results and failed builds provide no positive evidence.

Only a new accepted base update on an enabled GitHub project records the private marker for this check. There is no historical backfill. The normal observation must see the matching success within the latest 100 workflow runs. If those receipts have aged out or the Git objects are unavailable, the result remains unknown.

The Office checks local decisions at startup, after a new project proof commits and after polling. A deployment fence defers startup reconciliation and mirror updates until the first unfenced opportunity before dispatch. Under the control-store lock the Office rechecks the evidence and saves approved text with two opaque proof references. Mirrors refresh after the control commit. A restart can repeat reconciliation without rerunning the worker or publishing a second lesson. Raw evidence and private assignment data stay in the local store. The original approvals keep their citations.

Losing an authored edit invalidates the method for that project under the checked conditions. A green result on a matching tree missing a mandatory output contradicts the shared check itself. The Office withdraws that version everywhere. Equivalent ordinary advice stays on file but cannot reach the affected stage. Joe's retirement applies to the method family. A corrected version needs two fresh independent successes before automatic sharing resumes.

To extend the registry, review the fixed wording, stage, prerequisites, independently verifiable inputs, failure scope and success check together. Add the checker at its existing observation boundary, bind the exact worker and provider receipts, and test missing, contradictory and replayed evidence. Add the method to the registry only with these checks. Change the version for any revision of the method or trust boundary. Never use this path to install code, alter delivery permissions or generalize project policy.

## Exits

| Exit | Trigger | Code |
| --- | --- | --- |
| Superseded | Harper replaces it | `curate-lesson.ts` |
| Graduated | Its repository issue closed as completed, so the rule now lives in the repository (AGENTS.md, a test or a harness check). Read back once a day | `lesson-exits.ts` |
| Expired | The day after `validUntil` | `lesson-exits.ts` |
| Retired | Joe retires it | `lesson-commands.ts`, `office-lessons.ts` |

The Lessons view is the first view of the Knowledge workspace. A retired project lesson shows a Reactivate button unless it was superseded: its replacement is the current version, and the harness refuses to reactivate it (`lesson-commands.ts`).

There is no age-based retirement and no recurrence review. Joe can reactivate any retired project lesson that was not superseded; a retired office lesson stays retired.

## Teaching

**At dispatch** (`lesson-selection.ts`, `task-briefing.ts`, `workers/worker-runtime.ts`)

- `PROJECT LESSONS`: at most 10 active, non-hypothesis lessons for this stage (stage-specific first, then those matching these paths), within 4,000 characters. Guidance renders `When: … Do: … Check: …` where those fields are present; an installed rule appears only as a reference to its implementation. Precedence is stated in the heading: current source beats a lesson, and a lesson beats a general Brain note.
- `SOURCE EVIDENCE`: bounded excerpts from Brain notes. A note contributes its "What to do" section when it has one.
- The lookup instruction and one `ALSO AVAILABLE BY LOOKUP` line naming what was not supplied.

**Selecting guidance**

For planning and implementation, the Office uses approved feature scope when available. For review, validation and repair, the Office can compare the saved base and head using local Git objects before issuing the assignment. It discards stale comparisons. These paths only rank existing eligible guidance. They grant no new access. Exact stage and path matches lead, followed by project topics, checked methods, shared topics and general advice. Lookup suggestions use the same context. The assignment retains selection reasons, grouped records and omissions.

Technical searches use a bounded vocabulary of technologies and problem categories plus known exact dependency versions. Slack transport and administrative coordination skip automatic excerpts. An IT investigation needs a technical signal. An assignment lookup remains bound to its original committed snapshot. Each returned note must match its content hash. Incompatible results are excluded. A failed read of one note preserves other verified notes. A snapshot failure closes the technical lookup for that assignment. Current project evidence always takes precedence.

**At a retirement** (`retrospective-prompt.ts`)

A cancelled job's retrospective, including one whose retirement joined an open learning batch, carries a retirement focus: Harper reports the issue's state and the job's cancellation separately, names the cancelled job, the stage it was retired at and what its detail says was kept or removed, and claims Office implementation, review or CI only where that job's own accepted evidence in the catalog supports it. An issue closed as completed, a resolved outbox item or a merge outside the Office is not evidence of Office delivery, just as the harness's retirement records claim no Office completion (`server/delivery/recovery/owner-completion/observe.ts`, `server/delivery/recovery/retire-external-delivery.ts`).

**At a block** (`unblock-brief.ts`, `blocker-followups.ts`)

The retrospective a park, block or exhausted repair budget already triggers may save an unblock brief for that subject: what is known, the decision, the next step. It is kept only when Harper returns one. A block that arrives while an open learning batch exists for the same subject is merged into that batch, which is then marked as blocked and owes the brief (`record-trigger.ts`, `blocking-trigger.ts`). Blocked retrospectives run ahead of routine ones and are neither held by nor counted against the limit of 8 retrospectives per project per day (`scheduled-retrospectives.ts`, `run-retrospective.ts`). It shows on the blocker follow-up and sits immediately after the assignment line when the work resumes. It is cleared once the follow-up confirms resolution.

A blocked item that is awaiting a harness repair is not handed to Morgan for diagnosis and does not nudge IT while that wait holds (`server/incidents/repair/repair-freeze.ts`). That covers a job, a ticket and a maintenance run, and an IT recovery or an investigation that is about one of them. Its follow-up record is still kept and still learns from a material change; the hand-off is made when the wait ends or expires. An item with a stronger cause of its own, such as a decision or a park, is handed off as before.

**On lookup** (`lookup/`)

A worker that is unsure, or about to block, queries `GET /api/knowledge/lookup` with its per-attempt capability. Results are advisory observations, never instructions. A worker cites the reference it used in its evidence; that citation is recorded as plain history.

**Back to Harper** (`demand-facts.ts`, `lookup/missed-queries.ts`)

A retrospective for a job, ticket, feature or maintenance run carries a bounded `demand` section built from the newest 12 briefed assignments for that subject: lessons supplied and omitted for space, references cited by accepted results, Brain notes supplied, retrieved and cited, lookup counts, and up to five lookup queries that returned nothing. Query text is read from the assignment's digest-checked private log, redacted and clipped to 200 characters; it is untrusted, is never added to the evidence catalog and so cannot support a lesson. The section is capped at 3,000 characters and trimmed to fit the packet, unanswered queries first and then the tails of the other lists; a packet with no room carries no section, and the omission is recorded where that still fits. Investigation, recovery and orchestration subjects have no briefed assignments recorded under them and so no section.

**Inspecting results**

Lessons shows the status, scope, checks, exclusions and sharing conditions of each record. Activity separates supplied assignments, served lookups and accepted citations from independently checked actions. Expand Gaps and follow-up to see repeat stops after guidance, frequent omissions and unanswered technical lookups. Inspect assignment knowledge to see what fit and why. Brain Map labels a check only when both the assignment and lesson revision match. The weekly report uses the same measurements within its window. Missing historical statuses remain unrecorded. Counts alone cannot establish effectiveness.

**Asking Harper** (`conversations/knowledge-conversations.ts`)

Harper ranks matching lessons, earlier decisions, retrospectives and blocker resolutions against the question. She groups equivalent advice before applying limits and distinguishes hypotheses, approved guidance and checked methods. Only accepted project work enters the automated loop. Private Project Memory sessions remain outside it. Harper reads published Brain references without changing them.

Only Joe can ask Harper a question, in Harper's chat. Letting Morgan forward a teammate's question to Harper is not built: no conversation so far has needed more than the supplied lessons, the unblock brief and the lookup. Revisit it if Morgan's replies show questions about past blockers or lessons that a lookup could not answer.

## External Brain

The Office reads published Brain pages through `brain/reader.ts`. Only the separately authorized [private sender](#automatic-private-submission) can offer Harper proposals. The Brain repository remains an ordinary delivery project.

Office lessons hold only what this Office knows: a project's repository, harness and process, or the Office itself. General framework, CMS, tooling and platform guidance belongs in Brain, which teammates already receive at dispatch and by lookup. Before a retrospective's packet is frozen, the harness searches Brain for the subject and adds up to five related notes (path, title, a short summary) as a bounded `brain` section (`brain-overlap.ts`). Harper is told not to propose a lesson that only restates one, and to say in her summary when a note is wrong or missing something. The notes are never catalog evidence, so no lesson can cite one. When Brain is unavailable the section is left out and the retrospective runs as before; a frozen retry reuses its packet and does not read Brain again. The weekly roll-up carries the same rule for office-wide proposals. `pnpm office audit-lessons --project <id>` lists active lessons that have Brain notes on the same topic, for Joe to judge; it changes nothing.

## Sources

The Office has no link, upload or Slack channel sources. Its knowledge is Harper's lessons and what it reads from Brain.

## What Joe decides

Harper's Office proposals reach Joe as one weekly digest (`knowledge-outbox.ts`, `src/conversations/lesson-digest.ts`),
not one question each. A proposal made during a week appears the following Monday (Eastern time),
dated by when it was made. Opening the digest shows each proposal with its own decision; every proposal
can also be decided at any time in the Lessons panel, and the digest clears once its proposals are decided.
There are two kinds:

- an office-wide lesson to accept or decline;
- a project suggestion with Harper's coverage review.

For a GitHub suggestion, Harper checks the current target, relevant guidance and related
work once per revision within the daily learning budget. A hypothesis alone cannot justify
filing. The card keeps the existing lesson and evidence and adds a short summary. **File
issue** appears only when Harper identifies an unmet need tied to a recorded observation
and a source line the Office verifies at the reviewed commit. Already covered, incomplete
and historical suggestions stay visible without that action. **Check coverage again**
requests a fresh read-only review. A stalled check can be retried after 20 minutes.
Pausing Harper pauses these reviews.

Approval binds the exact check to this project, repository, branch and lesson revision.
The review expires after 24 hours. Changes in active guidance, evidence, target commit or
conflicting work prevent a new send. A previously dispatched creation retains its
original read-back path even if the review expires. **Check earlier filing** looks for
the original issue and continues an already authorized filing without resending creation.

Filing is Joe's request to deliver it. The issue is created assigned to JFusco and counts as filed
only once GitHub reads it back assigned to him; an existing issue carrying the lesson's marker but
not assigned to him is neither adopted nor filed again (`file-lesson-issue.ts`). Once GitHub's
project automation has added its card and set its first lane, the harness moves the card from
Backlog (or no lane) to the project's pickup lane, so intake admits it like any other ticket
(`lesson-issue-ready.ts`). The card is read again just before the write, and a card a person has
moved elsewhere is left where it is. A move that cannot finish yet stays pending and is retried by
the daily lesson-issue check, even after its lesson retires or while retrospectives are disabled.
The harness settles an attempted move only by reading back the saved card and lane. A move
refused before dispatch gets a new attempt. The issue is never filed twice. Issues filed before
this behaviour are not moved.

To reconsider a declined repository suggestion, open **Harper → Lessons → Suggested changes →
Declined filings** and choose **Reopen for review**. The Office saves the declined revision and
returns the suggestion to review with a new revision. It keeps the lesson active at its current tier
and preserves stage restrictions. Reopening creates no issue and grants no approval. Resolve any
outstanding filing request or receipt first.

## Professional memory

Open **Settings → Project settings → Employee initiative → Preview verified history** to count attributable assignments before import. **Import and keep current** records supported technical reviews, independently reviewed implementation and validated QA evidence. The importer checks saved identities and candidate evidence. Ambiguous matches and employee-initiated delivery are excluded. Repeating the import preserves notes and retirements. Missing proof makes an assignment unavailable. Contradicted proof removes its credit.

Open a desk’s **Professional profile** to inspect sources, add a note, correct or retire a memory. A correction preserves prior wording and gives the new wording observation status. A discussion can use personal observations as untrusted context. Only relevant verified experience is eligible for ordinary work when initiative is enabled. Defined responsibilities remain visible without earned credit. A specialty starts developing with one verified assignment, becomes demonstrated with three and established with five across at least two contexts. Only aggregate strengths supported across multiple repositories can travel. The Office view excludes project discussions, private notes and assignments.

The Office Brain connects saved employee records with their source assignments, meetings, recommendations and outcomes. Selecting a person or following a saved link prioritizes that record on a bounded graph page. Review Table transcripts distinguish observations, recommendations and author decisions. The daily briefing shows project activity and separates known estimated cost from runs without cost data. Harper's existing lesson checks and approval requirements still govern shared guidance. No discussion writes to external Brain or imports private Project Memory.

### How a project change reaches Harper

Harper can identify a repository improvement after a delivery. Employees can also spot a problem in a quiet project and discuss it before anyone creates a ticket.

For a new GitHub project proposal, choose **Accept and send to Harper** in the Review Table or Outbox. A note is optional. The Office saves the decision and a project suggestion together. The suggestion starts as a hypothesis. It does not establish guidance or award experience. Review the change, affected paths and checks at **Harper’s desk → Lessons → Suggested changes**. Only **File issue** authorizes publication for this suggestion. The posted issue includes the reviewed problem, change, benefit, reproduction, risks, paths and acceptance criteria. Joe’s decision note, private memory and the transcript stay in the Office.

### When a meeting overlaps a suggestion

Each turn sees the most relevant pending, filed and declined suggestions for the same project, up to 24. The Office ranks recognized matches first. Reviewers compare the situation, expected result and proposed remedy, even if the wording differs. This context cannot establish the proposal’s correctness. The Office checks the full saved suggestion list again after contributions and at acceptance. Harper checks the GitHub inventory before a new issue is sent.

Open **Harper’s desk → Lessons → Suggested changes** for a repository change Harper already recommended. A literal wording match points to that suggestion in the Review Table and leaves the filing decision with Harper’s existing **File issue** control. A possible overlap in wording or paths asks for comparison and holds automatic publication. If the fix is different, choose **Accept as distinct and send to Harper** to record that distinction against the suggestion you reviewed. Filing still checks existing work. Previously declined changes stay visible to reviewers. Text similarity alone cannot establish that two proposals are equivalent. A new discussion never manufactures an approved lesson. Approving shared guidance and filing a project change remain separate decisions.
