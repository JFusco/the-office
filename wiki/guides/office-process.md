# Office process — version 1

This is the shared process baseline agreed on November 15, 2026. Every employee
uses the existing Office runtime, scheduler and role-specific response schema.
The [write ownership guide](write-ownership.md) identifies the writer, receipt and recovery
path for each major provider action. A proof used for learning cannot authorize a write.

The [knowledge loop](knowledge-loop.md) can check an accepted comparison handoff, revision range,
validation or recovery. Existing owners still decide acceptance. A later observed
workflow can corroborate a method across independent repositories. Learning adds
no delivery, recovery or publication authority. Published Brain notes stay
read-only. A separate project grant can authorize [private submissions](knowledge-loop.md#automatic-private-submission).
Private sessions stay outside the loop.

There is no separate QA dispatcher or learning system. The diagrams describe
the supported process, not proof that a particular ticket passed it. Configured
project policy determines which optional stages run; a diagram grants no new
permission. Changes to these boundaries belong in the same PR as their code and
behavioral tests. Do not add a ticket-specific process when a shared mechanism
can carry the same authorized task.

## Automatic ticket triage

The project listener evaluates each complete provider observation. GitHub triage uses new Backlog placements, adds the selected human alongside existing assignees and moves the issue to Ready. The Office verifies the change and hands the issue to its existing delivery process. Jira triage reads the configured list for parent tickets assigned to the selected human in exact To Do. A project without one bound To Do status or verified intake membership shows why automatic triage is unavailable. Automatic board readers wait for proof of the exact configured board binding. It verifies the match again before queueing a request. Each ticket is assessed independently. Existing priority travels as context where available.

The project settings control new automatic intake. GitHub establishes a baseline when triage starts and uses provider observation to identify later placements. Jira evaluates current matches immediately. Existing attempts keep their original write targets and read-back. A scheduled mailbox refresh observes tickets. Daily checkpoints and other background activity continue under their existing authorization.

For candidate acceptance, run `pnpm exec tsx tests/fixtures/triage.ts --candidate <reviewed-sha>` in a clean candidate checkout. The fixture displays the exact ticket, lane, owners and persistent handoff IDs. It uses isolated stores and synthetic provider responses.

### Runtime-only triage

A project first enabled by automatic triage has no background authority until a person activates
its daily checkpoints. Until then it is runtime-only (`runtimeOnly` in
`server/triage/work-authority.ts`): it runs only the jobs triage or a person admitted (`jobMayRun`).

For a job the project may run, and for no other job, each coordinator tick
(`server/scheduling/coordination-tick.ts`):

- refreshes its prerequisite observations;
- admits its stopped card when it stops, by the same rules as on any project, and the card's return
  when it resumes (`server/delivery/stopped-card/schedule.ts`);
- captures hours and estimated cost on a GitHub project (`server/time/time-accounting.ts`,
  `server/telemetry/cost-entries.ts`). Capture is per ticket: a ticket counts when it has a job the
  project may run.

The runtime-only tick leaves these out for every job, admitted or not:

- planning of automatic retries of a temporary stop (`reconcileReadRetries`). The IT specialist's
  pass still plans them, in every mode and for every job (`server/it/delivery-recoveries.ts`);
- Jira hours: a Jira ticket has no job record to narrow capture by;
- maintenance continuations, reconciliation of completed checkpoints and the daily checkpoint.
  These are project background work and wait for background authority;
- the rest of the background tick.

For a job the project may run, PR observation (`server/delivery/pipeline/observe-prs.ts`) also runs
the steps below. Each takes its jobs from `observableJobs`, so no other job is restarted, retired,
settled or read:

- the restart of a writer run that died (`restartStoppedWriters`), by the same rules as on any
  project. A stopped card waits while a restart is still due, unless the run is a quota refusal the
  Office can never replay (`server/delivery/stopped-card/eligible.ts`). So the job is restarted
  first, and once its restarts are spent and it is blocked again it gets its card by the usual
  rules. The restart of a quota refusal looks through the repository's open pull requests for one
  that closes the job's own issue, as it does on any project;
- settlement of a job that has a pull request, from what a person did there: a handoff of an
  existing pull request that was merged outside the Office, with its issue closed as completed, is
  retired (`retireExternalDeliveries`), and the owner's merge of a pull request the Office
  published is handed to the ordinary merged-PR observation (`settleOwnerMergedStopped`);
- retirement of a job with no pull request whose issue was closed as completed
  (`retireCompletedIssues`).

PR observation leaves these out for every job under runtime-only triage, admitted or not, until
background authority is activated:

- `retireInactiveDeliveries`: the route that retires an unstarted record on any closure of its
  issue, or on the merge of its linked pull request alone. It keeps none of the holds the
  completed-closure rule keeps (`retirement-hold.ts`): a hold on the ticket, a job that waits on
  this one, a stopped card in mid-move. The routes above still settle an unstarted record they
  cover, and a job is still retired this way when it comes up to run and its issue is found
  closed (`GitHubDelivery.step`);
- `retireBotClosedPRs`: an adopted Dependabot or pin-courier pull request its bot closed is not
  settled, and its tracker issue is not closed;
- `resumeProviderReviews`: an old provider wait is not returned to review;
- `observeMetadataParks`: the writes of an unfinished metadata park are not read back;
- `refreshStoppedConflicts`: a later conflict on a stopped readiness review or a stale publisher
  test merge on an eligible stopped job starts no base update.

## Whole Office

Solid arrows move work; dotted arrows supply advice or evidence. The scheduler
releases the project lane between stages. CTO, IT and knowledge capacity stay
separate from delivery capacity; their advice never becomes a second writer.

```mermaid
flowchart TD
    U["Joe: goals, ideas, questions and explicit decisions"] --> AV["Avery: direction and priorities"]
    U --> IN["Configured Jira or GitHub intake / explicit Start / linked PR"]
    AV --> PM["Morgan: reconcile scope, eligibility and owner"]
    IN --> PM
    PM --> FP{"Feature discovery needed and enabled?"}
    FP -->|Yes| CA["Casey: research, brief and product questions"]
    CA --> Q["Questions for you: choices, recommendation and custom answer"]
    Q -->|Decision saved| CA
    CA --> PL["Alex: plan; independent review when required"]
    PL --> AP["Recorded project-policy or human approval"]
    AP --> EN["Existing delivery queue"]
    FP -->|Ordinary work / explicit Start| EN
    IN -->|Existing PR or qualifying automation PR; an adoption in progress raises no question unless it stalls| EN
    EN --> H["Shared harness: claim, identity, scope, holds, prerequisites and budget; Jira / Azure resume also checks the candidate branch has not moved"]
    H --> DEV["Alex: implement / repair on owned candidate"]
    DEV --> RV["Sam: independent review when selected or required"]
    RV -->|Findings| DEV
    RV --> QA["Riley: independent checks or browser QA when selected / required"]
    QA -->|Observed product defect| DEV
    QA --> PUB["Harness: provider-specific publication and required current-head checks"]
    PUB --> GH["GitHub: guarded merge when authorized; exact-merge Actions"]
    PUB --> AZ["Jira / Azure: Ready for Staging; human merge and deployment"]
    AZ --> SQ["Riley: verify actual staging version when available"]
    GH --> CL["Verified closeout: issue / cards / notices / cleanup as applicable"]
    SQ --> CL
    H -->|Blocked / interrupted| REC["Shared recovery: record the stop kind, retain evidence and route exact prerequisite"]
    SS["Service start: cancel unfinished work on removed one-time recovery paths; unsettled writes stay blocked for read-back"] --> REC
    REC -->|Safe authorized continuation| H
    REC -->|Human decision or access required| Q
    REC --> IT["Ellis: bounded operational diagnosis; supported recovery only"]
    IT -->|Verified prerequisite resolved| REC
    H -.-> LE["Harper: capture outcomes, curate and propose lessons asynchronously"]
    LE -.->|One weekly lesson digest| Q
    CL -.-> LE
    LE -.->|Relevant installed guidance / lookup| H
    BG["Scheduled maintenance, provider observations, conversations and notices"] --> H
    BG -.-> AV
    H -.-> TM["Time, queue, usage and cost evidence; guarded publication"]
    CL -.-> AV
```

## Discovery, decisions and intake

Morgan first checks the configured project, assignee, intake status, supported
issue type, existing feature/delivery/PR ownership, holds and prerequisites.
A GitHub link seen only in tool output from an active Codex turn outside
the project stays visible as context. It cannot claim the linked checkout.
A direct message reference or scoped command during that turn still counts
even after older evidence excerpts roll off. Explicit ticket ownership,
same-project sessions, unknown activity, historical records without link
provenance and incomplete inventories retain their original checks.

On a hands-off GitHub project with automatic pickup enabled, Morgan considers
open issues on the configured board in Ready first. For a new unlinked Backlog
issue, the harness requires the sole current card, its exact Status revision,
one project-add event and one initial move into Backlog. A removal, later move,
or incomplete history leaves the card in place. Holds, structured prerequisites,
existing owners, producer handoffs and deliberate stops still apply.
The harness keeps existing human assignees or verifies an additive assignment to
the project's default human. It then claims one Status Effect to move the card
to Ready and independently verifies its correlated revision. GitHub's mutation
can overwrite a simultaneous edit made after the final preflight read.
An uncertain write waits for its original read-back and appears in Morgan's
outbox. Morgan also gets one durable event per unresolved Effect, with its reason.
A triage promotion whose write failed with no response has no receipt to read back.
A Status write is absolute, so a card still in Backlog at the revision read before
the write proves the write never landed. From ten minutes after the dispatch, each
poll reads the card when that revision is from an earlier second than the dispatch
(`server/delivery/intake/settle-receiptless-promotion.ts`).
The Effect is settled as not landed and its outbox item closes. Nothing is sent
again, and the Office does not promote that placement again by itself. A person
moving the card out of Backlog and back makes a new placement, promoted afresh.
Any other read, or a failed one, leaves the write uncertain.
A later inventory must observe the verified Ready revision and human owner
before automatic assessment or delivery can proceed. If that observation differs,
Morgan gets one event naming the Effect, observed lane and revision.
An unlinked Backlog episode waits through other lanes for qualifying Ready
membership. With assessment enabled, a matching promotion starts a fresh evidence
capture before a new automatic job, including when a pull request has since linked
to the issue.
The automatic lane is Ready on each hands-off GitHub project. Ordinary projects
use their saved lane.
On a GitHub project with nothing in motion the assignment poll runs 120 seconds after the last one ended
instead of 60 (Settled GitHub reads), so a card moved to Ready or Backlog there is read within about three
minutes; scheduler contention, a slow read or a GitHub quota hold can extend that. Once the read sees it,
the steps that follow (promotion read-back, assessment, admission) run at the 60-second interval.
A natively linked PR can settle the owners of an existing delivery once.
Jobs keep their admitted owners across setting changes.

A Brain native nightly reserves possible issues through handoff. A stopped nightly
whose read-backs are exhausted can release an unrelated card when one filed lesson
or adopted bot PR and its verified issue-creation Effect identify that exact issue.
A running nightly or blocker writer retains its reservation. Intake also retains a
reservation for the original issue, any named maintenance candidate or blocker
issue, and issue or linked-PR targets in the saved receipts. This decision preserves
the nightly’s original history.

Weekly CMS maintenance hands actionable vocabulary and profile findings off at a verified
issue. Vendor review returns the exact official passage, affected profile, proposed change,
required checks and source-lock decision for each finding.
The Office saves those drafts and looks for the same finding across open and closed issues.
Ambiguous or closed matches go in the ledger. A new issue goes through Effects and is read
back under its saved writer. For an App create, the unique marked issue in the complete list
and a direct read of that issue must agree on its identity, content and saved bot login and
numeric account ID. A verified receipt with `cmsCreateOrigin: post` ties the issue to the
original POST response. A verified `discovery` receipt settles the handoff after a lost
response. Earlier verified receipts without an origin keep their unknown provenance.
For an operator create, each observation checks the active reader against the saved operator,
reads the exact saved issue, then verifies uniqueness across the complete issue inventory.
The immediate check retries when the exact issue matches and the inventory is missing its
row. A failed direct read or conflicting evidence leaves the original create uncertain.
Recovery reads the original Effect under its saved writer and preserves the POST receipt.
Automatic intake waits for the handoff. Ordinary board pickup
preserves human owners and handles assignment, implementation, review, push and PR creation.
An interrupted handoff resumes its saved findings after read-back. Older proposal writers
retain their original issue, PR and recovery records. Daily CMS board follow-up is separate.

A transient read failure before the first issue handoff can resume the saved weekly
review after one, five and fifteen minutes. The coordinator requires both accepted
steps, no pending issue, no handoff Effect and no competing work. The next claim
rechecks the saved input and runs the usual duplicate and publication checks.
Neither worker runs again. A later daily check refused solely by that earlier run
stays in history after the earlier run and its checkpoint finish.

The Maintenance drawer also shows reported release-index coverage gaps from new weekly CMS
vendor reviews. It groups equivalent reports and lists each contributing run with the
saved observation time. A report is unverified and unassigned. A verified handoff requires
authenticated direct captures with retained bodies and redirect history, an offline replay
against the registry, reviewed lock and extractor at one pinned CMS commit, and separate
proof of the exact source-to-issue association and current assignment.

The prospective source handoff is disabled by default. An explicit local verification command
can record fresh evidence against the operator-approved existing issue and add a dated handoff
to the same drawer. The verified capture and the weekly advisory reports retain their separate
evidence. See the [CMS source handoff interface](cms-source-handoff.md).

Automatic intake also waits while a Brain native run or blocker follow-up owns the card.
Brain blocker follow-ups pin the human at dispatch. The harness verifies the returned issue,
preserves existing owners and assigns an unowned issue through the shared assignment Effect. If a Brain repair assignment
loses its response, the next eligible poll verifies the original dispatch and
original pickup lane before handing off the issue. Neither writer runs again. Brain's separately authorized
native nightly retains its own repository-specific issue policy.

Automatic triage Settings reads the project's assignable users when the form opens and
again on an enabled save. The initial GitHub human is `JFusco`. Disabling triage preserves the
saved owner and stops new triage admissions. The credential bound to the Effect identifies its
writer. Merge notifications use the issue's current assignees. Jira retains its configured
writer and manual intake.

An issue is not admitted merely because it appears in a chat or search result.
Existing PRs are reconciled before any development is created. Exact bot identity
and content qualification allow routine Dependabot and Renovate
PRs to use current-head provider checks and repository rules without an added
model review or local QA cycle.

Pin Courier majors use a separate review in the same delivery process.
The shared preset marks the branch with `renovate/office-major-` and the
GitHub-verified commit with `Office-Update-Type: major`. A mismatch stops
qualification. The Office saves the branch on adoption. Each project admits
one major at a time. Following majors wait through any CI repair until the
matching merge has a verified closeout. A verified withdrawal frees the slot.

The Outbox explains which earlier PR is holding later major upgrades, even
if its delivery stopped or never started. A full Pin Courier poll saves a
new explanation when the evidence changes. The Office reuses a matching open
inventory row without reading the tracker. When the open list omits the PR,
the Office reads it directly or reuses a verified merge for the same adoption,
repository and target. Each full poll checks the tracker after a confirmed PR
closure or when it reuses a verified merge. Office closeout and active intake
reviews keep responsibility for the tracker while their work is pending.
After a confirmed PR closure, an open tracker calls for its owner's decision
when the Office has no work in progress for it.
The explanation grants no permission to admit another upgrade or change
GitHub, and a missing PR in a list proves neither a merge nor a decline.

For an owner merge, the Office checks the original tracker and its latest
closure, the final PR head and the commit that reached the target. A manual
tracker closure also needs GitHub's link back to this PR. A later green
commit cannot stand in for passing push checks on the merge itself. The
Office keeps the first failed result when checks run again. A changed head
does not inherit earlier QA. The Office compares a clean integration when
the historical inputs are available and reports a conflicting tree.
The Office then checks the original assignment and other projects for work
that still depends on it. It confirms the evidence again before recording
an owner merge and releasing that upgrade's place. It keeps prior QA,
notices, time records, checkout cleanup and board history intact.

When the project owner closes the PR without merging it and the matching
tracker is closed, the Office records **Declined**. It checks the latest
close event and any reopening. An unmerged PR needs no push checks. Neither
owner outcome grants Office QA, merge or closeout credit. A changed head
or later refusal keeps the original place until the outcome is verified.
The Office checks the receipt before admitting one successor, including
when an earlier refusal qualifies again. A later conflicting observation
needs a follow-up and never cancels work already admitted.

After hosted checks, QA compares the live target against GitHub's test
merge with the exact target and PR head as parents. QA selects a
positive test and a negative control. The harness exports both revisions,
installs frozen dependencies with install scripts disabled and runs the
same Node or Vitest tests in disposable copies on the Office Mac. It denies
network during test execution and checks both cases passed on each revision.

QA supplies a canonical relative test path and exact leaf title for each
case, with the same runner for both. Select `node`, `vitest` or `vitest-node`
for a named Node project. The harness compares each file's bytes across
revisions, after installation and after execution. It uses Node test events
or Vitest's JSON report to require one passing leaf in that exact file.
A skipped, todo or duplicated leaf cannot count, even in a different
nested suite in the same file. TAP remains available for diagnosis.
Version 2 receipts bind both observations to their runner, test hashes,
candidate, side and revision. Merge preflight reopens the pair and its
seal. Existing unversioned pairs keep their original seal calculation.

QA selects existing cases before independent review. Its passing selection
contains exactly two runnable leaves. The Office can return a malformed
selection rejected before execution or a selection blocked solely on the
later review to QA once per head. A reviewer who identifies only missing
regression coverage can separately return the pair once per head. The
original result stays on the job. A returned pair loses merge credit and
QA receives the missing behavior. Both paths require an authenticated
completed worker, the original stopped card, fresh checks, issue ownership
and candidate proof. A new pair and fresh independent review must pass.
Failed tests, product findings and migrations stay stopped.

Existing tests come first. Supplemental QA defaults to off. Enabling
`OFFICE_MAJOR_SUPPLEMENTAL_QA=true` requires Joe’s separate approval.
A read-only QA worker can return one `missing-coverage` check with its
specific gap repeated as the blocker. While disabled, that result stays
blocked. After opt-in, a verified gap without a reservation can request
one fresh selection per head. Only the new QA assignment can admit a
proposal for the current candidate. The Office keeps the blocked
result and reserves at most two proposals per job and candidate on the
validate lane. Each new assignment gets its own claim. The Office
rechecks ownership, holds, prerequisites, pending writes and the
candidate before dispatch and acceptance.

A restart verifies a saved coverage refusal, proposal or completed pair
before assigning more work. The harness also recovers a verified installation
or test failure and uses the same disposition as the live run. This includes
an interrupted checkpoint when the saved diagnostic matches the command and
its process group has stopped.
The sandbox resolves only the exact local pnpm version pinned by the
archive, using its fixed `bin/pnpm.mjs` or `bin/pnpm.cjs` entry point.
When the pinned installer was unavailable before the first command,
the Office can resume once per head after the tool becomes available.
It verifies the original diagnostic digest, worker, proposal and unused
command history, rechecks the current candidate and board, and requeues
the same reservation. This grants no test credit. A dispatched install,
test failure or changed candidate cannot use this return.

An authorized requeue can reuse the same reservation after an environment
stop or confirmed termination of an
incomplete run. An invalid proposal, failed or incomplete baseline test,
or another explicit gap can spend the second attempt. QA receives bounded
validation feedback or the previous proposal and a pointer to private
diagnostics. Redrafting cannot reset the allowance. IT sees an environment
follow-up with the saved diagnostic while that stop is current. An
after-side regression goes to the PM for an authorized writer. An
incomplete after-side result also needs PM assessment. A failed QA verdict
with completion proof ends the attempt before execution and keeps the
worker's reason. An ineligible passing verdict also ends the attempt and
records the reported concern or the eligibility rule it failed. Exhaustion
leaves one decision for the PM.

If the first independent review of a passing supplemental pair identifies
only missing regression coverage, QA has one correction on that head in
addition to the two ordinary proposals. The same review return cannot be
used twice. The harness reopens the original reviewer result and seal on
the prior pair before dispatch, at acceptance and at merge. It preserves
the earlier attempts. The new pair and a new independent review must
pass. If that correction exits with a failing test on the unchanged
baseline, the Office can return the failed proposal to QA once to fix
the test. This requires a completed worker, the original proposal,
a verified failed baseline diagnostic and the unchanged candidate.
The earlier objection and test history stay in scope. Neither a failed
install nor an incomplete run nor an after-side failure grants this
return. A second failure or another objection stays with the PM.

For a single unambiguous pin change in a supported public action
(`actions/download-artifact`, `actions/upload-artifact`, `actions/setup-node`
or `actions/checkout`), the harness reads both exact commits and exposes
the corresponding manifest, package metadata and bundled entry point
under `OFFICE_QA_ACTION` for each offline test. The installer has no access
to those files. The tests get read-only access and the paired receipts
include the pins and file hashes. The download action has an in-memory
HTTP fixture for a synthetic named archive. The actual pinned bundle
handles extraction, digest checks and the exit status. No hosted workflow
is triggered.

If the worker included literal multiline source as the last value in a
single-file proposal, the harness can read that source byte for byte.
The header and file boundaries must be unambiguous. All proposal checks
still apply. A stopped job can use its last saved proposal once if the
original worker and candidate still match and no sandbox command ran.
It keeps its attempt number and requires both tests and a new review.

QA can return one `.test.cjs` or `.test.mjs` Node test with up to four
JSON or text fixtures. The proposal is limited to 32 KiB. After each
frozen installation the harness creates a fresh `office-qa`
directory in the isolated copy, verifies identical bytes and runs the tests
without network access. It keeps the proposal, expected behavior, file
hashes, runtime and both observations with the job. Tests can use isolated
file-only Git remotes under TMPDIR. The test sandbox exposes the macOS
Command Line Tools Git binary and helpers with system configuration and
interactive prompts disabled. The optional proposal field `"node":"26.13.0"`
selects the Office-pinned Apple Silicon binary at
`~/Library/Application Support/The Office/qa/node/v26.13.0/bin/node`.
The harness checks its SHA-256 before each test and records the chosen
runtime on both receipts. A missing or changed binary stops the run.
The installer and Office service keep their usual runtime.
The harness records receipt and failure-diagnostic hashes as it writes them. The merge check
reopens the original refusal, any failed baseline, the worker proofs and
the paired results. Independent review must check that both cases exercise
the affected behavior. Proposals grant no rights to change the project or
its PR.

A separate read-only Lead checks release notes, breaking changes, migration work,
affected callers and paired results. Missing evidence or a needed migration
stops delivery. The merge stage and its final preflight reopen the worker
receipts and evidence for this candidate. Changed inputs, including a bot
rebase or an advanced target, require fresh assessments. The existing bot
redo, merge permissions and post-merge Actions checks still apply.

When review reports a defect, an authorized repair can proceed on a
separate delivery. The harness can return the stopped upgrade to QA once
after that repair reaches verified closeout. It reopens the blocked review
and original test receipts and checks the latest five eligible deliveries
started after the stop. A verified merge must be on the new target history
and change a path in the proposed upgrade. A new bot head also requires
fresh bot qualification and standing merge authority. The harness checks
the original card and owners before it queues validation. Both QA and
independent review receive the earlier objections and must reassess the
changed candidate. No previous approval or test result carries over.

GitHub may still report a clean test merge with the rejected base as
first parent after the repair lands. The harness checks that parent,
the original head, merge ref and target ancestry. Only an overlapping
repair verified on the new target can return this stop to bot observation.
This spends the repair return and preserves the objections. The usual
one-request producer refresh limit still applies. The old test merge
cannot provide QA credit, including if the target later rolls back.

A local QA stop names the installation or test command and the revision
before or after the upgrade. Open `stop.localQA.diagnostic` relative to the
private `ticket-work/<job>/` directory. Each attempt saves bounded, redacted
stdout and stderr under `major-checks-<id>/diagnostics/`, outside the
disposable checkout. Compare the pinned pnpm, Node executable, command,
cases, exit or signal and process-group outcome. Check stdout for failing
TAP even when stderr is empty. A failing sibling blocks the entire file.
Only passing tests produce `before.json` and `after.json` for Lead.

Both repository and supplemental tests use the standalone macOS Git
with file-only transport. The installer keeps its own environment.
If a repository baseline stopped at Git initialization because the sandbox
blocked the Xcode launcher, the Office may return it to QA once per head.
It verifies the completed worker, failed command and original diagnostic
before admitting the unchanged candidate. The new assignment must run
the same cases on both sides and still needs independent review.

Each sandbox command has its own process-group record. Before a new QA
assignment, the harness checks that the previous command's group has
stopped. An interrupted launch with neither a recorded group nor a confirmed
pre-dispatch refusal stays blocked for operator investigation. An interrupted
older record shared by several commands also requires investigation because
its group may belong to an earlier command.

Read back unsettled provider writes against their original operations.
A retained `major-checks-refused` or `major-review-refused` result holds
the job for that read-back or operator intervention. PR reassessment
leaves the original receipt pending. An incomplete read-only Lead review can
use the existing operator-authorized PR reassessment. For a local QA
failure, inspect the first failing command and correct the fixture, tool
availability or source through its owning project. Keep tests offline with
a private HOME. A timeout or interruption grants no retry. When authorized,
use the existing `prepare-pr` route for the inactive PR. The next QA assignment gets the
last intact diagnostic for the same candidate as untrusted evidence.
Both revisions must pass again before independent review and merge.

Before requeuing a major merge on passing checks, the observer verifies the
live target, companion issue and both test-merge parents. A mismatch keeps
the job blocked. The PM queue shows the failed comparisons or unavailable
read. For unchanged head and test merge, the observer checks the candidate
again after five minutes. A new head or test merge can be checked sooner.
This delay leaves existing bot recovery and Effect read-back in place.
A previously released card for the same major merge stop stays released
even if a restart finds a later stop timestamp. The Office preserves the
earlier comment and board receipts. The next eligible candidate still
passes through the normal QA, Lead and merge gates.

A major stopped at validation before paired QA gets a separate read-only
check at most once every five minutes. The original Pin Courier adoption
must still own the slot. The Office verifies the native issue link, signed
bot head, target, hosted checks and both test-merge parents. It checks the
original Block receipt and current Status revision before queuing validation.
The normal card return, paired checks, independent review and merge preflight
still apply. A human move requires explicit operator recovery through the
existing PR preparation route. Changed heads, uncertain writes, another owner,
holds and failed QA stay out of this path. A repeated observation never
requests another comment or board move.

A return from Block by GitHub Projects automation can correct a saved human-move
flag. The Office matches the original board receipt, adjacent status events,
GitHub's automation account and the current field revision. Each timeline
event may trail its field revision by up to three seconds. Ambiguous moves keep
the stop. A stale test merge on a Pin Courier major can use the existing single
rebase request per head. The Office proves the old parent is behind the current
target and checks the merge ref, ownership, tracker and board before dispatch.
A read-only QA selection blocked only on the current base can trigger this check
from authenticated worker evidence. A repeated refusal on that head stays stopped.
The new candidate still needs paired checks and independent review.

For an owner-merged major, the latest closure event may trail the tracker close
by one second only when GitHub directly identifies the exact merged PR. A closure
without a closer still needs matching timestamps and an independent native link.

Dependency bot PRs enter that existing-PR flow through adoption
(`server/delivery/intake/dependency-bots/`). A hands-off GitHub project with a
configured GitHub Project board adopts Dependabot and pin-courier PRs
without a person moving a card. Wiki-sync PRs are merged by each wiki
repository's own `Merge wiki PRs` workflow (the wiki skill); the Office adopts none, and a `"wiki-sync"` entry in `autoAdopt` is accepted and changes nothing. An explicit `autoAdopt` list replaces that default
exactly: `["pin-courier"]` adopts only pin-courier, and `[]` adopts none. A
project that is not hands-off, or is Jira/Azure, adopts no bot PR. Settings shows
each GitHub project's effective list and whether it is the default, explicit or
inactive (`effective-auto-adopt.ts`). A Dependabot or pin-courier PR
left off the list is still adopted when a person moves its PR card to the pickup lane.

Adoption runs only after the poll's board read succeeds; a failed read stops it
for that poll. A PR may lack its own card. A PR with no card, a card with no
Status, or a card in Backlog or the pickup lane is eligible. Any other lane, or a Status option the board no longer lists, is left
alone. Pause, drain, disabled pickup and a hold on the PR stop adoption, and a
GitHub quota hold lets only adoptions already under way finish. In automatic
mode a new draft, or a new pin-courier PR for another base, waits
quietly for a later poll. Every other refusal is recorded once with its reason
and reaches the outbox.
That includes a Dependabot PR on another branch (`it targets release, not main`)
and one with commits not authored and verified as Dependabot. A qualification read
that fails skips that PR for the poll without a record; the other PRs and bots
still run. Adoption reuses or creates one tracking issue through Effects and links
the PR with `Closes #<issue>`. It puts the issue card In review, adding it when
missing, and moves the PR's card only when there is one. A closed tracking issue
blocks adoption until it is reopened.
A card add whose result was not confirmed (a lost response, or a restart mid-write) stays
uncertain, and a later pass that finds the card on the board takes it without returning to that
add. Each full assignment poll reads the board for an `adopted` or `withdrawn` adoption,
a `blocked` or `refused` major with a saved admission, or a `tracked` or `resolved` alert.
The read targets the original board and uses the add's saved
writer, after alert tracking and before discovery (`server/delivery/intake/settle-card-adds.ts`).
Exactly one card for the issue settles the add as verified; nothing is sent again. A missing card,
more than one, or a failed read leaves it uncertain, and that add is read again 15 minutes later
(the clock is held in memory, so a restart reads on the first poll). A held poll does not read it,
and an unfinished record keeps its own path, so the add still keeps its record under way until it
settles.

Under triage the tracker's first placement is Backlog, and GitHub's "Pull request
linked to issue" workflow usually moves it to In progress as soon as the Office
links the PR, before triage can see it arrive. The Office's own adoption is then
the tracker's handoff (`adopted-tracker.ts`). Linked pickup admits a Dependabot or
pin-courier tracker without a triage promotion when it has exactly one adopted
record for that issue and PR, an In progress card on the configured board with a
human assignee, no earlier delivery of the issue or PR, and no triage promotion
being written or unconfirmed. The PR's sole native closing issue must be the
tracker, read again before admission with the head discovery saw; the PR must
still qualify as the bot's own, as at adoption; and the adoption must own no
unconfirmed write. Pickup sends no assignment. The Pin Courier link repair
below accepts that In progress card without the In review history.

If Pin Courier rewrites the description before the first delivery starts, the
ordinary assignment poll can restore the verified closing link for its original
assigned tracker. It checks pickup eligibility and the current In review card,
the bot editor, the current head and the original link receipts. PR discovery
then admits the linked job through its normal route. Any previous issue or PR
delivery excludes this pre-admission repair. If GitHub Projects then moves the
tracker from In review to In progress during that verified link write, discovery
uses the latest status event to verify the GitHub automation account and
configured board. The issue stays eligible in its actual lane while that remains
its last status change. Later bot edits can restore the link again on the same
or a new qualified head. Each edit has its own body-revision Effect, original
tracking-issue check and native link read-back before discovery.

Before its first delivery starts, an adopted Dependabot tracker in `In progress`
can use ordinary linked-PR pickup if GitHub Projects moved it there from
`In review`. Pickup binds the original verified tracker-card and PR-link writes,
the sole native closing issue, the qualified full Dependabot head, and the exact
active card and assignment. One bounded issue timeline read starts at the original
card dispatch. It must contain the matching Office writer's `In review` event
followed by the exact Projects automation account's `In progress` event. A
competing move, a partial timeline, a changed card or a competing owner holds
that tracker and leaves the rest of discovery running. Pickup sends no assignment,
PR or board write. Once admitted, that tracker keeps the PR when a later native
closing reference names another issue.

The tracker write must verify within ten seconds of dispatch. The preceding
provider event can occur from the floored dispatch second through five seconds
after verification. The automation event must follow it in the connection and
occur no later than ten seconds after verification. Both limits are inclusive.
Two events in the same second need distinct IDs and the matching order. The card's
Status revision must agree across reads and fall in the dispatch-to-verification
window plus ten seconds. The field time and event time can differ. The CMS
tracker's current field changed at `15:22:35Z`. GitHub recorded the automation
event at `15:22:36Z` and returned `wasAutomated: false`. The exact bot ID
identifies that move. The saved Office operator's login and actor type identify
the preceding writer, or its saved bot ID for an App write. A person using the
operator login inside the same interval can appear as that same actor. The
provider reads precede the local transaction, which rechecks receipts, ownership
and current controls before enqueue.

Dependabot qualifies at intake, while its delivery is live and on the guarded
merge path; its adoption writes check only pause and drain. Pin-courier
rereads the PR head and requalifies before each adoption write. From
there existing-PR discovery, the authorized harness merge on current-head checks
with native issue linkage, the bot-owned conflict redo below, and the tracking
issue's verified Done-card closeout deliver the PR.

If Pin Courier overwrote a timed-out tracker edit and moved its head, Office can
verify the historical edit only when both native reads show the current head
linking the same tracker. The assignment poll can also settle the edit before
first delivery while the tracker still qualifies for pickup. Discovery owns admission.
Complete GitHub edit and timeline pages must bind the exact original
description digest, the operator's adjacent edit at dispatch, the bot rewrite
and the force pushes around the old head. The bot may replace the description
before or after changing heads. A historical receipt records the past
edit separately. It cannot establish a native link, justify another write or
clear a merge hold. Incomplete evidence keeps the original attempt unresolved.

A bot may close its own adopted PR without merging it, for example when another update already
covered it. PR observation settles its tracker first, before the other retirements
(`server/delivery/intake/dependency-bots/retire-bot-closed-pr.ts`). All of these must hold:

- the PR is closed and not merged;
- GitHub shows a single close event for the PR, within five seconds of its close time (GitHub can
  stamp the event a second later); its actor is the adopted bot's own account and no reopen
  follows it;
- the job is not queued or working and has no merge attempt, merge intent or merge commit;
- the job has no claim, queued or working request, running worker, hold, unsettled Effect or
  unconfirmed saved write.

The harness then closes the tracking issue as not planned through an Effect. Just before it sends,
it reads the same bot close event and an open tracker again. The close verifies only when the
tracker reads back closed as not planned; an unverified close is read back on later polls, even if
the PR reopens, and never sent again. A tracker already closed gets no write. Once the PR closure
and a closed tracker are read again and every Effect of the job is settled, the harness cancels
the job, keeping its history, and marks the adoption withdrawn. A close prepared but never sent is
rejected unsent once its grounds are gone. A PR a person closed, a merged PR and a reopened PR are
left as they are. So is a PR with a bot redo that no replacement head has settled; its closure is
the redo's own stop below.

Before offering repository filing, Harper reviews the active suggestion against current
guidance, source, tests and existing work on the knowledge lane. The Lessons panel and
outbox show what happened, existing coverage and any remaining gap. Only a current,
evidenced gap allows Joe to request filing. The harness checks the exact review,
proposal revision, destination and live target again before creating an issue.
See [lesson coverage](knowledge-loop.md) for retries and historical decisions.

On a hands-off GitHub project the harness also reads the repository's open Dependabot alerts
(`server/delivery/intake/dependabot/track-alerts.ts`). An alert open for more than a day with
no open Dependabot pull request naming its package gets one issue, created through Effects and
carrying a hidden marker for the alert number. Under triage its initial placement is Backlog. With a legacy pickup rule, it uses that rule's
lane. A lesson issue Joe files from the Lessons panel settles its initial placement in Backlog on
triage projects. Triage verifies and owns the first move to Ready ([knowledge loop](knowledge-loop.md)). An issue already
carrying the marker, open or closed, is never duplicated or reopened. When the alert is no longer
open and no delivery is in flight for the issue, the harness reads that alert's own state, says it on
the issue and closes it: completed when fixed, not planned when dismissed. A write it could not
confirm is never repeated; the record stays blocked, reaches the outbox, and settles once a person
moves the card or files the issue with the marker.
A card add left uncertain on a `tracked` or `resolved` alert record is read back as described for
adoption above.

The open alert list is read on every poll while an alert record is unsettled: `tracking`, `blocked`,
or tracked, not covered by another delivery, with no job for its issue other than a cancelled one
(`server/delivery/intake/dependabot/alert-scan-interval.ts`).
Otherwise it is read at most once every 15 minutes per project, so taking up an alert and closing the
issue of an alert that is gone can run up to 15 minutes later. A poll that skips the list still runs
the covered-alert observation described below. The clock is held in memory: a restart reads on the first poll,
and a scan whose list or Dependabot pull request read fails does not count. A call under a GitHub
quota hold reads the list every time and does not count as a scan.

The full `GET /api/health` reports `alertScans` for hands-off GitHub projects. Each process starts with
no scan history. Times identify polls. A quota-limited attempt or failed read leaves the last complete
result intact. Failures count every failed list or PR lookup even if the notification was suppressed.
Open counts include only recognized, actionable list entries. Untracked counts classify unreadable dates,
alerts still within grace, then alerts at least 24 hours old with or without a matching bot update.
These counts describe intake before ticket creation. They say nothing about whether a dependency can ship.
The interval rule is separate from background authority, pause, drain and the listener's reported quota
deferral. A due read can still wait for a poll. Reading health never starts a scan or consumes the clock.

Before a tracked alert issue starts its first implementation writer, the delivery claim reads the exact
alert and verifies the marked issue, its admitted owner and any automatic pickup card. An actionable
open alert enters ordinary delivery. A fixed alert leaves a receipt on the original queued job and
waits for closeout to verify the landed fix. A dismissed or withdrawn alert, an unavailable read or
conflicting ownership keeps the job pending. Eligible reads are spaced five minutes apart and honor
a later GitHub reset. After a verified reopen, the same job may enter ordinary writer admission.
The original job saves a validated tracking identity at enqueue. Startup recovery and the delivery
pump capture that identity for historical jobs before selection, so a missing row keeps them waiting. A covering delivery keeps ownership
while its closeout is pending. Closed-issue retirement rechecks ticket holds, active alert intake, requests and workers
for the same ticket before reading the issue and before cancelling the job.
A fixed or pending read stamps its existing implementation claim in the same transaction as its wait.
After a verified reopen, stopped-writer recovery can account for these earlier checks separately from
actual writer attempts. It verifies the original job and claim identities, their order, and the absence
of workers, stopping evidence and Effects on those checks. Each actual writer still needs its own
refusal and restart evidence. The queued fixed-alert handoff requires separate proof of the landed fix.

A stopped implementation can identify an existing PR on another delivery that fixes the same
Dependabot alert. The alert poll records both issue cards and the original job, stop, worker,
session and covering owner. The owning delivery continues to handle its rebase, review and
merge. The original keeps its retained work. Writer restart, Backlog retirement and park return
check the original before taking action. A sign-in return reserves its one try durably before
its first write. A previously dispatched card return can acquire only its original readback.

When a fixed alert reopens and a writer starts, the Office checks earlier delivery
claims in creation order. Each earlier claim needs a verified admission-only decision for
the same original. The signed evidence includes those claim records, and the closeout
receipt retains their IDs and digest. An unexplained claim, a later admission decision,
or an Effect attributed to an admission-only claim keeps the stopped job pending.

For a historical worker, reconciliation inspects the full private native session, including
the actions taken, their terminal outcomes and any outstanding work. An independent assessor
signs those findings. Reconciliation can run
`pnpm exec tsx scripts/covered-alert-inventory.ts PROJECT JOB` on its private host to read the
original identity, retained artifact hashes and operation fingerprints. The Office verifies
the versioned [assessment schema](../../server/delivery/closeout/covered-alert/assessment.ts).
Each signed row includes the matching input and output hashes, an action description,
an outcome, its evidence hashes and a disposition of `read` or `accounted-local`. Unresolved
obligations, unknown actions, missing evidence or an uncertain write keep the job pending.

The project operator binds a reconciliation assessor through `delivery.alertAssessors` in the
private Office bindings. Each entry contains `project`, `repository`, `assessor` and a
canonical PEM Ed25519 `publicKey`. Reconciliation retains its private key outside the Office
and worker roots. Its private receipt lives under the project data root at
`reconciliation/covered-alerts/JOB/WORKER.json` with owner-only permissions. The envelope
contains the exact JSON `payload` string and a base64 `signature` over the UTF-8 bytes of
`office.covered-alert.native-assessment.v1`, one newline, then the payload. Receipt installation
and the live per-original verification belong to reconciliation.

Before closing, the Office reads the fixed alert, the PR merge into the configured target,
and the affected package in the lockfile before landing, at landing and at the current target.
It checks original checkout ownership, unpublished work, holds and related Effects. An unstarted
job with an active first-writer fixed handoff uses the same provider and landed-fix proof.

Both stopped-candidate status reads use the installed Command Line Tools Git under a
macOS sandbox that forbids child creation, other executable launches, network access and
filesystem writes. The Office requires a complete native trace with no helper attempt,
including attempts Git could ignore after a failure. If the sandbox or trace is unavailable,
or Git needs a helper to inspect an initialized submodule, the Office records an incomplete
checkout check and keeps the original pending.

The alert poll pins the configured repository, branch and target commit for each observation.
When the checkout lacks the required history, the Office reads the target and any necessary
numbered PR head into a temporary bare repository. It verifies the fetched commit IDs and
runs the same first-parent and lockfile checks there. A queued original also needs exactly
one attributable covering delivery for the same alert episode. A change in that set of
deliveries or in the target invalidates the observation.

Each observation has 120 seconds and up to four fetch attempts, including failed attempts.
Git and its fetch helpers inherit a 64 MiB limit per file during a fetch. The Office allows
up to 128 MiB of retained scratch for the observation. It checks that total after each
fetch settles, before reserving space for proof output, and again before reading that
output. Each raw diff is limited to 16 MiB and each lockfile to 8 MiB. The Office does not
measure peak disk use, the combined scratch use of concurrent observations, or network bytes.

For a multi-commit PR with a single-parent landing, the Office checks the target branch
update that ended at the reported landing. The lockfile at the recorded pre-update commit
must contain the vulnerable version. A missing update, an inconclusive comparison or a
history read that exceeds its budget keeps the original pending. The poll rechecks the
target before binding a queued owner, sending a closeout write and recording retirement.

The Office verifies its comment and completed issue closure through the existing Effects and
retires the original as cancelled. Its receipt identifies the original PM row and resolved outbox
action. Reconciliation can verify one original after restart with
`pnpm exec tsx scripts/verify-covered-alert.ts PROJECT JOB`. It reads the saved job, receipt
and Effects, the current projections and GitHub's issue lifecycle and exact comment. A
completed closeout stays final.

When the Jira intake source is the configured project list, the harness reads it itself and no
model runs for the mailbox check. TWG marks a further page with a cursor and the last page with
nothing, so the list is read in key order, each page asking for keys after the last one, until a
page comes back empty; a read that does not advance, repeats a key, or returns a ticket outside the
list is refused whole. The tickets are delivered in the list's own pickup order, highest priority
first (`server/jira-azure/intake-enumeration.ts`). Explicit manual board mail still uses Morgan's
historical reader. Scheduled mail and checkpoints wait if the configured source has no
authorized automatic membership proof.

An assignment review that stopped is closed as history, with no model run, once a complete
assignment read shows its ticket is no longer assigned or no longer open. A review of a ticket that
is still assigned keeps its status, so a blocked review still requires its read-back before any new
work. Reviews in flight, tickets the Office is delivering and configured holds are left as they are,
and an empty read by itself closes nothing (`server/delivery/intake/settle-stopped-reviews.ts`).
When the read is empty on a Jira project, the harness asks Jira about the tickets of its stopped
reviews by key and closes only the reviews of tickets Jira returns as resolved or no longer assigned
to the Office; a failed or empty answer closes nothing (`server/delivery/intake/confirm-gone.ts`).

A Jira pilot that has produced nothing of its own is released the same way once its ticket is taken
back (`server/jira-azure/taken-back/`). The stopped pilots are noted before the assignment read.
After a complete read that no longer lists one, the same confirming read asks Jira about it by key;
only a ticket Jira returns as resolved or no longer assigned to the Office is released. The
confirming read is sent at most once in ten minutes for a project, counted from when it is sent,
and asks about at most ninety tickets; a longer list is asked in turns. An assignment read that
reports another page or a larger total is incomplete and releases nothing.

Nothing of its own (`own-work.ts`) means all of these hold for the stopped pilot:

- No commit, branch, worktree, pull request, preview, evidence or finding, on the ticket or on any
  saved stage result, and no passed stage, including a passed result saved on its attempt and not
  yet on the ticket. If a worker completed before its attempt was interrupted, the Office checks
  the worker's sealed result and keeps the pilot when that result cannot be checked.
- Every saved write is verified, apart from the runner's own receipt for a read-only worker that
  returned nothing. Each of the pilot's own runs either completed or stopped as a read that wrote
  nothing, and each status move has its verified read-back. No Effect of the ticket is unsettled
  and no Jira worklog attempt still needs read-back.
- No hold, repair wait for this stop, park or feature that owns the ticket.
- Nothing in flight for the ticket, including delivery and harness requests, assignment reviews,
  conversations, workers, investigations and their claims.

A ticket that changed since it was noted is left for the next poll. The released ticket returns to
the retired-mailbox state of a ticket that left intake: it is not a pilot, not blocked and no one's
to read back. Its stopped assignment review is closed as history in the same poll, and the triage
episode of that pilot's own start ends. The release is recorded as a verified read in the ticket's
progress updates. Harper records the release as the old pilot's retirement in the same transaction,
combining pending observations for that run without claiming Office delivery. The released pilot's
runs, events and time stay in history. An investigation of
one of that pilot's own runs resolves as history; a conversation about the ticket, or a later
pilot's run, does not. The released pilot's stops are not counted against a later pilot, and a
result returned to it is never applied to a later one (`server/jira-azure/unrecorded-result.ts`).
Nothing is written to Jira or Azure. If the ticket is assigned back in the pickup status, intake
starts a fresh pilot. A fresh ownership review appears in the PM queue until delivery takes over.
A pilot with a candidate, a passed stage or an unsettled write is never
released this way; it stays stopped until its own resume or a person settles it.

For Jira/Azure work the harness reads the complete list of active pull requests before and after
a PM read-back or assignment review. The assessment is refused only when a pull request that could
concern the ticket was added, removed or modified in between: one that names the ticket key in its
title, source branch or description, uses the ticket's branch, or is the ticket's own. Any other
pull request changing is recorded and does not stop the dispatch
(`server/jira-azure/related-pr-change.ts`).

Each Jira/Azure project uses its own configured Jira statuses, ticket key, prompt authority and
observed deployment. Each independently configured Jira project supplies its own authority, statuses and repository facts. The original installation retains its historical binding.

```mermaid
flowchart LR
    I["Assigned provider issue"] --> G{"Current intake and ownership eligible?"}
    G -->|No| W["Wait or show the concrete restriction; preserve original ownership"]
    G -->|Yes| D{"Ordinary delivery or discovery?"}
    D -->|Ordinary / explicit Start| O["Existing delivery admission"]
    D -->|Discovery enabled| C["Bounded source capture; Morgan assessment; Casey research"]
    C --> N{"Product decision actually missing?"}
    N -->|Yes| Q["One current question round; no answer selected automatically"]
    Q --> C
    N -->|No| B{"Confirm under current and saved policy"}
    B -->|Private draft| T["Save a local plan and stop"]
    B -->|Manual or automatic approval path| P["Alex plan and required independent plan review"]
    P --> A["Recheck baseline, requirements, decisions and authority"]
    A --> O
```

The Features drawer browses saved work. Assigned-ticket assessment opens discovery on
enabled projects, and existing features retain their saved progression policy.
Questions use the existing Questions for you / outbox action. Joe sees the actual
question, recommended choice, alternatives and custom answer. Saving a note is
not an approval or retry. A resolved decision stays bound to its recorded scope;
an expired observation prompts a fresh check, not another approval for unchanged
scope. Changed requirements use the existing revision and approval policy.

Under [private drafting](feature-planning.md#private-drafts), the feature stops at Plan.
The saved draft cannot authorize review, publication, delivery or release.
Interrupted readers use the bounded retry schedule. An exhausted reader or
enrolled evidence capture needs an explicit recovery decision.

### Who answers a discussion

The original responder answers with supporting evidence or explains what remains,
who owns it and the next step. Morgan can request help with a particular gap in
evidence, authority or independent judgment. A notification alone needs no further
round. A request for help returns to Morgan for a read-only conclusion that owns
any remaining question for Joe. Existing
CTO decisions and operational IT work retain their own routes.

An acknowledgment from Ellis leaves the question visible. A verified resolution
must match the original request and its evidence. A stale reply, another ticket's
receipt or an uncertain result cannot settle it. The Office keeps new direct
questions, PM handoffs and outstanding questions in older direct chats in the
outbox until the evidence matches. Older direct chats without a question remain
available as history.

Avery still reviews the day. The Office accounts for an unchanged goal only when
the goal, prior review and current project evidence still match. It preserves the
version, dates and citations. Missing or changed evidence needs a current assessment.
The same coverage check applies to an interrupted review.

## Development, review and QA

### Resuming an assignment

A worker receives one assignment with the project boundary, task, completion criteria and
the time limits the command runner applies. A disabled wall timer can still have a stdout
inactivity limit. A worker has no self-retries. Eligible writers see the ordinary
restart allowance remaining for the stage and accepted commit. Only the harness
can decide whether to use it after a stop. The [Git delivery
guide](git-delivery.md) applies when filing issues or delivering an interactive change.
The harness retains its publication role.

Jira and GitHub keep human corrections and open evidence separately from routine chat.
A later team summary cannot grant authority the user withheld. Planning retains the
current source baseline, brief, review decisions and approval evidence when settled updates
drop out. Prior messages and references do not authorize a new write.

### Worker request compatibility

The worker checks the emitted object schema for its adapter. Codex keeps its strict required
fields and union checks and rejects URI formats locally. Immediately before dispatch the Office
compares the schema file or Claude argument to the validated bytes and checks the full Codex
input against its character limit. This grants no model, retry or write authority.

For an ordinary Codex response, the last agent message must be complete and match the schema.
A later unfinished answer invalidates an earlier one. Claude must finish with one result for
the assigned session. Office reads the final line from either client even without a trailing
newline. These checks never rerun work.

A confirmed provider schema refusal records the stage, provider, requested model, available CLI
version, schema digest, dispatch state and evidence reference. The incident collector groups
matching defects across projects. The record contains no prompt, schema content, path or raw
provider response. An unavailable version stays unknown. A changed schema, executable or model
gets its own check. Authentication, capacity, malformed output, missing ownership and unsettled
writes keep their own handling. Shared failure details cite the contract reference. The provider's
original diagnostic stays in the private worker artifact. A stopped writer's uncertainty survives a
schema diagnosis.

A failed IT investigation worker with a recorded local contract stop and no process ID can use its
remaining attempts after the existing backoff. A Jira read stopped at that gate records that it never
dispatched when the ticket has no earlier unresolved write. It grants no automatic Jira resume.

Setting `OFFICE_WORKER_CONTRACT_CHECKS=0` disables the additional checks while retaining
the existing Codex strict validation and all evidence. This switch schedules no work. An
independently authorized run during rollback can demonstrate compatibility by returning a
direct, schema-valid response for the same contract in the recording project. Codex must return
a completed agent message. Claude must return one coherent terminal result for the assigned session.
A corrected response or recovered checkpoint cannot establish compatibility. Compatibility neither accepts a job outcome
nor settles any Effect.

Morgan proposes the approach and Alex confirms it after source inspection.
Planning can be none, brief or reviewed; code review can be none, focused or
full; validation can be developer checks, independent checks or browser QA.
Repository requirements, explicit acceptance criteria and unresolved findings
take precedence. No gate is downgraded to hide a failure.

```mermaid
flowchart TD
    PRE["Harness: claim, hold and admission; Jira / Azure resume stops if another writer moved the candidate branch"] --> A["Alex: implementation and required repository checks"]
    A --> R{"Selected independent review required?"}
    R -->|Yes| S["Sam: review exact candidate"]
    S -->|Product findings| F["Alex: focused repair; retain finding IDs and counters"]
    R -->|No| V{"Selected validation route"}
    S -->|Accepted| V
    V -->|Developer checks sufficient| P["Provider publication gates"]
    V -->|Independent checks / browser| SET["Riley: verify candidate, capabilities and owned setup"]
    SET -->|Missing prerequisite| B["Name owner and action; affected cases untested; stop kind recorded"]
    SET -->|Ready| T["Riley: observe all required cases and adjacent regressions"]
    T --> REP["Structured report: case references, actual observations, evidence and next action"]
    REP -->|Observed product defect| F
    F --> S2["Sam: review repaired head when selected / required"]
    S2 -->|Accepted| RT["Riley: independently retest findings and relevant cases on repaired head"]
    S2 -->|Findings| F
    RT --> REP
    REP -->|Evidence accepted for this exact head| P
    B -->|Prerequisite resolved under existing authority| SET
```

Riley is one independent QA worker. The fixer does not verify their own fix.
Browser QA verifies startup, callback origin, actual signed-in actor, tenant,
test-data permissions and owned application/database/browser before feature
actions. Checks-only QA starts no browser merely to satisfy a template. Show a
visible named browser window before asking Joe to sign in. Keep it available
while waiting. An HTTP response or login page is not feature acceptance.

The v2 QA report refers to each saved check by a deterministic criterion ID.
The worker can explain the case in its own words. Changing a saved requirement
changes its ID; it needs the normal route/baseline decision, not silent semantic
equivalence. IDs persist across candidate revisions when the requirement text
does not change. A regression has no acceptance criterion ID. Legacy v1 reports
retain their exact-text coverage rule and original bytes. Current-head evidence,
all required cases, prior finding dispositions and known usage/effects still
gate acceptance. Open a ticket's **QA Results** to see setup, cases, evidence,
findings, next owner/action and the full report.

A Jira/Azure retest must mark verified, itself, every finding a QA stage has reported, every
finding the current repair was sent to fix, and any finding on the ticket that is not yet verified.
Only a finding another stage raised about its own work and that is already verified, such as a
developer's note that its verification was unfinished once the review has settled it, is not owed a
QA disposition. A refusal names the findings that are missing
(`server/jira-azure/qa/retest-dispositions.ts`).

### Competing issue checkouts

For an ordinary GitHub issue the harness checks registered local worktrees
at pickup and before a writer claim, candidate setup, writer dispatch, initial
push and draft creation. A competing checkout on `codex/<issue>-<slug>` for
the same repository and issue stops delivery. Compare the edits, preserve
both versions and choose one owner before resuming. The current candidate and
an idle branch without a checkout do not establish competing ownership.
Pickup and new writer claims also wait for a fresh, complete session inventory
that shows no other owner. If ownership is unclear or the inventory is
unavailable, the Office checks again before it starts work.
Immediately before ordinary writer dispatch, the Office checks the current session
inventory for a confirmed competing owner, excluding the job's own session.
Backlog pickup checks ownership before assigning an issue and again before moving
it to Ready. Assignment read-back continues under its original intent. After a
writer's checkout read, the scheduler rechecks the deployment fence, stopping
delivery workers and claims across projects, and current prerequisites before
admitting a claim. A refused read advances project rotation
without recording a writer start. When both kinds of work are waiting, a refused
checkout gives the next turn to the other kind so neither a shared slot nor an
exclusive task can keep the other waiting indefinitely.
While an exclusive task waits, a shared slot holding a checkout read drains
before the scheduler reserves another slot.

The Office checks the same worktrees and its current session inventory before
scheduling a stopped card and again before a new move or comment. A reservation,
an ambiguous owner or an unavailable inventory holds those actions locally.
When ownership clears, the ordinary delivery checks still apply. The Office
describes the reservation in the past tense when it admits a card for that stop
after release. It reads back any attempted move or comment under its original
intent. Confirmed
competition after a Block move retires the unsent comment for that stop, including
after a restart. Settling the withheld comment requires the exact saved Block
intent and its verified receipt. When the competing owner clears and delivery
resumes, the card can still return to its saved lane through the ordinary guards. An inconclusive
ownership read delays the comment until ownership can be verified. The Office
preserves human moves and keeps checkout paths out of public comments.

Existing PR updates and feature work keep their separate ownership checks.
A registered checkout can outlive its editor. Verify its owner and contents
before retiring it. The check cannot lock an editor or detect detached
worktrees, separate clones or branches outside the issue naming convention.

### Reviewed planning requests during GitHub implementation

Before changing source on a hands-off job, the first developer can propose steps in a
reviewed planning request. The harness verifies the worker result, ticket inputs,
ownership and clean, unpublished checkout. A proposal can carry explicitly advisory
open findings. Blocking or unclassified findings still stop the job. The stop retains
counts and whether the pre-work checks passed, without copying the worker's narrative.

The Lead reviews the proposal read-only in the next review slot. Only independent
approval of the same proposal and inputs lets implementation continue. The returning
developer receives the plan and advisory notes. The candidate still needs full
technical review and independent validation. A plan approval earns no code review
credit. A changed checkout, competing session or unverified result stops the handoff.
The first writer reuses the verified In progress card. A later return after an actual
implementation result follows the existing parking and pickup rules and keeps the review
floor. A plan with a quota-bound writer counts only for its original sealed worker.

The unfinished handoff cannot schedule a source-review retry, move a stopped card or
post a stop comment. Existing writes still receive read-back. A sealed result reporting
an unverified write keeps its receipt for reconciliation. Failed pre-work checks keep
the original stop reason and cannot establish fault.

### GitHub technical review receipts

An ordinary implementation handback in a hands-off GitHub project binds the
accepted writer result to the candidate that entered technical review. The Lead
receives the frozen ticket body and comments, authenticated Office instructions,
the exact CLI schema, and private copies of the supplied evidence. The reviewer
reports a verdict and the supplied input IDs it relied on. The Office checks
those citations, the candidate, ownership, current instructions and artifact
integrity before crediting the verdict. It saves the decision and any delivery
transition together in the project's SQLite store. GitHub and Git observations
precede the local transaction and carry their recorded freshness.

Inspect a delivery by its internal job ID using
`pnpm office review-receipt --project PROJECT --job JOB`. Add
`--attempt ATTEMPT --private-inputs` to view verified private material from a
closed attempt, subject to the project's current knowledge visibility. The
command reads the saved project store and its private files. Its default output
shows the verdict, decision, transition, input inventory and current artifact
integrity. A completed attempt with no decision remains inspectable as
undecided. Reviews made before this receipt format retain their historical
records. The pilot records the candidate and supplied inputs. Independent
observations during review belong to the reviewer's result.

The offline comparison in `technical-review/compare-handoffs.ts` keeps the recorded
verdict separate from any controlled replay. The structured input uses the same
verified instructions, candidate, claims, writer result and evidence as the original.
The reader must independently establish read-only permissions and supply a frozen
inventory for provider reads and knowledge lookups. Unavailable evidence makes the
comparison incomplete. An empty inventory means verified absence.

Only synthetic cases use the injected comparison runner. It receives copies of
the evidence and a fixed model and effort. Unknown token counts and run times
stay unknown. Input bytes measure the prompt alone. Keep private review material
local. A comparison cannot grant credit, resume work, dispatch an Effect or
serve as evidence of a fix in another project.

A decision requiring human input queues the existing issue and board operations
under their separate Effect identities. On a resumed publication pass, the
Office uses the saved decision and reconciles dispatched writes against their
original receipts. If instructions change after Block is verified and before
the comment is sent, the Office records the park as superseded. A return to
the authorized pickup lane queues a fresh review on the same candidate.

A technical review that requests source repair can name evidence from the
candidate, the ticket's saved artifacts, or a private writer input in its issued
assignment. For a private input, Office matches the named finding and evidence
to the exact candidate, writer, review attempt, and cited input ID. It verifies
the file's ownership, byte length, and digest before reserving the ordinary
repair. A failed check leaves a specific refusal. Alex receives the original
finding from the sealed review, and the repaired candidate needs independent
review and checks.

A stopped unpublished review with the historical `review-verdict-declined`
decision can be read back with the existing `reconcile-review` request and that
review worker's ID. The exact current candidate and frozen instructions must
qualify. If Office already moved the card to Block and posted a stop comment,
read-back checks the original move, card revision, and the receipt for the
unedited comment. That one comment and its associated issue timestamp may
account for the change in GitHub metadata. The reconciliation records its own
receipt, retains the original decision, and reserves the ordinary source repair
in the same transaction. The stopped-card scheduler verifies the return to the saved lane before Alex can
start. The exact-worker request waits in the existing delivery queue while session
inventory is starting or a competing owner is still reported. The receipt inspector shows the recovery beside the
original decision. A repeated request for the same recovered review returns its
completed request ID.

Offline tests apply Draft-07 Ajv to the schema the CLI received. Office parses
the decoded response with Zod. Codex may wrap complete JSON in a presentation
fence, which the runtime removes before parsing. Older stored results use their
historical Zod variants. The nullable `paidRuns` field carries through the
ordinary writer handoff, with zero still required by the existing routes that
need a confirmed zero count.

## Publication and closeout

```mermaid
flowchart TD
    PASS["Accepted implementation, selected review and validation on current head"] --> PR["Harness reconciles or creates the one owned PR"]
    PR --> CH["Verify repository, base, head, metadata and required provider checks"]
    CH -->|Failed checks| FIX["Sam diagnoses exact-head logs; authorized repair / metadata fix / evidenced transient retry"]
    FIX -->|Source changed| RE["Alex repair; new-head review and validation"]
    RE --> PASS
    CH -->|Jira / Azure checks passed| READY["Verified Ready for Staging transition; wait"]
    READY --> HM["Human merge and verified staging deployment"]
    HM --> ST["Riley: actual deployed-version staging checks"]
    ST -->|Accepted| JiraStaging["Staging verified; human release / closure remains separate"]
    CH -->|GitHub merge authorized and current checks green| MG["Harness guarded merge once"]
    MG --> CI["Watch actual merge Actions and configured release behavior"]
    CI -->|Verified required outcomes| END["Verify original issue and board closeout"]
    END --> NC["Natural notices, time/cost publication and safe owned cleanup"]
```

Jira delivery may retain a verified draft PR before QA under its existing stage route;
QA pass promotes/publishes that PR rather than creating a duplicate. A staging PR
can trigger checks, so PR-triggered checks are not required before the PR exists.
Ready for Staging is a waiting boundary, not permission to merge or deploy COS.
GitHub automatic merge is limited to configured authorization; it never grants
that authority to Jira/Azure work. A project's `policy.merge` is a ceiling above
that authorization: under `human` no merge is queued or dispatched, a merge
already queued blocks with "Project policy requires human merge", and a merge
already attempted is still settled by read-back. Release, package or downstream-runner success
must be observed from the relevant provider; a merge is not proof of release.

An adopted bot PR that GitHub reports as conflicting is recovered by its own bot, never by an
Office commit (`server/delivery/repairs/bot-redo/`). Observation only reads: it records the
conflicted head on the adoption and queues the merge stage. Under the merge claim the harness
asks the bot once per conflicted head, across delivery jobs and restarts. The request is
`@dependabot rebase`, or a check of Renovate's own rebase box on a Pin Courier PR. A box already checked is waited on. A PR with no single box is
a recorded producer prerequisite, because the Office cannot read Pin Courier's effective
configuration. Each request is an Effect with read-back and is never resent.

On a publishing project, an adopted Dependabot PR can use the same single
rebase request if GitHub reports a clean PR but the test merge still has an
older target parent. The harness proves target ancestry, checks both parents
and the merge ref, and requires passing head checks, the native tracker link
and the admitted issue owner. It repeats the proof before dispatch. Conflicts
and stale test merges share one request per head. The replacement must still
pass the ordinary checks and release verification.

When a verified Pin Courier rebase produces a replacement without the native issue link, merge
blocks immediately, even if the description still says `Closes`. The Office asks the next adoption
poll to recheck the PR and commits, editor, description, original tracker and native association
together. A blocked adoption must qualify again. Only a verified bot edit can trigger the guarded
link repair. The Office reads an uncertain PATCH back under its original intent and never repeats it.

For three minutes from the first missing-link observation on that replacement, the stop stays
visible but the Office defers moving the card to Block, posting a stop comment and asking for
help in Outbox. Polls, mixed provider reads, quota holds and restarts keep the same deadline.
Existing dispatched operations still get read back. A description that matches the Office's
saved body and writer can keep waiting under that deadline. Human edits and identity conflicts
surface immediately. Once
the deadline passes, the ordinary stopped-card and Outbox rules apply if the link is still missing.
If adoption has verified the link on the current qualified replacement, the missing-link stop no longer
asks for help, even after the deadline. Merge still waits for the ordinary replacement observation.
If that check fails at or after the original deadline, the Office shows the new failure and
uses the usual stopped-card and Outbox rules for that failure. A timeout cannot
revive an unsent move or comment for the missing link that GitHub already restored.
If the link drops again before that observation qualifies the replacement, the original deadline
still applies. A qualified replacement clears the wait. Its verified commits must end at the
observed head. If the delivery remains blocked at merge after that observation pass, the usual
stopped-card and Outbox rules apply. If an earlier Block move landed, its
normal guarded lane return can proceed without sending an obsolete stop comment. Settlement
retires matching unsent moves and comments and preserves dispatched changes for verification.
A later QA failure is a separate stop.

A distinct head on the same PR and branch settles the request once the original executor finishes,
when it passes the original qualifier and has its native issue link. This retires an unsent
preparation and preserves the original receipt and error for an uncertain request. Observation
can recover an earlier head's request from its saved intent even if the adoption lost the wait.
The replacement then goes through the ordinary current-head checks and guarded merge. A new
conflict on it is a new allowance. The reporting clocks are 24 hours from a Dependabot
request and 13 hours from Pin Courier's first observation. They only report, and observation goes on. A PR closed without merge
while its redo is open is one stop. The closer is named only when GitHub's close event identifies
the bot, and the tracking issue and cards are left for reconciliation. Nothing else merges or closes
on this path.

Rolling back to a release without this path needs active recoveries finished first, or the affected
work held or paused until a compatible reader reconciles it. The adoption's redo records and their
Effects are kept. The older reader looks up Effects only for the
current job, so a replacement job would not see its predecessor's request. It also treats a
verified request still awaiting its outcome as settled.

After a GitHub closeout the harness removes the candidate it owns: the worktree, the local branch
and the remote branch, the last through Effects (`server/delivery/candidate/remove-candidate.ts`).
It owns a candidate the job created, and one a completed maintenance run of the same project
created for the issue: that run's passed `draft-pr` step names the issue, the branch and the
Office's own worktree path for it (`server/delivery/candidate/maintenance-candidate.ts`). The remote
branch must be at the delivered head. A maintenance run's worktree and local branch may be at that
head or behind it, because a later repair happens in the job's private clone; anything ahead of it
or outside it, uncommitted work, or an open pull request from or into the branch preserves
everything. A cleanup recorded before a maintenance run's candidate counted is tried once more by
the poll. A branch the Office did not create is left alone.

The harness checks the linked worktree registration, branch, head, lock and local changes before
removal. It preserves cited evidence and unknown ignored files. Uncited generated dependency
and build directories, Husky's generated hooks and identical local input copies may be removed.
The harness unregisters only the inspected worktree and deletes a direct local ref only at the
observed commit. An assignment poll with current background authority retries confirmed disposals
by directory identity while the project is neither paused nor draining. It removes the empty `.office-removed`
and sibling `<repo>-worktrees` directories with nonrecursive directory removal. An unexpected
entry or an unconfirmed move stays for inspection.

GitHub delivery workers put disposable files and temporary screenshots in
`ticket-work/<job>/.office-scratch`. Final screenshots, QA reports and other evidence stay
outside that directory. After completion or cancellation, a regular poll considers up to 64 jobs
in rotation. Immediately before moving a directory it checks the job and head, current authority,
claims, workers, pending candidate cleanup and every reference to scratch on the job. A link in the
path or a changed directory preserves the files. A pause or drain prevents a new move.

The harness renames only the checked directory into the project’s private
`.office-scratch-removals` folder, outside the worker’s evidence directory. A later worker may
reuse the original path. A separate thread removes the moved directory, checking its filesystem
identity and unlinking nested links without following them. Polls and shutdown do not wait. At most
one removal runs per project and two across the service. A later poll can resume an interrupted
removal by job and directory identity, including after restart. The Office records removal only after
the thread succeeds and the moved directory is gone.

The remote branch is deleted through the provider API, not by a push, so the repository's pre-push
hook does not run on a delete. Deleting a merged branch a second time changes nothing more. When an attempted delete is still
unverified ten minutes later and the branch is read back at the delivered head with every guard
above passing, the attempt is recorded as not landed and the delete is sent once more under a fresh
intent (`server/delivery/harness/resend-not-landed.ts`). A second miss for the same branch is not
sent again and stays with a person. Board estimated cost is the only other write resent this way. A branch someone restored
at the same head within those ten minutes is indistinguishable from a delete that never landed and is
deleted; every commit on it is already merged.

A person moving a stopped job's card to Backlog retires the job
(`server/delivery/parking/retire-backlogged.ts`). The assignment poll applies this on every GitHub
project and in every mode, for each job the Office may act on: every job with background authority,
and under runtime-only triage the jobs triage or a person admitted. The job is kept while it has a
pull request, a live worker, a queued request, an active claim, an unverified board update or an
unsettled write. The Office first removes its own clean worktree. If the candidate was published
at its recorded head and has no PR, retirement keeps its remote branch and any matching local
branch for recovery. An unpublished local branch is removed only when Git proves its tip is in
the live target. The cleanup record names retained refs, and a fresh pickup uses a job-specific
name when a predecessor retains refs or has a scheduled retirement cleanup still pending.
Remote branch deletion requires verified closeout. A worker-created checkout stays in place.
On a project that is not hands-off,
a job picked up from Backlog, or started by a person with no recorded lane, may still sit in the
placement it was found in. It is retired only when the card's Status was set after the job began.
Under triage the card then rests in Backlog. The placement was used while the job was live, so only
a new placement (out of Backlog and back) is promoted again.

A person putting the card back in In review asks for a stopped candidate review to run again
(`server/delivery/parking/requeue-returned.ts`). The same poll applies this, in every mode, to a job
stopped at `review`. The decision needs only the completed assignment read (the issue list and the
board) and local job state, so the poll makes it once that read is complete, before triage, bot
adoption, alerts, discovery and Backlog retirement. A later step that fails still ends the poll and
records its error, and it no longer holds back a return the Office has already read. Only the
repair-assignment read-back (`server/maintenance/brain/repair-assignment-readback.ts`) reads GitHub
between that read and the decision. A read of its own that fails does not end the poll; a GitHub quota
hold it passes on would, and that poll requeues nothing. A failed assignment read requeues nothing
either, nor does a poll that a quota hold defers. The base-update return below is decided at the same
point.
In review is the lane the review's own board move expects, so the rerun finds the card where an
operator's requeue would. A move to Backlog follows the retirement rule above.
The card's Status must have been set after the recorded stop, so the lane it was already in does not
count, and a stop with no recorded time is left to an operator. A technical review the harness
declines and leaves blocked records its stop at the decision time
(`server/delivery/pipeline/technical-review/decline-stop.ts`), so a return can rerun it once the
cause is fixed. The rule itself skips a parked job,
which resumes from the pickup lane, a held job, and one with a live worker, a queued request or an
active claim. The existing candidate
review transition then refuses a review with an uncertain effect. One placement answers one stop.
No other stage is run again this way, apart from the base update below: a PR review can carry a saved
CI repair that publishes, and a stopped implementation starts fresh through Backlog and the pickup lane.

A person putting the card back in the lane it was stopped from asks for a hands-off published base
update whose one preflight read retry was spent to run again
(`server/delivery/attempts/requeue-spent-preflight.ts`). The card must be seen on the stopped card's
saved board item and Status field, in its saved source option, with its Status set after the stop,
after the Office's verified move to Block and after the job was last touched, and the stop comment
must already be posted. The stopped card must belong to the current stop, so a card still carrying an
earlier stop's comment does not count, and a placement matching the Office's own verified return
receipt is not a person's gesture. Only a stop proven to have sent nothing qualifies: a transient
stop of the spent `base-preflight` retry for this stage, head and candidate, whose proof is either a
stage read saved before any write or the bound retry's own failure before its stage ran. A settled issue-card
move on either proof, a saved result with an uncertain effect, a board update that is unverified or
read back off target, or an unsettled Effect refuses it, as do the skips above. The job is queued with
the human move recorded, so the Office's own return writes nothing and only releases the card. The
ordinary `update-base` stage then runs from its preflight under a new claim; nothing from the spent
retry is resent. The retry record stays spent: another pre-write failure stops for a person again,
and returning that stop's card resumes it the same way. One placement answers one stop.

When a person moves a stopped, unpublished draft back to Backlog, retirement can settle its original push
from the saved Git trace, process settlement and current repository and provider reads. The trace must
prove the hook rejected the exact push before updating the remote. The Office also verifies the clean
candidate at the recorded head and the absence of both the remote branch and prior PRs from or into it.
Missing evidence or another uncertain effect preserves the job. The Office records the dispatch as a
terminal rejection with its original error and capture. It checks the same candidate, capture, remote
branch and PR history again if local cleanup is deferred. The failed push stays on its original intent
even if the capture is lost or publication is entered again. Retirement removes only the local
candidate. Moving the issue to Ready after retirement starts a fresh job on the normal delivery path.

After staging QA passes on a project with production settings (the historical configuration uses branch `production`, pipeline
`prod-deploy`), the harness follows the ticket to production without a model
(`server/jira-azure/production/`). When the ticket's commit is on staging and not on production it makes
sure one staging-to-production pull request is open. It joins an existing PR or opens one
through Effects. Changing the lead ticket or using an equivalent organization URL preserves the original intent.
An uncertain creation requires a read-back of its saved PR ID, including a late ID from Azure, or a unique
Office reference across matching active and terminal PRs. Current tickets can join an active PR without
establishing authorship. The harness never resends an uncertain create. The harness never completes that pull request and never starts a
deploy. A ticket is recorded as in production when a passed `prod-deploy` run on the production
branch ran a commit that contains the ticket's commit; a squashed copy does not count. Nothing is
opened while another ticket of the Office is still in staging QA, because the pull request carries
everything on staging. A pull request someone abandoned is said once and not reopened. A fresh creation after
closure requires a different candidate revision. For a historical intent without saved members, a ticket must
also have entered production follow-through after the dispatch. A ticket is
followed for 30 days. The harness then keeps Jira in step, each move one effect that carries its comment and is read back
(`server/jira-azure/production/production-status.ts`). With the promotion pull request open, a parent in
Ready for Staging moves to Ready for Production. Once production is recorded, every sub-task that is
not Done moves to Done, whoever it is assigned to, and then the parent. The available moves are read
from Jira each time: one Jira does not offer, or whose screen needs a field other than the comment,
stops there and is said once, and a parent is never closed before its sub-tasks. Both steps act
only on a parent that is still the Office's and still in Ready for Staging or Ready for Production:
a status or owner a person set in between leaves the ticket and its sub-tasks alone. A sub-task
list that cannot be read whole closes nothing. A move that was sent and did not read back is never
sent again, one a person undid is not made again, and one stopped before sending is tried three times.
After the 30-day window, the Office can still verify a previously sent move from the current status
and the original Office comment.

A Jira/Azure draft pull request is expected on the accepted candidate. When the developer brings the
branch up to date with the target first, so the pull request opens on a head that contains the
accepted candidate, the harness verifies that with git, records the pull request and sends the new
head back to the developer to confirm. The confirming pass spends no repair attempt and posts no Dev
update, because the move is not a finding, and it must report the moved head or a commit that
contains it. The confirmed head then takes the review the approach selects. A head QA had already
tested is retested; a head that moved before any QA goes on to the validation the approach selected.
It is published without drafting again. A stopped ticket whose recorded draft result is in this
shape takes the same route on resume without running the stage again. A head that does not contain
the accepted candidate is still refused (`server/jira-azure/draft-pr-moved-head.ts`,
`server/jira-azure/confirm-moved-head.ts`, `server/jira-azure/resume-moved-head.ts`).

A change made to a Jira/Azure candidate that already passed the verification the approach selects
is verified at its own scope. A passing repair that starts from such a candidate, and whose commit
git shows contains it, may state the review, validation and checks its own change needs, with a
reason. What it states is never the ticket's approach: the harness applies it to this change only
and keeps the ticket's own approach to return to. The reviewer and QA are told the verified commit
and the scope and can widen it through a route change before executing; nothing else a stage
states replaces a scope in force. A retest of a scoped change owes a disposition for findings not
yet verified and for those the repair was sent to fix. A stated approach that raises review or
validation above the ticket's is a lasting decision under the ticket-wide rule, and a scope that
cannot be shown to sit on the verified candidate is ignored. A scope describes one change, from the
verified commit to the current head, and holds while that change is the same: a later repair that
commits nothing keeps it (git must show the worktree still on that commit), and one that changes the
commit keeps a scope only by stating one for the whole change; a restated scope keeps review and
validation at least at the scope in force. The scope ends when the change is published, when a
repair changes it again without a new scope, or when its repair attempts are exhausted and a revised
approach is assessed; the ticket's own approach then applies again and the return is recorded as a
decision. A ticket whose review once failed keeps at least a focused review
on the change, because publication requires a passing review on the current head. A candidate is
not verified while its latest review or QA result failed, whatever the approach selects, and a
repair on such a candidate keeps the ticket-wide rule: a reduction with work unresolved is refused
(`server/jira-azure/change-scope.ts`, `server/jira-azure/change-scope-note.ts`).

The same scope applies after a QA run that failed. The harness reads QA's own failed report for
this ticket, stage and validation level on the candidate the repair starts from, held to the report
and evidence a pass at that level needs: a required check is carried when every case that refers to
it passed with evidence saved in the ticket's run on that commit,
and every other required check is owed. A repair whose review stands may then state a scope; the
harness adds every owed check, keeps validation at least at the ticket's level and keeps a review
where the ticket has one, so a failed case cannot be scoped away, and records the carried checks
with the commit they passed on. Owed checks stay in every scope restated on a later commit and
through a route change (`server/jira-azure/reroute-under-scope.ts`), and while checks are owed whatever the
repair states is a scope; one that would exceed twelve checks is not applied. A required check the
scoped retest reported and did not pass is owed from then on, including one that had been carried. QA is told which checks are carried and widens the scope before executing if the change
touches one, and the QA comment on the ticket says how many checks were carried and from which
build. Nothing is carried by assertion, across a commit that does not contain the one it passed on,
or from a run that stopped in setup (`server/jira-azure/qa/carried-checks.ts`).

Office QA judges what can be observed at its own stage. A check that only a later stage can observe
(a hosted build that runs only once the pull request is opened or published, or publication itself)
is covered for the part observable now and named for the owner of that stage; it is not failed,
blocked or raised as a finding. A required check with no part observable now is taken out through
a route change before QA executes, not given an invented case. An earlier finding that records only
that such a gate has not run yet is settled with that reason. A gate that has run and failed, or is
running now, is reported as observed
(`server/qa/later-stage-gates.ts`).

A Jira/Azure review's findings must agree with its verdict: the gate refuses a review that leaves
any finding open, and only a failed review goes back to the developer. A reviewer names a later
stage's gate in the summary instead of holding it as an open finding, settles an earlier finding
that only says such a gate has not run yet, and returns failed for a finding that needs source
work, including a pull request that now conflicts with its target branch
(`server/jira-azure/prompts/review-findings-rule.ts`).

Sam's GitHub readiness review does not run on a PR that GitHub already reports as not
reviewable. A draft PR and running current-head checks wait without a model run, and the
review queues once when the PR is ready and its checks finish. A conflict on a head the team
already reviewed is refreshed by the harness (Alex merges the current target into the same
branch) without Sam assessing the conflict first; a conflict on an unreviewed head still goes
to Sam. An earlier repair that has finished (no finding still pending) does not change this:
a later conflict on the same pull request is refreshed the same way. A conflict repair, by
either route, leaves a hands-off job on harness delivery: the harness publishes the repaired
head, Sam reviews it and the guarded merge follows.

A conflict that develops after the readiness review stopped (`blocked` or `interrupted` at
`lead-pr`, for a reason other than the conflict) is refreshed the same way
(`server/delivery/repairs/refresh-stopped-conflicts.ts`).

- **Trigger.** The sweep reads GitHub when a cached open, non-draft PR row matches the job's exact
  head and target, the local refresh rules admit it, and the row reports `mergeable: false` for
  a stopped readiness review or `mergeable: true` for an Office-created npm publisher blocked at
  readiness or merge on the [test-merge mismatch](#publisher-readiness-after-the-target-advances).
  The live PR must still be open, unmerged and non-draft on the same SHA and branch, with its native
  issue link. The sweep confirms the conflict or proves the stale test merge and rechecks eligibility
  before queueing.
- **Eligible head.** At readiness, the head must be one the team reviewed or an accepted refresh head.
  At merge, a stale publisher head needs a passing team or readiness review for that head.
- **Budget.** The reviewed PR can refresh up to three times. An unpublished source repair costs no refresh
  when its typed request, writer result and next review agree on the candidate and named findings,
  and the first publication has a verified harness receipt for this PR. All other saved base updates
  count toward the limit.
- **Exclusions.** Any of these keeps the job out, before and after the read: a park, holds,
  pause or drain, prerequisites, a metadata repair bound to the head, an unfinished CI repair,
  a stop that needs its own reconciliation (`uncertain-effect`,
  `authority` or `source-closed`), a repair wait, an active claim, worker or recovery request,
  an unverified board move, an uncertain or unverified receipt (including a `lead-pr` read
  receipt), or any unsettled write.
- **Recheck after the read.** The job must still be the same, unchanged record.

**Operator recovery after three updates.** Only for an Office-created publisher PR
with a proven stale test merge, an operator may submit `reconcile-base-update` with
the exact project, issue key, published `head` and
`publisherBase: { approved: true, job, episode, pr, target, testMerge }`. The saved
request binds one stopped job and published commit. Resubmitting the identical
selection requeues a blocked or interrupted request while the qualifying evidence
still holds, after its claim retires and before a decision is recorded. A decided
request returns its saved status. A missing checkout can be repopulated only at its
original registered path from its clean published index. A collision or partial
restore stops for inspection. Ownership and account quota waits before the worker
starts can preserve the decision and its verified board move. Other refusals after
the decision require manual intervention. The writer must merge the selected target
into the published head. Full technical review, independent QA and fresh readiness
are required. The automatic limit stays at three.

The refresh clears the stale stop and supersedes the stopped review, whose verdict stays in the
saved steps. Preparation and a fresh readiness review on the repaired head then decide again on
whatever stopped it. A parked job's conflict is refreshed when the park resumes, through the
fresh review start. Only the records of a real legacy
recovery keep a job on the older model-performed contracts, including the conflict step an
initial draft conflict recovery wrote for the worker it adopted. The review is told who merges on the project: the Office's project policy and its
merge switch decide that, not a repository document, so a line in a repository's `AGENTS.md` about
agents stopping before a merge is not a blocker (`server/delivery/readiness/merge-authority-note.ts`).
With the switch off, on a project that is not hands-off, it is told that a person merges or Joe
enables the switch, and that the switch being off is not a readiness blocker; it names no exact-head
approval, which can only follow an earlier approval of another head. On a
hands-off project the review also gives any acceptance the repository reserves for a maintainer
before merge, such as of a reviewed source observation, on the cited evidence; a configured hold or
a required approval on the pull request still binds
(`server/delivery/readiness/delegated-acceptance-note.ts`).

For drafts published by the older CMS maintenance workflow, the harness still verifies the
historical run, issue, and reviewed head before marking the draft ready. Existing recovery
jobs retain their own evidence and merge authority.

### When a workflow changes during merge verification

To distinguish duplicate Actions checks, the Office reads individual run attempts and then
lists the workflow runs. If the same attempt goes from queued to running or finishes between
reads, the Office discards that selection. Before any merge attempt, the merge observer
checks the reviewed head again on its next pass. Only fresh, consistent results can release
the merge. A failure follows normal failure handling. Conflicting final results, backward
transitions and changes to run identity still stop verification. A recheck never resends a merge.

For a retry, GitHub can date the individual attempt at its own start while the workflow
listing keeps the original creation time. The Office checks the listing against the first
attempt in the same workflow and pull request, then compares the retry with the start time
reported by both reads. The two-second clock tolerance stays the same. Missing or
contradictory evidence stops selection.

### Waiting for npm releases

The optional GitHub project setting `policy.npmPublisher` is `push` when pushes trigger Release and `quality` when a successful Quality run triggers it. Configure the latter only after the release workflow names its triggering run, attempt and SHA. Leave this setting absent for other projects.

Before an Office merge and during final preflight, the harness checks the current target and its Release runs. It waits through active publication. A semantic-release commit can use its parent's successful workflow when the published GitHub Release and tag identify that exact commit. Missing trigger evidence on a new commit gets a fifteen-minute window. Morgan investigates older gaps and incomplete reads. The normal merge observer checks again. This operation cannot publish a package or certify npm contents, and all prior merge approvals and Effect checks still apply.

### Publisher readiness after the target advances

GitHub sometimes records an older base on an open PR while its clean test merge already uses a newer branch tip. For npm publishers the Office keeps the recorded base and independently proves the current target for Lead review. It checks the exact same-repository PR, branch and candidate, a strict advance from the recorded base, the live test merge ref and its two ordered parents, then reads the PR and target again. A different target or test merge invalidates the saved review. The next Lead sees both commits, the candidate and a fresh read-only result from the publisher coverage check. A wait or incomplete read keeps coverage unresolved for the review. Release coverage must pass for that verified tip. The merge preflight repeats the proof before dispatch. Conflicts, unpublished drafts, changed ownership, attempted writes and unresolved evidence keep their existing safeguards.

A clean test merge can itself be old. For an npm publisher, Office may request
a refresh only if its live merge ref still points to a two-parent commit with
the exact candidate second and a proven ancestor of the target first. That
ancestor must equal or descend from the recorded base. Office rechecks the
same PR and target. This evidence cannot satisfy release or merge checks.

- An Office-created PR blocked at readiness or merge for this mismatch may spend one
  of the existing base updates on its reviewed branch. The original verdict
  stays in the steps. Alex updates and tests the branch and Sam reviews again.
- An adopted Pin Courier PR with settled tracker edits and passing head checks
  uses the same bot-owned rebase control and per-head allowance as a conflict.
  The merge claim checks the stale evidence again before dispatch. Office never
  pushes to that branch. The replacement must qualify and pass ordinary checks.
- Ambiguous history, changed identities, holds and unresolved writes remain
  blockers. No new automatic retry or merge permission is granted.


### Release-marker check

CMS release analysis drops every commit whose message contains `[skip release]`, so a marked commit
that changes what the npm package ships is never released (#617). A hands-off GitHub project that opts
in with `policy.releaseMarkerCheck` refuses to publish one. The opt-in defaults on for
`cms-field-vocabulary` only, an explicit `false` turns it off, and every other project is off;
accessibility-standards has the same release wiring and needs its own opt-in decision. Settings shows
the effective value. The modules are in `server/delivery/publication/`.

**Where it runs.** Both ordinary push routes in `pushOnce` run the check before a fresh `git-push`
Effect or a saved `prepared` one: the initial create and the descendant push to an existing PR. On
create, the existing remote probe reads the candidate and target refs in one `ls-remote`, each parsed
by its full name. On a descendant push, the existing PR read supplies the target and published SHAs,
and both of its repositories must be this one. A push already sent is only read back under its
original writer, and a verified receipt is honoured; neither is classified again.

**The fast exit.** Apart from that fetch of a missing tip (below), and before any other provider
request, a local walk reads every commit the push could
introduce: all parents, the full message, original objects only (no replacement refs, grafts or lazy
fetch). The walk excludes only what is already established: the published tip, and the recorded
candidate base once it is proven reachable from the observed target. With no recorded base the walk
widens. It then narrows locally with the observed target and published tip, so a marker that a
merge from the target brought in is not introduced. If this local range is unmarked, the check ends without packing or another
provider read. The Office merges through the provider, so the target can move on the remote
without this clone seeing it: an observed target or published tip that is a full SHA missing locally
is first fetched by that exact commit from `origin` (no tags or submodules, no ref or `FETCH_HEAD`
written; a failed fetch is ignored), and so is each live tip the check later binds
(`fetch-missing-tips.ts`). The walk itself never fetches. If it cannot decide (the target object is still missing, the target branch is
absent, or a shallow history cuts the walk short), the push stops as incomplete coverage before
anything is packed.

**Classifying a marked commit.** For an introduced marker the check binds both live refs (create
reuses its probe). Both must match the observation unless the existing PR base advance is proven
as described below. For any marker still introduced, the check reads the release wiring as data at
the verified target, never the candidate: `.releaserc.cjs` must select the local analyzer, which must
apply the filter it imports from `./release-commits.cjs` to `context.commits`, and the filter must drop
the literal marker from the full message. The analyzer may return the filtered call directly. For the
form that awaits the result, optionally records the head, result and commit count in
`RELEASE_ANALYSIS` and returns that same result, all three source digests must match the reviewed
configuration, analyzer and filter in `release-wiring.ts`. Even formatting changes to this form need
review. The Office never runs the target analyzer. Recognizing it still requires the package checks
below. Any other wiring, including a marker mentioned only in a
README, is indeterminate. Each marked commit is compared with its first parent on its own, so a later
revert never clears it. Each needed revision is exported through its own Git index into
`ticket-work/<job>/release-marker/`, verified against its tree (`export-ignore` files included), and
packed once with the Office's own npm (11.9.0 or 11.12.1, beside the service's Node):
`npm pack --dry-run --json --ignore-scripts --offline`, with a private cache and config and no
workspaces. The scratch folder is removed on every exit. Lifecycle scripts never run and nothing is
installed. A wrong npm version, a malformed inventory, workspace members or bundled dependencies are
indeterminate; CMS's settings-only `pnpm-workspace.yaml` is accepted.

A commit changes the package if it adds or removes an inventory path, or if it changes a path that
ships on either side, the manifest, a file npm always ships, an ignore file, or a build input. After
those checks a path is allowed only if both inventories exclude it and it lies under a reviewed
prefix. This is the Office's reviewed assumption about CMS (`release-marker-paths.ts`): `wiki/` and
`scripts/wiki/` (graph data included) feed no CMS producer, while `src/`, `sources/profiles/` and
`scripts/build-catalog.mjs` feed the build. Any other path is indeterminate. If a CMS producer starts
consuming a listed prefix, the list needs an Office policy review first.

**Rechecking an unpublished refusal.** An operator can submit `reconcile-implementation`
for the exact project and issue, using the original worker ID as `head` and
`markerReview: { job, episode, commit, target }`. The request binds one completed
Claude implementation, its claim, saved inputs and artifacts, and the original Block
receipt. Office checks issue history from the original delivery claim and checks ownership,
the local checkout, remote refs and PR history around the ordinary marker check. An observed
remote candidate branch keeps the original blocked even if the branch later disappears.
Unclassified paths, changed evidence or a moved card leave the job stopped. The request records
the refusal. Duplicate live or successful requests coalesce. After an inconclusive read, an
operator can request another read once the claim retires, with the original evidence unchanged.
Adoption requires completion-time evidence for the checks, required comparison files and any
canonical PR proposal. The captured review inputs must match those original bytes. Historical
results without a completion-time evidence digest can receive a classification only. Only an allowed marked range advances to full review and
independent QA. This never replays the writer, removes the marker or approves release.

**Stops.** A refusal is a typed `release-marker` stop with its evidence: whether the change is proven
or indeterminate, the commits, changed paths, inventory paths, and the coverage or tool diagnostic.
Every owner writes it `blocked`, a request that owns the work records it too, and it counts as
`needs-decision`. A draft retry takes only one: an indeterminate refusal with no commit, path or
correction whose diagnostic is that an observed remote tip was not in this repository
(`retryable-marker-stop.ts`). It spends the ordinary counted draft retries; a stop saved before the
fetch existed is taken too. While any queued retry's stopped card is still leaving Block, the
planner leaves the retry until the card is back; claim entry decides it again. Every other refusal
waits for a person. A refusal before admission creates no push intent.
An admitted marked push repeats its check of the live refs, the checkout and the job's authority before
the intent exists and again in preflight. Movement found first in preflight leaves one rejected,
undispatched intent.

**Revalidating a refused repair diagnosis.** On a hands-off GitHub project, Sam names the
findings Alex must repair. Sam’s diagnosis may also retain advisories for the next review.
The diagnosis uses the same selection rule as the original repair.

For an unpublished candidate stopped by the older all-findings check, Morgan can submit
`reconcile-review` through `POST /api/commands?project=<project>`, with the ticket `key`
and the original diagnosis worker ID in `head`. The read-back binds the preceding review,
both workers’ assignments and completed results, the retained diagnostics, all findings,
the clean local head, the live target and issue owner. Earlier stops did not save the digest
of the human inputs. One fresh read-only Sam assessment checks today’s inputs and evidence
against the original diagnosis. The harness records the reservation before dispatch. A
repeat request can read back that same completed assessment after a restart. An incomplete
or declined assessment, a changed input or an uncertain delivery write keeps the job held.

A confirmed assessment admits the existing bounded revised repair for Alex. The prior
attempts and the advisories remain recorded. The ordinary stopped-card handler returns
the card when the Office still owns its move. Sam’s later source review remains required.

**An existing PR can still show an older base.** CMS PR 192 retained its opening base after
the candidate merged current main. For an open PR with both refs bound to the configured repository,
the marker check can use the live target if the published branch head still matches. Local original
Git objects must prove the saved base is an ancestor of the live target and both live tips are ancestors
of the candidate. The check excludes those tips and applies the usual package checks to each remaining
marked commit. Even an empty or unmarked result from this reconciliation binds both live refs and the
checkout before intent and again in preflight. An unproven advance or a changed published head stops
the push. Prior stopped jobs retain their existing recovery requirements.

A draft that stops on a stale target after three base updates is finished by hand.

**CI completion and disagreement.** For a new writable PM diagnosis the Office
saves the structured result after the worker returns. It creates the checkpoint
once at the assigned session path. The work record seals the receipt for the
assignment, session, input files, result and completed execution. A pre-existing
file, a changed file or matching bytes from an older worker cannot stand in for
this receipt. Older assignments that never used a checkpoint still require the
full independent audit.

On a recheck the Office compares the original independent reviews in the
project store with each completed reader's evidence. It retains the separate
verdicts, including disagreements. Closeout after a merged repair also imports
and compares available historical audits when the original diagnosis has no
saved no-write proof. If reviewers disagree, inspect both original
reader sessions and the disputed call and result in the original worker session.
Leave the delivery stopped until new evidence accounts for the difference.
Another favorable review cannot settle a disagreement. Never reconstruct a
receipt, rerun CI or repeat a write to clear this stop.

**Log evidence for a new post-merge CI diagnosis.** When the Office can identify one
failed push run and attempt on the merged commit, it reserves a diagnostic read on the
owning job. GitHub CLI reads that attempt’s log archive. The Office process writes
the response into the job’s private diagnostic directory. The job’s
`ciDiagnosticInput` identifies the invocation. Under the project data directory,
`ticket-work/<job>/workflow-log-<invocation>/` holds `attempt-logs.zip` and the
metadata receipt `receipt.json`. The PM receives bounded log excerpts from that archive
for the covered attempt.

The receipt identifies the reader, the Office writer, the invocation and the observed
file. A verified receipt shows which bytes the Office wrote and read back. Sole
authorship stays undetermined. The supported GitHub CLI version and its executable
location must remain verifiable through both launches. A replaceable installation,
unavailable permission evidence, a pre-existing destination, changed configuration,
failed or partial output, or conflicting file observations leave a gap.
The receipt contains metadata only. An unobserved shell write to a CLI cache stays unknown.
An opaque worker call still needs its independent audit and provider read-back. A
read-only label on that call cannot clear the job’s no-write check.

For a retained version 1 executable refusal, the read-back can establish that the
Office capture stopped before either GitHub CLI launch. The private receipt must
match its saved reference, record initial absence and contain neither executable
nor writer evidence. The archive must still be absent. Recovery gives this fact
to the PM separately from the original worker's effects and the workflow failure
cause. The executable refusal remains a log gap.

For an ordinary merged ticket, the same refusal can accompany a verified retry.
The Office checks the original PM assignment, completed native call and result
pairs, independent no-write audit, empty mutation receipts and settled effects.
It reads the failed push attempt and its successful next attempt on the same run,
checks the merged PR and compares complete green merge inventories twice.
Quality requires a read-only workflow at that commit and no downstream
Quality-triggered publisher. Literal shell tests retain their existing checks.
A script can also qualify when Quality is the only workflow, runs on push on
a hosted Ubuntu runner and the default branch still points to the merge.
The Office verifies the pinned checkout with credentials disabled, followed
by one `bash --noprofile --norc -- scripts/<name>.sh` step. It reads the
Git blobs without executing the script. Only `set -eu` followed by at most
32 literal `test -f`, `test -s` or `test -r` checks on regular files qualifies.
The saved proof names the merge tree, script and every input blob. Closeout
checks them again along with the current workflow and run inventories.
If the script installs packages, invokes other tools, uses credentials or
has possible downstream listeners, leave the ticket blocked for an independent
check of those effects. A green rerun alone cannot settle them.

A Graphify retry requires
one map-only PR from the publication step with matching parents and landed tree.
The saved proof keeps the failure and audit together. The Office rechecks it
on reuse and before closeout writes. A failed original attempt without a retry
keeps its existing read-only PM investigation.
Only normal closeout is queued. No workflow, repair issue or publication is dispatched.
Ambiguous evidence stays blocked. Successor publication keeps its own checks.

After an interruption, the recovery owner can inspect the local evidence. The first PM
dispatch requires current delivery authority, the same job and attempt, and an unspent
PM marker. A pause or a competing claim during the read leaves the evidence with its
owner. Re-entry checks the saved result and current run identity before using it.

**Auditing a stopped workflow recovery.** Avery can post this command to the loopback
`/api/commands?project=accessibility-standards` route after guarded activation:

```json
{
  "action": "audit-stopped-workflow",
  "key": "GH-39",
  "workflowAudit": {
    "job": "<original-job-uuid>",
    "stopAt": "<exact-utc-stop-timestamp>",
    "runId": 46347775605,
    "originalAttempt": 1,
    "comparisonAttempt": 2
  }
}
```

The command binds the stopped job and its retained issue-to-PR and original diagnosis
evidence, then reads the merged pull and each named workflow attempt. It records the
event SHA separately from the checkout observed by the supported Graphify job. A missing
original checkout stays unavailable even when the comparison logs show a later successful
checkout. The command inventories the exact attempt's log archive and compares the local
cache only when retained CLI and root evidence binds the expected cache file to that
attempt. A verified empty archive records its actual inventory. The original effect
remains uncertain until Avery decides the established recovery path. Repeated observations
keep older receipts and reuse identical evidence. The audit changes only its local receipt
list. Existing jobs, board state, original receipts and recovery ownership are preserved.

### Review citations of settled operations

A blocked `lead-pr` assessment after an accepted base update can cite an older
operation as uncertain. Morgan can request a fresh independent review when the
sealed read-only result has just one unverified receipt and its fields match one
of these records.

- For a worker refusal, `id` is the IT evidence reference `worker:<original worker ID>`,
  `action` is `github-update-base` and `target` is the exact investigation ID. The
  receipt must be uncertain. Wait for IT to [confirm the approved refusal](./it-investigations.md#approved-refusal-before-a-writer-used-tools)
  on this job. The harness rereads the original assignment, completed claim, provider
  refusal and native transcript before accepting the citation.
- For a board miss, `id` is the exact Effect ID or its IT reference `effect:<Effect ID>`,
  `action` is `github-project-status` and `target` is the Effect's original target.
  Check that the dispatched Effect remains rejected with its confirmed miss time.
  Its saved board preflight, completed `reconcile-base-update` request, reader and
  writer claims, original subject and accepted head must all agree.

Submit `POST /api/commands?project=<project>` with the existing fields
`{"action":"reconcile-review","key":"GH-<issue>","head":"<reviewer worker ID>"}`.
Use the latest **reviewer's** worker ID in `head`. The writer ID and commit SHA cannot
select this recovery. Check the returned request ID for completion. Missing or
ambiguous references stay blocked. Never edit a saved result to make it qualify.

The claimed request checks the reviewer's original read-only assignment and sealed
execution, fresh clear issue and PR ownership, open assigned issue, current comments,
human inputs, unique linked PR, unchanged head, configured target branch, clean
checkout, settled writes and any Office-owned stop. The target tip, recorded PR base
and PR metadata can differ from the stopped review. After refreshing ownership, the
harness repeats the current candidate and provider checks and requires matching
observations. It verifies local evidence again before queueing. A changed transcript,
unrelated receipt, stale settlement or competing owner keeps the stop in place.

On success, the blocked `lead-pr` step retains the entire original result under
`reviewCitation.original`, along with the stop, reviewer, request, evidence binding
and settlement. The active history keeps the blocked assessment so PR preparation
still requires a fresh Lead verdict before merge. Repeating the request returns its saved
disposition. The normal scheduler handles any stopped card and the fresh independent
review. The reconciliation sends no write, reruns no writer and grants no merge.

### Office model assignments

For new work, Alex uses Claude Opus 5.6 at high effort. Avery and Sam use
GPT-6.3 Astra at xhigh. Casey, Riley and Ellis use GPT-6.3 Astra at high.
Morgan and Harper use GPT-6.2 Sol at high. Explicit Codex role settings
take precedence. Retained QA Team work keeps its separate lead policy.
Historical runs retain the settings recorded at the time.

### Claude subscription quota

A first-party Claude developer run can report that its subscription has reached a usage limit.
The Office checks the terminal API error and the corresponding native session, including the
subscription member, organization, requested model and rejected quota window. It records an
opaque account identifier and the provider's reset in the Office control store. Projects using
that subscription share the wait across restarts. A missing reliable reset gives the account a
15-minute cooldown. An authentication failure, a warning or a generic 429 keeps its own handling.

An operator can select the Codex model and effort for ordinary hands-off GitHub developer
stages in the local configuration. Each stage needs its own entry.
For a site already using GPT-6.2 Sol as Alex’s
fallback, set only the effort on the existing implementation and base update
entries in `office-config.json` to `xhigh` before the next idle restart. Leave
absent routes disabled. The example shows both eligible stages.

```json
{
  "delivery": {
    "quotaRoutes": [
      { "stage": "implement", "role": "developer", "provider": "codex", "model": "gpt-6.2-sol", "effort": "xhigh" },
      { "stage": "update-base", "role": "developer", "provider": "codex", "model": "gpt-6.2-sol", "effort": "xhigh" }
    ]
  }
}
```

During an active hold, eligible work keeps its original job and scheduler claim. The worker
runs in the verified candidate checkout with one private check-output directory. Its assignment
records the original refusal and the requested settings. Acceptance checks the native response,
actual writer model and effort, and exact-head artifacts. A verified approval reviewer stays
in the account's usage evidence. Technical and PR reviews keep their own roles and sessions.
Work without a qualified route reports a provider wait.

A refusal can follow partial work. Morgan keeps that attempt's original uncertainty and checks
the stopped worker, saved results, candidate, issue ownership, native PR links and subject
Effects. A verified linked PR continues on the same job through ordinary PR preparation and
independent review. For an eligible unpublished candidate, the existing restart path owns
salvage and the remaining attempt budget. Incomplete evidence stays available for recovery.
The harness owns publication and the originating Effects own write read-back.

If a completed quota writer stopped before recording its settings, use the original worker ID as
`head` on `reconcile-implementation` or `reconcile-base-update`. The claimed recovery checks the
retired assignment, native usage, quota observation, exact result and check files, Effects, current
ownership and clean candidate. It restores a missing receipt and the sealed step together. An
implementation goes to independent technical review. A published conflict update stays subject to
the original PR and current base checks. No writer reruns. Conflicting or partial receipts stay held.

The quota writer runs under the original scheduler claim in the job's clean private
candidate. Each worker receives one fresh private check-output directory under its
ticket. The recorded result binds the output files to its worker and
exact head; a PR read keeps the head of the pull request it read, and a check file
from an earlier commit is left out of the seal. A bound implementation worker that stops before editing because an existing PR
covers the work saves the PR read under its own filename and cites it as `pr-read`.
The Office retains the file with the worker's blocked result and local candidate SHA.
An implementation proposal uses `pr` and the private `pr.json` path.
Publication reads the verified proposal for that accepted head and preserves
prior proposals. A step that carries a sealed proposal without its verified quota
implementation stops the pull request from being created; the ordinary `pr.json`
and the Office's own body are never used in its place. A base update rechecks its
open PR, published branch and accepted head before Office advances the local candidate.

The
process uses the ordinary Codex workspace-write approval preset and closes
desktop tools, nested agents, plugins, hooks and configured MCP servers for that
assignment. The harness keeps publication and board authority. The binding
preserves prior attempts, salvage refs and verified effects.

If the bound input changes, the provider refuses, or the process returns an
incomplete turn, Office holds the assignment. A read-only release-marker
correction and a returned prerequisite require their own disposition.
A completed worker can still be verified from its original
receipts after restart.

`delivery.writerRoutes`, which bound four named jobs to Codex, is retired. No job is
routed by it. The Office accepts the key and ignores it, so an older local
configuration still starts; removing it is optional.

**Returning a writer's result.** When an ordinary, unpublished implement result introduces a proven
package change in the writer's own clean, linear, unsigned suffix of 1 to 100 commits, the developer
gets it back. The prior accepted head, approach and gates are kept, the original result is kept as a
`release-marker-return` step, and `implement` is queued. A job gets at most two returns, across
reloads (`TicketJob.releaseMarkerReturns`). A replay of the same work spends nothing, and a third proven
refusal blocks with the commit and paths. A marked package change in a foreign prefix, a published
suffix, signed or incompatible history, movement, or incomplete proof is a typed stop with no return.

**The messages-only correction.** The returned job runs a read-only developer at `github-implement`,
on its delivery claim, with a messages-only schema: replacement messages for the refused SHAs.
The harness owns every Git command. It checks the claim, the refused checkout and its publication,
the human inputs and the proposal (at least one message, each SHA refused, unique, non-blank,
no NUL). A nonpassing result, an uncertain receipt or requested prerequisites stop here. It proves the
original objects byte for byte from the saved boundary. Unchanged messages write nothing and are
classified again as they are. Changed ones go through the existing `rewordCommits`, and its objects
are verified independently: trees, parents, every other header byte, the approved messages, and the
untouched ones. The result is classified from the original boundary and the full mapping is saved and
bound to the return. The guards are checked again after the last checkout read, and the branch
moves once by `update-ref <branch> <new> <refused>`. A lost compare-and-swap keeps the mapping and reports the
competing tip, with no second write. A tip still carrying a package change spends the next return on
its mapped SHAs. An allowed tip gets a harness `checks` artifact for the new SHA: history-sensitive
scripts (range `lint:commit`, `release:preflight`) run fresh, and content checks carry forward on equal
trees. Only checks whose result follows from equal trees carry forward. If the retained approach
requires a check that depends on commit history and the harness cannot run it fresh (CMS's
`release:dry`, named directly or reached through another script), the correction stops typed rather
than credit the refused SHA's result. The tip is then accepted through the ordinary implement gates,
the job-wide unresolved-worker guard included, once the checkout is read on the refused branch at the
mapped SHA. Review, QA and publication run on the adopted SHA with their own fresh evidence.

**Interruption.** A correction interrupted after dispatch, in the step or by a service exit, is blocked
with an interrupted-correction stop. The pending record, prior head, return count and checkout are
kept. After startup, before dispatch, a read-only look at the checkout records which tip is checked
out, or that it could not be read. Nothing is redispatched, salvaged, reset or pushed, and a writer
restart skips the job. A return whose correction has not started still gets its first dispatch.

**Other adoption paths.** `update-base`, scope repair, a continuation, a saved-prerequisite handoff and
implementation recovery run the same check, stop-only, before they adopt a head. They spend no return.
A saved-prerequisite handoff also declines a job with a pending correction. Heads accepted earlier
still go through `pushOnce` when they are published.

**Not covered.** The CI commit-message repair pushes with force-with-lease
(`server/delivery/repairs/ci-publication.ts:78`) and does not run this check, so a rewording there
could add the marker to a commit that changes shipped files. Dependency-bot pushes are outside it
too, and so are the existing operator actions and holds on CMS PRs 192 and 196. Rolling back to a
release without the check makes a job with a pending return an ordinary queued implement job; hold
such jobs before a rollback.

## Recovery and human involvement — shared across roles

The owning project keeps each blocked ticket in its queue. Harper follows up with Morgan
and records verified outcomes for future lessons. Only the relevant harness operation,
with its own evidence and ownership checks, can resume a delivery or reconcile a write.
See [the incident ledger](#incident-ledger) for repair waits and resume decisions.

### Checking a follow-up without a report

The native GitHub follow-up keeps its existing operator and approval boundaries.
The worker log records each command and its result independently of the final
report. On failure the Office binds the log digest from worker accounting to the
original project, claim, assignment, worker and session. It saves the tool and
payload digests and any independently identifiable GitHub object on that run.
A historical run needs the same evidence before the Office can recover the
inventory. Private command text and provider output stay out of the projection.

Morgan's [original run check](operations.md#check-an-unfinished-github-follow-up)
requires a stopped worker and a current scheduler claim. It reads only the exact
GitHub objects supported by the original commands and receipts. A comment must
match its issue, author, text and creation time without edits. A board observation
must match the recorded project, issue, card, Status field, option and revision.
A failed observation leaves that change unconfirmed while the other objects can
still be checked. Changed local evidence invalidates the observation. Missing
receipts, conflicting identities and other tool calls remain unresolved.

The check records observations separately from accepted steps. It never runs the
saved command or a model, submits a replacement write, settles a separate Effect,
accepts the missing report, advances a checkpoint or changes the original failure.
Follow-ups with an accepted report keep their existing recovery route.

After a later CMS run rechecks the sources, the coordinator assigns one original
run check at a time for superseded missing reports. A checked history or missing
legacy archive stays visible under Watching with the original failure. Other tool
calls, unconfirmed writes or conflicting saved evidence still need a decision.

### Inspecting one stopped delivery after an external closure

For a local explanation, send `explain-closed-job` with the exact issue
`key` to `POST /api/commands?project=<project>`. It lists local reasons
that hold automatic retirement and the explicit decision separately.
For example, a queued stopped-card request can coexist with an incomplete
writer. A published park holds the automatic observer even when the explicit
decision can acknowledge it. An empty list grants no authority. The explanation
does not refresh planning ownership, verify closure, or issue a confirmation.

Use the local operator command endpoint `POST /api/commands?project=<project>`
with `action` set to `inspect-closed-job` and the exact issue `key`.
The preview omits the issue URL so its output cannot introduce that link into
current-turn ownership checks. The confirmation proof and receipt keep the URL.
For the latest inventory use `GET /api/sessions?project=<project>&ticket=<key>&diagnostics=1`.
It shows scan times, match reasons and any unaccounted Codex process IDs from
a fresh scan. Verify process identity separately. A match or incomplete inventory
still protects the ticket. This view never exempts the inspecting session.

Check the returned key, issue node ID, closure time, reason, stage, park, card and
head against the original decision. Check the checkout for unique work.
An issue closed as not planned requires its own explicit retirement decision.

To accept that single disposition, use the same project and key with
`action` set to `retire-closed-job` and the exact returned `confirmation`.
Both calls read GitHub. A change to the closure, job, claims or recorded
writes invalidates the decision. A published park or an unsent card without
a route can be acknowledged this way. Active owners, unresolved writes,
published candidates, incomplete board moves and protected dependencies
still prevent retirement. Keep uncertain work on hold.

The command records cancellation and retains the original evidence, branch
and checkout. It schedules no cleanup and makes no provider writes.
The automatic observer below continues to leave published parks alone.

For a parked historical validation repair, set `resolution` to `historical-validation`
on both requests. The explicit decision requires a blocked review, a passing update
on a new head, independent verification of the pending findings and blocked validation
of that same candidate. It keeps the repair cycle and published refusal. It never
schedules another validation. The ordinary local explanation still reports the repair.

For one superseded implementation, set `resolution` to `superseded-writer` on both
requests. The sole failed writer must have completed execution under its retired claim.
Its sealed result must match the unlinked superseded step, including the retained branch,
checkout and candidate commit. The only stopped-card request must still be queued for
that episode, admitted once, never claimed and never routed or attempted. The merge
must follow the request. Confirmation records the original request and completes it
locally as withdrawn in the same transaction as cancellation. It leaves the writer
failed and the result superseded. No card moves, result replay or cleanup follow.

For a published draft stopped at preparation because the issue closed, set `resolution`
to `alternate-publication` on both requests. Only the verified original push and
draft creation can be acknowledged. The Office PR must still be closed unmerged
at that head, branch, repository and target, with the stopped card released. A
different PR must have merged after publication and closed the issue. That merge
can precede the stop that observed the closure. Both PR identities and the original
publication receipts remain bound to the cancellation. No branch is removed.

An explicit resolution requires fresh, complete, clear session ownership on each read.
The latest closure must identify the exact merged PR into this repository's target
branch. For an unpublished repair or superseded writer the merge must follow the stop. The preview's evidence binds the closing event, PR and
commit to the confirmation. A different resolution or changed evidence requires a
new inspection. A Done card alone cannot establish closure or settle a write.

### An issue closed as completed retires its job

Closing an issue as completed is the person's decision that the work is done. On observation the Office
retires that issue's job from one provider read (`server/delivery/recovery/owner-completion/observe.ts`).
It asks for no closing pull request or account of the earlier attempts. A rejected planning request
also requires fresh, complete, clear ownership for that exact ticket before the read and again
before retirement. Moving a protected ticket to Backlog also waits for clear ownership.
Office checks ownership again before removing a retired planning checkout, even when cleanup
runs in a later poll. A planning handoff cannot take the unstarted-job shortcut after the worker
log is pruned. The rule
covers a queued, blocked or interrupted job that has no pull request or merge of its own; a job with one
is settled through that pull request, and a saved draft result that names a published pull request
counts as one. It runs for every job the project may run, including a project in
runtime-only triage.

The job stays as it is while any of these hold (`retirement-hold.ts`):

- The issue is open, closed as not planned, or could not be read.
- The project is paused or draining, or a hold or repair wait covers the ticket.
- A claim, running worker, queued request, intake review or IT investigation owns the ticket, or another
  live job shares its ticket, worktree or branch.
- It is a Dependabot alert's job. Alert intake and the covered-alert closeout settle those.
- It has a published park, depends on another pull request, belongs to a feature, has a cleanup pending,
  has a Block-lane move or comment in progress, or was requeued and its card has not returned. A park that
  never published does not hold the job; a write it left unsettled does, as any unsettled write does.
- Another live job waits on it as a prerequisite or as its CI repair.
- A board update, a saved result's receipt or an Effect that names the ticket is unsettled, or the Office
  sent a push, a commit-message rewrite, a pull request creation or a merge for it.
- A claim on the job or an Effect that names the ticket started or ended while the issue was read. The
  next poll reads again.

An ended worker run whose result was never accepted does not hold the job. Retirement sends nothing to a
provider and keeps the run's session. The job is cancelled once with a verified
`external-delivery-readback` receipt. The Office leaves the card alone and claims no review, CI
or delivery completion. When the job owns the checkout the same transaction schedules a separate
cleanup. A regular assignment poll checks the holds again, verifies an unpublished clean checkout
at the recorded head or original base, and applies the retirement branch rule above. Changed
ownership, local edits, a competing job, a published ref or missing proof stop cleanup.
The outbox reports pending cleanup. Old cancellations alone grant no removal authority.
Reopening the issue does not start the job again under triage because the cancelled job used its
Ready promotion. Moving the card back to Backlog does.

| Observation | Next action | Boundary |
|---|---|---|
| Known safe read stale / timed out | Refresh the unfinished read within the existing persisted budget; check freshness at use | Do not restart the job, extend freshness or reset counters |
| Complete JSON surrounded by one presentation fence | Local schema-validated normalization; retain original bytes and hashes | No model call or action replay; no fragment extraction or invented fields |
| Malformed / incomplete output | Retain failure; existing stage recovery or owner decides permitted repair | Formatting cannot replace missing evidence or imply a product pass |
| Product defect observed | Developer repair, selected review, independent retest | Setup errors are not product defects |
| Missing setup / information | Route named prerequisite to capable owner | Joe is asked only for his actual decision or access |
| External write uncertain | Independent read-back against exact saved Effects intent | Never blind resend or infer non-execution from a negative search |
| Wrong identity, permission denied, competing writer, real hold | Stop affected action; authoritative resolution required | Lessons and free-form prose do not grant authority |
| Native helper survives / output missing | Retain claim, failure and original evidence; supported reconciliation only | No success assertion, unrelated kill or repeated investigation loop |

When a delivery stage, ticket stage or harness request stops on an error, the harness records
why on the record. The values of `stop.kind` are provider checks, PR not ready, closed source,
uncertain effect, transient read, pause, hold, authority, release marker, local QA or unclassified.
The `local-qa` kind counts timeouts, interruptions and surviving helpers as `interrupted`.
Other local QA outcomes, including install and test failures, count as `failed`.
“Unresolved external writes require readback” is saved as `uncertain-effect` and counts as
`unconfirmed`. These labels support `pnpm office baseline` and grant no retry, resume or authority.

A handoff of an existing pull request that was merged, with its issue closed as completed, outside the
Office is retired by the harness from provider reads alone (`server/delivery/recovery/retire-external-delivery.ts`):
the job is cancelled with its history kept, and no Office review or closeout is claimed. For a merge by
anyone but the project owner, every worker the Office ran on it must have been a read-only review. For
the owner's own merge a PR preparation also counts once it ran to its end, its process group is gone,
and the result it saved passed at the job's head with no receipt other than a verified read
(`completed-preparation.ts`). An unfinished worker, a saved or recorded write, an unverified effect, a
worktree, a merge in flight or a recovery record still holds the handoff for read-back.

When the project owner merges a pull request the Office published itself, while its delivery is stopped
at the Lead review or the PR preparation, the Office settles it (`server/delivery/pipeline/owner-merged-stopped.ts`).
The candidate must be the one the Office created, its branch and worktree, with a passed harness draft that
published the current head to that pull request. GitHub must show the PR closed and merged by the owner at
that head into the project target, still linked to the job's issue. Nothing else of the job may be open: no
claim, recovery request, worker that did not run to its end, hold, unmet prerequisite, park, merge attempt or
approval wait, repair in progress, unverified board move or receipt, or unsettled effect.
A prerequisite the job keeps must pass the scheduler's own prerequisite check, across the office's projects,
before the Office reads GitHub for the job and again after GitHub answers. The Office then records the owner and both commits,
clears the stop and watches the merge commit like any merge: its Actions decide between the existing CI route
and the ordinary closeout. Closeout moves each card that is not yet in Done with one read-back effect bound to the merge commit.
The finished review and its findings are kept; no merge, worker or provider write is sent to settle it.

A GitHub writer stage (implement or update base) on a hands-off project whose run died within
the last six hours is restarted by the harness, not read back by a model. The harness first confirms the
run's processes are gone and that the remote branch and PR are still at the accepted head. It
keeps whatever the run left in the worktree under a local ref (`refs/office/salvage/<job>/<run>`),
resets the worktree to the accepted head and queues the same stage again: up to three times,
after 30 seconds, 2 minutes and 5 minutes. A returned verdict (including a returned `failed`), a moved
branch or PR, an unsettled effect, a hold, a nested repository in the worktree or an existing
recovery record is not restarted and keeps its existing handling. Scope repair always carries a
recovery record, so it is never restarted this way. Once a job has been restarted, a run the
harness then declines, or a job that
uses up its three restarts, stays blocked for a person, unless a `release-writer` resume after a
verified fix grants that run one more restart (see Resume after a fix). That grant
(`job.repairRelease`) is bound to the run, its stage and the accepted head, and allows one attempt
once the three are spent or the six hours have passed, five minutes after the stop; an attempt the
ordinary allowance still holds is taken ordinarily and leaves the grant unspent. Every other check
above still applies. The restart is recorded, the job queued and the grant spent in one write; a
write that fails changes nothing in the project. Earlier restarts and their refs are kept. A
salvage ref is created once and never moved: a later salvage of the same run continues only where
the worktree agrees with it (still holding exactly the kept work, or already reset by that salvage
as `ORIG_HEAD` shows), and otherwise declines before any reset, naming the ref. A restart pass
whose job, run, stage, accepted head, branch, worktree or grant changed while it awaited a read
writes nothing. Jira/Azure work is unchanged.

### Recapturing a technical review input

A writer's required checks can reference a directory in its owned evidence folder. On an independent review, the Office can copy the current directory members into individually sealed files and give the reviewer a manifest with their names, digests and capture time. The manifest describes a fresh observation. The independent reviewer still checks provenance and scope. The old writer result and every prior review attempt remain in history. Missing files, inputs outside the writer's evidence folder and changed copies remain gaps.

### A recovered candidate keeps its findings

When the Office adopts a saved implementation candidate, its finding IDs stay with the job
(`candidateRecovery.findingIds`). An earlier technical review can advance to activation with
pending source findings still open. In ordinary source review and QA, including a continuation's
acceptance phase, each result must return every retained ID with a disposition backed by evidence
from the exact candidate commit. A passing source review leaves none open, and passing QA marks
each one verified against that head. The `RECOVERED FINDINGS` instruction
(`server/delivery/pipeline/prompts/recovered-findings.ts`) tells workers to return unresolved IDs
as `open` with the missing evidence and block. When the retained-finding check refuses a result,
its error names each missing or unresolved ID
(`server/delivery/recovery/implementation/recovered-finding-gaps.ts`). Recovered implementation
evidence never stands in for these independent dispositions. An implement writer's own findings
marked `advisory: true` do not block its passed result on any project while its approach keeps a
technical review.

### Findings another stage settles

Every worker is told to preserve each unresolved finding, so a stage returns findings it cannot
settle. On a project that is not hands-off, those do not stop its passed result
(`server/delivery/findings/unowned-findings.ts`); everything else open still does:

- **Draft.** A note the draft worker marked `advisory: true` does not stop the publication, so the
  pull request is recorded. Preparation returning that note still open and advisory, on the head
  the draft published, is not stopped by it either, at the stage or through
  `reconcile-preparation`; the reserved `checks` finding stays with the provider read that decides
  it. The readiness review that always follows sees the note and judges it; an open finding in that
  review's own result keeps the pull request from merging. A draft whose open findings classify as
  an integration conflict keeps the published-draft conflict route.
- **Base update.** A finding that the last readiness review before the base update left open on the
  head the base update started from, such as required checks still running, does not stop the
  base update, at the stage or through `reconcile-base-update`. The job goes on to the stages its
  approach selects for the new head, each with its own finding gate. While a repair still has
  findings pending, and in a conflict repair, every finding stops it, as does any finding the base
  update raises itself.

Hands-off projects keep their own rules, and the implement rule above is unchanged.

### Transient GitHub stops

A delivery stop can carry `githubFailure` when the same error object from a metered GitHub CLI invocation
reaches the stop handler during that step, with the same job, stage, head and PR. Retry history keeps that
observation when a timer is planned. The invocation ID is local. The endpoint family, read-only declaration,
observed process start and optional first included HTTP status do not prove which wire request failed or
whether a write reached GitHub. Wrapped errors, text alone and historical records supply no such binding.
This evidence never authorizes a retry, settles an Effect or clears a hold.

A delivery stop on a transient GitHub failure is retried by the harness itself, without a person and
without resending any write (`server/delivery/attempts/`, planned by `reconcileReadRetries` on the tick,
IT's pass and the `reconcile-read-retries` command alike).

- **What counts.** gh's own diagnostic for HTTP 408, 429, 499, 500, 502, 503 or 504, a read timeout, a
  dropped connection or model capacity (`server/scheduling/temporary-read.ts`). A write's uncertainty is
  classified first, typed or worded (`needs read-back`, `cannot be resent`, `unverified after read-back`):
  such a stop is `uncertain-effect` whatever HTTP status its text carries. The native-link lookup of a
  Lead review is marked read-only, so its failure is a read. The publication command keeps its own
  immediate retry of six statuses.
- **Which stops.** `review` and `lead-pr` with nothing written or unsettled, as before. A hands-off
  `implement` stop before any developer run (no head, no `github-implement` worker for the job, not a
  Dependabot alert's first writer) with no unconfirmed receipt or unsettled Effect: the retry verifies the
  clean checkout at its recorded base, without accepting it, and re-runs the stage, which dispatches the
  first developer run. A stop after a developer run started keeps writer restart or a person. A hands-off
  `draft` only on the harness route (no legacy recovery record) with current registered eligibility, an
  identified candidate, no park, merge attempt, competing claim or worker, recovery request, unconfirmed
  receipt, or dispatching or uncertain Effect of its own; a prepared intent still meets its own preflight.
  An ordinary draft retry needs a transient stop with every card move verified, and re-runs publication
  through its existing push and PR-create Effects: an existing PR is adopted only after its number,
  repository, branch, base, draft state and native link to this issue are read, before any push, edit or
  card move. A board recovery needs the outer stop of the draft's own card move with only uncertain
  moves of this draft and head whose saved diagnostic is transient (GH-407). It stays read-only for its
  whole life: its first provider request is its recorded read of the saved card (its provenance read once every
  saved move is verified), and after the cards are
  verified it only reads the branch, PR, link and both cards back and adopts them; anything else goes to
  Joe with zero pushes, creates, edits or card moves. No limit is based on a saved draft's age.

  A hands-off `closeout` stopped by a transient read before its result was saved (a 40-hex head and
  merge commit, no `closeout` step, no `github-closeout` worker for the job), with no unconfirmed
  receipt, queued or working recovery request, or dispatching or uncertain Effect of the job, its
  issue or its attempt, is retried too. It is not read-only. At entry a recorded candidate worktree
  is verified unless closeout already removed it; an adopted PR with no worktree skips the open-PR
  check, which a merged PR cannot pass, because closeout's own first read verifies the merge and its
  exact commit. The retry re-runs the model-free closeout and never starts a model worker. A comment
  or issue close already made is found and adopted, and a verified intent returns its receipt, so
  nothing sent is sent again. It may make the first sends the stopped run never reached, such as the
  issue or PR card's move to Done or the candidate's removal.
- **Published base updates.** A hands-off `update-base` claim can retry one transient issue, PR or
  board read after 30 seconds. The stop identifies the original worker-free claim and its candidate.
  A board read qualifies before the first write, or when reading the PR card after this claim's
  issue-card move settled through Effects with a verified Status mutation receipt. The retry binds
  that receipt and the failed card read. Historical stops without proof retain their existing
  recovery route. Before downgrading, finish affected board operations or hold their jobs and
  pending retries, with their proof and Effects retained for a compatible release. Older readers
  lack these revision checks. The immediately preceding reader also rejects the new candidate
  identity, which includes the settled board proof.

  The retry checks admission, holds, outstanding work and writes, then reads the isolated checkout,
  published ref, native PR link and current issue owners. After a settled issue-card move it checks
  both cards, the board Status field and the saved issue-card revision. It can move the remaining
  PR card once when its observed revision and lane still allow it. It rechecks both revisions before
  the writer starts. Project Status has no conditional write, so a human edit during dispatch can
  still race that final observation. An unconfirmed write requires ordinary board read-back through
  its saved Effect. If immediate read-back is unavailable, IT can queue the existing claimed
  `reconcile-base-update` request for the exact retired, worker-free claim. It reads the original
  card and settles its Effect before crediting the move. That read-back sends no card mutation and
  grants no counted retry.

  An operator can select one receiptless HTTP 499 issue-card miss on a later conflict by supplying
  the exact project, ticket, published head and `boardMiss` with `preflight` (the original board
  preflight ID), `effect` (its exact Status Effect ID) and `target` (the current target SHA) to
  `reconcile-base-update`. Automatic requests cannot acquire that selection. After ten minutes the
  claimed reader checks the previous verified In review move, the harness's earlier park of the
  PR card, the complete intervening history and both unchanged revisions twice. A competing
  owner, a sent Block, a later edit, a different checkout or a changed target stops recovery.
  A stale PR base requires proof of its ancestry and independent confirmation that the original
  PR still conflicts against the selected live branch.

  The harness uses Effects to record that the move never landed, preserves the failed observation
  with the reader claim and releases the unsent stop in the same transaction. If startup interrupts
  that claim after the transaction commits, only the exact retired claim can support the handoff.
  Both the reader and writer check for competing requests. The single conflict writer leaves both
  cards untouched. The harness rechecks ownership and provider evidence before dispatch and checks
  the original job, both parents and the target before accepting the result. Independent review and
  validation remain in force. Merge admission and final dispatch both require the saved settlement.
  An unrelated rejected dispatch still blocks merge.
  Finish or hold this recovery before downgrading to a reader without these checks.

  Success returns to ordinary stage admission under the same claim. Another transient preflight
  failure exhausts the read allowance. A person resumes that stop by returning its card to the lane
  it was stopped from (the card-return rule above). Writer restart counts, salvage refs and repair
  releases stay with the writer that earned them.
- **Schedule.** The three short counted waits (30 s, 2 min, 5 min), then for a GitHub server error
  (500, 502, 503, 504) that keeps failing, counted waits of 15, 30 and 60 minutes; an attempt is spent
  when the job is queued, and a further failure after the last one exhausts the allowance. Intake,
  offline activation, model capacity, maintenance and writer restarts keep their own policies. A GitHub
  quota refusal of a read is a separate, uncounted wait until the deadline the quota governor computed
  for the failed call (its Retry-After, its exhausted resource's reset, a live spent window, the shared
  probe's late reading, or the governor's one-minute fallback doubling to 16 minutes for repeated
  secondary refusals), saved in `ReadRetry.failure` as `provider-limit` with its absolute `retryAt`. The
  episode starts at the first such stop for the stage and head and ends at six hours: at the cap the job
  is a person's, with no earlier call when the reset falls later.
- **Budget scope.** Each budget belongs to its stage and full head. A record saved before scoping is
  bound to the stage and head it is loaded with; a spent one (explicit, or three attempts with no timer)
  stays spent and a queued final try runs once. A new stop at another stage or head gets its own.
- **Revalidation.** The same synchronous decision is made when the retry is planned, when its timer
  fires, before its claim is taken and at claim entry, before the stage discards the stop. A change of
  stage, head, candidate, route, ownership, park, merge attempt, receipt, card move or Effect withdraws
  the retry: its timer is cleared, its diagnostic kept and the reason shown to Joe. A bound retry enters
  under its normal delivery claim before the dependency refresh, which then runs inside its own failure
  handling; a prerequisite found by it holds the job before it advances.
- **Board miss.** A complete, claim-bound read that finds the saved card at another option keeps the
  update as saved, adds `readBack: not-at-target` and stops with `read back: not at target; not resent`.
  It is never resent or admitted again; Joe resolves it. A failed or incomplete read, or a lost claim,
  leaves the move unresolved.
- **First comment.** After the cards and publication are verified, normal draft acceptance adopts an
  exact existing issue-link comment, or posts the first one through `draft-link-comment:<pr>` with
  read-back when complete comment pages, the native link and every earlier draft claim's own recorded
  read prove it was never sent. A board recovery's recorded card read counts as its claim's read. Without
  that proof the Office refuses to post. A comment is never resent.
- **Omitted comment.** Once the refusal has a verified Block move and stop notice, Morgan can request
  a read-only preparation check. The Office waits for fresh, clear ownership before spending that
  attempt and again before dispatch. This covers earlier claims that ended before verified PR creation
  without a recorded read or whose recorded read belongs to an earlier published commit on that PR.
  The harness requires an original read at every published draft commit, clear session ownership and
  a current admitted issue assignee, no comment intent, complete issue comments with no delivery marker,
  both recorded cards, the clean candidate and the open PR's native issue link. It records the omission
  against the published candidate without changing history or creating a comment receipt.
  Preparation rechecks the same PR, branch, head, target and native link, and independent readiness review
  remains required across stopped-card returns and preparation retries.
- **Operator view.** The outbox and the incident ledger read the same current decision
  for the job's exact stop, stage and head. Automatic retries and monitored repair waits remain
  visible without requesting a reply. A stale timer, spent allowance or failed attempt leaves the
  stop visible. Only a decision counts toward Joe's delivery badge. The PM queue and Outbox show
  working delivery only after a worker accepts a matching claim. After completion, the Office owns
  verification of the recorded result until the claim is released. A read-back of a bound board move
  verifies that operation alone. Finished delivery requires verified closeout on the merge commit.
  The PM queue also recognizes a final native or external delivery receipt bound to
  the same issue, PR, head, merge and completed board state. An external receipt
  records the reviewed head in the result and the actual merge in the closure.
  A stop names an unconfirmed GitHub change only when an outstanding dispatch matches the
  job, attempt, operation and target. The Office saves each reply’s read-only setting so a failed
  lookup is clear. Older receipts without that setting leave the result unconfirmed.
  A matching adoption can share an open delivery item and contributes one decision. If delivery is
  being tracked automatically, the adoption remains separately answerable. The explanation of which
  PR holds the major-upgrade slot belongs in the Outbox.
  A new question sent from a versioned `ticket-job:` action carries the displayed visit. The Office
  checks it against the served action, and a later answer remains in history if the job stops again.
  An exact retry returns the saved question with its original visit, when present. Messages grant
  no delivery authority. Team Updates shows the saved plan with the counted attempt and its limit, or
  the quota deadline and cap with no attempt number; intake keeps its denominator of three.
- Read retries are still not held by repair waits, and a transient stop gets no repair wait.

Parking moves the issue card and the pull request's card to Block, and a person releases the park by
moving the issue card alone. The resume records that return, with its stage, on a job parked at
`review` or `lead-pr` (`server/delivery/parking/resume.ts`): the technical review's attempt, or any
other park's own time. The review start at that stage then moves the card from the pickup lane to In
review as one Effect keyed to that return (`server/delivery/board/project-progress.ts`), also when
the pickup lane is Backlog. Each return grants one move, so a card taken out of In review afterwards
is still refused. A return recorded at one stage grants nothing at the other, though the two share a
head; a saved return with no stage is a candidate review's. The pull request's card is then the
harness's to move, when its own verified write to Block is the last thing it did to that card
(`server/delivery/board/harness-parked-card.ts`).

A blocked implement records no approach, and the approach guard does not run on it
(`server/delivery/pipeline/approach-applies.ts`). The developer delivered no candidate
to review, so the developer's reason is the stop reason. A hands-off project parks a
blocked implement that asks for a decision, with that reason in the decision comment.
Any other project stops the job on the developer's own blocker. A blocked result at any
other stage still records its approach and meets the guard; a blocked repair diagnosis
revises the approach that way.

One blocked implement still meets the guard: one that names structured prerequisites,
on a hands-off project, for a job with no recovery, repair or feature contract
of its own. When that worker also requests reduced review, the Office
keeps the rejected request on the original worker step. Morgan sees the blocker and
the review refusal together. The effective review and validation requirements continue
to apply to the retained candidate.

A structured board decision can park this job once when the current dependency graph
accepts its prerequisites and the completed developer assignment seals the original
result. The pickup option must differ from In progress. The decision comment and each
issue or pull request card move have separate Effect receipts. The Office rechecks that
each card is still in an eligible lane before moving it to Block. Publication requires
one final board read showing every participating card in Block.
An evidence gap, a changed input or an unsettled write keeps the job stopped. For a
published provider wait, Morgan watches the project-qualified prerequisites. An owner
returns the card to the configured pickup lane after the prerequisites are satisfied.
Before saving a pickup, the assignment poll reads the admitted issue owner and pickup
revision together and confirms the project, card, Status field and option. The poll
keeps the park if the job has moved to a legacy recovery route before the pickup is
saved. The Office repeats the owner and revision check before moving the card. Before
launching the developer, it reads its own In progress revision and current issue
ownership together. At both boundaries, one Git status verifies the branch, commit
and cleanliness of the retained checkout, whose directory identity must still match.
A withdrawn pickup stays with Morgan.
A published Backlog pickup retains its checkout while prerequisites or ownership
prevent resumption. A hold on the issue or its linked pull request also keeps the
park in place. If quota selection stops before a worker starts, the next eligible
claim checks the original verified In progress move, owner and checkout before
launching one worker. A quota wait from a recorded worker keeps its retry deadline
and its spent pickup grant. If the exact implementation claim loses ownership, its
late result or error remains with its worker evidence and leaves the successor alone.
An accepted implementation reroute clears the matching spent grant when it queues the
next claim. The next claim uses the ordinary candidate and lane checks. A later
ordinary park has its own pickup. Reobserving the original result preserves the
current disposition and reads each attempted write under its saved writer.

When a later published conflict update stops on an uncertain In progress move, the IT
read-back binds its request to that board attempt. Earlier accepted update-base
results stay with the job. Their completed workers, saved candidate inputs and
publication must identify them as prior work. An uncertain current writer keeps
the job stopped. Office reads the same issue, PR, checkout and board. It checks
the field revision and the matching non-automated Status event in the original
dispatch-to-stop interval, then saves the receipt, request completion and requeue
together. The historical move stores no dispatch-time target SHA or mutation ID.
The canonical PR base and configured branch tip establish the target at recovery,
and the saved write interval, matching event and card revision corroborate landing.

The ordinary delivery claim rechecks the recovered card and target. The recovered
card cannot move again in this preflight. A remaining card moves through its own
Effect under its admitted Status revision and fresh ownership. If that move's
verification fails, only its saved and matching mutation response can settle
the Effect. Office checks the board and target again before handing the writer
the exact source and target commits, then checks the target again at acceptance.
A later edit, changed head or uncertain writer stops the same job with the
reason. Read-back spends no source-repair attempt.

If that recovered update stops on an ownership conflict before its writer starts,
Morgan can admit one continuation of the original job. The completed board
request and its scheduler claim must precede the delivery claim containing the
ownership refusal. That delivery claim must also cover the sibling move from
dispatch through verification. The stopped issue must match the Office's dispatched and
verified Block Effect. The PR card must independently match the sibling move
from the original request, including its mutation reply and full Status revision.

Morgan checks the open conflicting PR, clean checkout, unchanged target and
source, clear ownership, holds, competing work and outstanding writes. The issue
timeline must show the original move followed only by the Office Block. The
existing stopped-card claim owns the return to In progress. Before admitting
the writer, the delivery claim proves the return Effect, both live revisions
and all three ordered issue events. The Block and return actors must each match
the writer of the corresponding Effect, with the historical operator used for
older Effects. Another move, including a move away and
back within one second, leaves the decision with Morgan.

A refusal before writer admission restores the original stop and its
`ticket-job:<job ID>` outbox item. Startup and pre-selection checks also
preserve that decision if a restart, hold or competing claim interrupts the
handoff. The ordinary unfenced pump checks for competition before selecting the
next claim. Startup checks the queued job before retiring competing claims.
It retires the completed admission's own claim normally. The persisted admission
claim ID must still identify its original claim row at each fresh handoff.
Unrelated accounting work can overlap the handoff. The completed request and
the job must identify the same stopped-card episode at both the fresh return
and writer admission. If the job loses its proof, Morgan's poll reads the
episode and refusal from the completed request and honors any repair wait.
If the return cannot restore the original stop from its evidence,
the request records its refusal on the job while it still owns the handoff.
A spent return can read back its existing Effect while another owner is present.
Releasing the local card after read-back requires clear ownership and the recorded
claim ID bound to the original admission. The original refusal stays with Morgan.
A fresh return waits for the first complete session inventory after startup.
If the service stops during a dispatched return, Morgan retains the
decision while the existing Effect is read back. The episode stays spent.
Once the writer is admitted, its original claim, result checks, review and
publication controls govern the same candidate.

A hands-off readiness review that blocks on the pull request's title or body (the reserved
`pr-metadata` finding, no resolution) is read once (`server/delivery/publication/metadata-admission.ts`).
The harness can take over when the reserved finding alone fails the content check. When other findings
are open, each companion must be marked `advisory: true` and the repository's body or title
linter must reject the live content. This applies after
a head change. QA-raised findings, findings in refused QA results and pending repair IDs stay
protected. A passing QA result can carry an open note from the passing review of its own head.
The harness rechecks ownership before binding only `pr-metadata`. Historical findings keep their
original shape.

**Learning from PR corrections**

When a published metadata decision returns through pickup, the Office retains the original review and description fingerprint. A fresh passing Lead review records the fingerprint of the title and body it read. At verified closeout, the Office compares that review with the merged PR. If the text changed from the original finding and the Lead explicitly verified the correction, Harper receives a separate observation with the symptom, proof, outcome and a check to apply after future base updates.

The observation distinguishes a verified Office publication, an operator selection and an observed edit with unknown authorship. A card move alone establishes no edit. Missing historical fingerprints, changed content and incomplete reviews provide no correction credit. Harper reviews the evidence through the normal learning queue.

The stale own-description route (`server/delivery/publication/stale-own-description.ts`) reads all
open companions. Each must be an advisory the passed review or validation of the current head left
open (`metadataCarriedAdvisoryIds` in `server/delivery/findings/review-advisories.ts`). An accepted
conflict integration can carry an advisory from the earlier independent review or introduce a
new one. A new advisory must have no earlier occurrence under the same ID. In either case the
accepted update and the current blocked Lead result must each explicitly mark it open and advisory. The original developer claim and PM decision, exact-head checks and verified publication bind
the update. Protected QA findings, pending repairs and explicit blockers remain protected. The
harness also proves the live description is its own, written for an earlier head of this pull request
and unedited since.

- The pull request's description history is read whole (`description-history.ts`); a partial or
  malformed answer is a read error, never a negative answer.
- `own-description.ts` orders the Office's create, metadata and CI metadata Effects for this pull
  request, from any job of the project, by dispatch. The latest must hold the live bytes and be provable:
  a create whose original response recorded its content (`created-content.ts`) on a description never
  edited. Metadata and CI metadata PATCHes verify the resulting content by read-back and confer no
  authorship. If the latest write was a PATCH, attribution declines. Fresh refreshes require creation
  evidence, including after restart. Issue #629 tracks a dedicated GitHub App identity so future
  description edits can be attributed to the Office. A tie, conflicting records, a newer unprovable
  write or bytes matching only an older write are refused. An unsettled write requires read-back.
  An adopted pull request or a shared editor login cannot establish authorship.
- A fresh App PATCH from the ordinary metadata or CI publisher stores a supplemental observation
  on its own Effect. The winning dispatch claim saves the pre-write description history. The first
  attempted read-back records its source, the PR response, the outcome of content and link checks,
  and the post-write history or the reason it was unavailable. Reconciliation can verify content
  later while preserving the first observation. The observation labels the one new edit by its
  editor (`compare-patch-history.ts`). An editor of a type other than `Bot` is a different editor.
  No editor, one with no type, or a bot without a node id, a login or a numeric id is left
  unavailable. Only then are the pinned writer's numeric id and, last, the login compared. GitHub's
  GraphQL API gives a bot's login bare, and the configured writer login ends in `[bot]`; either form
  names the pinned bot, and another id or login is a different editor. The label is supplemental: no
  ownership, qualification or park decision reads it. An outside publisher using the same App can
  set the selected text immediately before the Office request. GitHub can report the same edit in
  both executions. The receipt therefore records authorship as unproved. Qualification and live
  certification remain under #629.
- With no Office write recorded, a completed maintenance run proves a never-edited description it
  created (`server/maintenance/draft-provenance.ts`): its latest passed proposal for the issue and branch
  gives the head; one completed draft worker of the following draft step, bound to its claim,
  assignment and saved result, spans the creation time; its one successful `gh pr create` in its native
  Claude record (read with `recorded-gh-command.ts`; another provider declines) printed this pull
  request's URL from a body file in the run's directory; and its own read-back, that file and the live
  description are the same bytes. Missing or ambiguous evidence declines.
- The attributed head must be another full commit and an ancestor of the current head in the job's own
  checkout, with nothing fetched. Git's exit 1 declines; any other failure stays an error.

The proof (route, head, source, content digest and edit revision) joins the binding before its digest;
bindings without it keep their earlier shape, digests and Effect identities. The one read-only Lead
assessment then refreshes the body for the current head and keeps the captured title; no selection, an
unchanged body or a changed title blocks the route with the genuine result kept, and nothing is
written. Immediately before the one body-only PATCH the guard reads the edit history again: a changed
revision stops the write even when the text was restored. GitHub's PR update has no comparison against
the previous body, so a person's edit after that last read can still race the write. An intent already
dispatched is only read back. A fresh Lead readiness review of the same head must then verify
`pr-metadata`. A historical job admitted from an existing PR without a saved owner list keeps its original exemption. New jobs follow the owners they recorded at admission.
A refused or unprovable attribution is the ordinary human edit below; changes during the reads make the
decision ineligible. When an open `pr-metadata` finding reaches dispatch with an ineligible decision, the
job stops and the stop gives the admission's own reason on a second line; a later dispatch of a saved
assessment, which carries no decision, says so there
(`server/delivery/pipeline/dispatch-lead-assessment.ts`). The first line is unchanged, so the stop keeps
its kind and its incident cause.

A later metadata finding can bind a new repair after the prior publication and independent review
are verified. The whole earlier record stays in history. Each exact job head can consume the handoff
once, including if that head returns later. The CI metadata route keeps its existing ownership checks.

A conflict integration can publish a descendant of a verified metadata write while the previous
Lead readiness review is still pending. For this ordering, an operator can send `review-pr` with the
explicit project, ticket and exact head plus `metadataAttestation`. The command is the authority.
It records the prior publication and stopped-card Effect IDs, current PR and edit revision, both
approval references and their audit digest. A historical description under the shared login needs
the operator's confirmation of that exact revision and agreement to leave the description untouched
through verification. The approval is for one body update. A changed selection or authorization
cannot start a second attempt. The earlier repair remains in its recorded review phase.

The ordinary stopped-card claim first observes the original, receiptless Block attempt. To release
an attempt that never landed, it requires the original source Status revision, a complete issue
project timeline through dispatch and a second matching provider read. A receiptless Block value or
later Status edit is held. The original Effect settlement and card release are saved together. The
next Lead verifies that same card revision without moving it. The selected review must independently
confirm the metadata finding and retain every bound source advisory. The harness holds a preliminary
pass or different disposition for reconciliation. After admission, both linter outcomes use the
same exact revision and write-order checks.

The guarded body-only write reads the live revision just before dispatch. GitHub does not condition
the PATCH on the revision, so the operator coordinates the write and the Office verifies afterward
that all prior edits remain and exactly one new edit matches the selected body. That edit must be by the
dispatch's own writer: for the Office App, its pinned bot by numeric id and either login form, as in the patch
observation; for the operator, its login. Extra or ambiguous
edits hold readiness on the original Effect. A lost response is read back on that Effect without
another PATCH. Fresh Lead readiness must verify the reserved metadata finding, preserve the carried
advisories and recheck the saved description and card revisions before the ordinary merge gates.
Closeout can credit the cards already in Done. A card needing a fresh write stays pending while the
harness accounts for merge and candidate cleanup.

When neither route applies, the harness parks the job instead (`server/delivery/parking/park-unadmitted-metadata.ts`): one decision
comment names the pull request, the field, the edit the finding asks for and every other open finding,
and tells Joe to edit the pull request and then move the issue card back to the pickup lane, which
resumes with a fresh readiness review; a reply to Morgan does not. Model-written text in it is shown
without hidden comments, markup, credentials or live mentions.

It parks only while the decision holds: the saved review step and result, the human inputs that review
read, and the same open, unmerged pull request with the head, branch, title and body it read. It parks
only when a card can resume it (`server/delivery/parking/card-resume-route.ts`): the open issue assigned
to at least one of the people recorded at admission, pickup turned on with a Ready, In progress or In review lane,
one lane by the pickup name, one Block lane, one In review lane and one issue card. When a route is
missing at the start, nothing is written and the job stops with the edit and `review-pr`, naming first
anything a fresh review also needs, such as the issue card or a single In review lane.

The park is recorded once, with what it was decided on, its exact route and cards and where its board
updates start, before anything is written. The cards go first: the whole inventory and every lane is read
before the first move, each move is one lane Effect keyed to the park's step, and the issue card and
every card of the pull request (a new one included) are read back in Block and recorded before the
decision comment is posted, last. Every write not yet sent is guarded by the live decision, route, Block
lanes and claim. The move guard reads the target lanes again so it respects human changes made
during preflight. The comment guard verifies that the current card set matches the saved Block proof
and that pickup still names the recorded lane. The comment is bound to its issue, author and full body, and is only ever read back
against that original intent, across every page, or adopted when exactly it is there; a comment or move
that was sent is never sent again. A park saved before this record existed is read back under its
original marker and Effect, and sends nothing new (`server/delivery/parking/historical-metadata-park.ts`).

A park that stopped part way stays unpublished and is finished on the job's next pass at the review
(`server/delivery/parking/finish-metadata-park.ts`). That pass first reads each sent write back, before
the generic board check can stop it (`server/delivery/parking/inspect-metadata-park.ts`). If the Office
cannot confirm a change it sent, the Outbox identifies the card move, the decision comment or both
and shows each provider error. It says separately when a previously verified comment could not be
checked again. Moving the card cannot resume the job yet. Each observation pass reads a rotating group of up to four idle parks
against their original intents. Once every sent write reads back, one finishing pass is queued (`server/delivery/parking/observe-metadata-parks.ts`);
`review-pr` asks for the same pass. A changed pickup, assignment or board stops the park with an outbox
item naming what to restore. A missing live copy of a saved receipt remains eligible for observation.
The finishing claim must still be current when the park is published or released. After comment
read-back, publication rechecks the route and the identities of the cards recorded in Block, leaving the
cards where they are, so an issue card Joe already returned to the pickup lane is resumed by the normal
assignment poll. A park whose comment was never sent is released instead when its decision no longer
holds or a person takes an issue card it had in Block out again
(`server/delivery/parking/release-metadata-park.ts`): its never-sent intents are closed as rejected
before dispatch, the record is kept, and `review-pr` then runs an ordinary review, after the issue card
is returned to a lane a review starts from, when a fresh review still applies. A historical park also
needs every recorded card and the enabled pickup lane named in its original instruction. Jobs the harness
does not deliver, source resolutions, incomplete prior metadata bindings, and replayed conflict assessments
keep the reconciliation stop.
When a Lead proposal fails repository lint before publication, an operator who reviewed the live
correction can POST `prepare-pr` to `/api/commands?project=<id>` with the issue key, exact head and
`correction` containing `jobId`, `repairId`, `contentSha256` and `scopeSha256`. Use the Office digest
of the current `{title, body}` and of the complete `readMetadataScope` result, including comments.
The claimed preparation reproduces the lint rejection, checks the corrected ready PR, native issue
link, owner, candidate and settled writes, then requests independent Lead review. It never publishes
the draft or promotes a PR. Review and merge recheck the selection. The original assessment remains
in history. A scope change requires another decision.

If a conflict refresh intervenes immediately after that preparation and before Lead review,
the accepted local update needs its own selection. Inspect the new diff, checks, live PR and
comments. Use the same operator command with the **new** commit and freshly measured digests
on the stopped draft. The Office saves the original binding and selection, checks the previous
published head and exact content, then uses the ordinary guarded branch update. It never patches
the description here. The new head must pass metadata read-back and independent Lead review
of the original findings. If another sibling merges before review, the same sequence requires a
fresh operator selection. Every intervening conflict update, verified branch push, draft and
preparation must match in order. The Office retains all selections and rejects a repeated head.
A changed scope or an unsettled write still stops the job.

If a later passing Lead assessment of a previously verified correction stops on changed scope,
inspect the entire issue and PR discussion, labels, ownership, body and candidate again. Use
the same operator correction command with the unchanged content digest and newly verified scope
digest. This archives the old selection and review, clears acceptance and queues preparation.
The full scope must match again at preparation, fresh independent review and merge. Office
comments remain in scope. This command grants no publication or merge approval.

A bound metadata park can be reconsidered when the saved conflict integration carried only the
eligible advisories beside `pr-metadata`. The claimed readiness pass verifies the original review,
exact live description, current inputs, issue ownership, board route and Office authorship. An
unpublished park that has sent its decision comment reads the original comment back through the
ordinary park path. For a published park, an explicit operator `review-pr` command must supply the
exact head. The claimed pass also verifies the original comment and checks the supported issue
revision and timeline for intervening scope or discussion changes. The original comment stays in
the issue history. Other published parks still use their normal pickup route.

The Office returns only the cards the exact park placed in Block. Each return requires the verified
Block Effect, current Status revision, and attributable board history. It uses one return Effect per
card. A lost response is read back under the same Effect using a verified mutation receipt or
attributable transition evidence. The active park remains while a return cannot be verified.
The Office archives the park and queues the ordinary read-only metadata assessment in one save after
the required returns verify. Repository lint, guarded body-only publication and a fresh independent
Lead readiness review still govern the same PR. A failed assessment stops in preparation with its
own detail and the card returns retained.

Before rolling back past the stale own-description route, drain or hold its bound repairs so an older
release cannot publish without the proof; dispatched writes are reconciled by read-back.

On a configured GitHub board, a blocked delivery with a proven admission gets a
`reconcile-stopped-card` request on the shared delivery scheduler. Its claimed handler
reads the issue and saves the issue card, Status field and original lane before moving
it from Ready, In progress or In review to Block. Once that move is verified, one issue
comment names the reason and who acts next. A historical job needs the same positive
admission evidence. A card already in a human lane stays there. Model and metadata
parks keep their own decision comments and card-based resume. Watching checks, pauses
and pending automatic read or writer retries produce no general stopped-card move.
A quota writer run (one with a saved quota refusal or run as a quota fallback) that is
not a Claude run, such as a Codex quota-fallback writer, or whose saved refusal is not
replay-safe, never restarts automatically. It has no writer retry pending, inside or after its
six-hour restart window, so a writer retry no longer holds back its move.
When classifying a new refusal, the Office recognizes a login route record only for the same
Anthropic session and only with its four known fields. A published base update may identify an
earlier implementer through the completed writer, retired claim, sealed handoff and accepted
technical review of the same candidate when the step lacks a worker ID. Missing or conflicting
proof still holds recovery. Saved refusals and restart deadlines stay unchanged.
A Claude run with a replay-safe refusal keeps its restart and linked-PR adoption path and
gets no move while that restart is pending. No stopped-card move is admitted while an
effective repair wait holds the delivery.

An operator can authorize one restart of a published, conflicted base update after the
six-hour window if the original Claude refusal failed the old replay check. The saved
account, completed claim, provider receipt and native transcript must now prove a login
route and a refusal before any work. The subscription hold must have ended and the ordinary
attempt count must have room. The original Block move and comment must be settled. No
competing owner, pending recovery, unresolved Effect or changed checkout qualifies.

Send `restart-expired-quota-writer` with the issue `key` to `POST /api/commands?project=<project>`
and supply `quotaRestart` with `decision: "preview"`, the original `job` UUID and `worker` UUID.
Review the returned stop, claim, transcript digest, head, PR, base and current target. A
historical base needs proof of ancestry and independent confirmation of the live target.
Only after explicit approval for this stop, send the same request with `decision: "restart"`
and the returned `proof` inside `quotaRestart`. The service rechecks the evidence and
records the decision and original stop in the same transaction that queues the stage.
An identical confirmation returns the saved receipt. The refusal stays unchanged. The
normal scheduler must verify the original card's return before the writer can run.

A stop can stop qualifying between its admission and the claimed handler, for example when
a repair wait is admitted in that window. If the handler finds that before it reads the
board, and the card has no saved lane, no Block move and no recorded human move, it drops
the card record instead of releasing it, and nothing is sent. The same stop is then admitted
again once it qualifies; while it does not, no poll admits it. A card with a saved lane, a
Block move or a recorded human move keeps its record and is reconciled or released as
before. A recovered technical-review repair whose later card was dropped this way proves
the original card's return from its verified Block and return Effects
(`server/delivery/pipeline/technical-review/repair-input.ts`).

An ongoing bot redo stop with a saved binding keeps its recorded time and card key
through repeated observations and temporary PR read failures. Binding a historical stop
preserves its key and requires both the prior job detail and the redo's saved cause to
match the reported cause. If a failed PR read overwrites that detail before the stop is
bound, reporting the same cause on recovery creates a fresh stop at the recovery time.
Its episode ID gives it a new card key even when the clock reading is the same. If the
released card's key initially matches the job's saved key, recovery can admit one extra
stopped-card request. If those keys already differ, the scheduler can admit a replacement
during the failed poll. If that card is reconciled and released and its request completes
before recovery, the new key can admit a second extra request.

The job's normal recovery decides when work continues. The next stage waits for the
saved card operation. If the Office still sees its card in Block, it returns it to
the saved option. An observed human move out releases that return for the episode,
including if the card later comes back to Block. The return also compares the field
value ID and its last edit to the verified Block receipt to detect changes between polls. GitHub has no conditional Status
update, so a person can still edit between the final read and the mutation. Each
direction and the comment have separate Effect identities. A lost response is
settled against its original target. An older uncertain move on the same field,
a changed board binding or lost issue ownership holds a fresh write for reconciliation.
While the job's own unverified move of that card holds the Block for the same stop and no Block
was sent, a refused request is tried again every ten minutes instead of every minute
(`server/delivery/stopped-card/refusal-wait.ts`); it stays blocked meanwhile, and any change
returns it to the one-minute retry.
Before rolling back to a release without this reader, settle outstanding stopped-card
requests and restore or account for their cards.
The job's own earlier move of that card saved without an Effect is verified by read-back
when the claim finds the card in that move's lane with its Status set at or after the move,
and the Block write goes ahead; otherwise the move stays uncertain and nothing is resent.

A hands-off job on an adopted pull request can also stop inside the harness after its conflict-only
readiness assessment was accepted and recorded, before anything was written. Such a job is queued
again at most once per running revision of the Office, because a refusal by the harness only ends
differently when its code or the provider changed. Its stage then acts on the saved assessment
without another review, after reading the pull request back as open, on the same head and still
conflicting; when that read shows otherwise the ordinary review runs, and a read or guard that fails
stops the job as any stage error does. Only the assessment the harness accepted, on inputs that have
not changed and whose review was not already closed, qualifies. A job that is parked, held, awaiting a merge, claimed, under a
metadata or blocked CI repair, or with any unsettled receipt, board move or effect is left alone
(`server/delivery/recovery/undispatched-assessment.ts`,
`server/delivery/recovery/redispatch-assessment.ts`).

On a hands-off project a finding the independent review leaves open while passing is advisory. It
stays advisory at the QA gate for the same head: QA cannot settle a reviewer's note for a later stage,
so a finding the passed review of the current head raised and left open, and QA returns still open,
does not fail the gate. A finding QA raises itself, one an earlier stage raised or a repair is still
answering, and one from a failed review or a review of another head, still do
(`server/delivery/findings/review-advisories.ts`). The gate records a refusal on the job with the
human inputs QA ran on. A job blocked at validate by such a refusal, on unchanged inputs, whose saved
QA result the gate now accepts is queued again at most once per running revision, and the saved
result is accepted without another QA run once the candidate is read back as the checkout QA
verified; the refused copy is kept in the job's history
(`server/delivery/recovery/refused-qa-result.ts`, `server/delivery/recovery/reaccept-qa-result.ts`).

For an unpublished hands-off job stopped solely because one passing acceptance case cites a
direct-parent comparison, Morgan can submit `reconcile-validation` on the original job's
ticket, with the original QA worker ID as `head` and an explicit `qaCaseSelection`.
The selection names the candidate `head`, direct `parent`, `caseId`, original
`resultSha256`, saved `reportSha256`, one `control` and two `checks`. Each artifact
reference carries its original `id` and the SHA-256 of its retained bytes at read-back.

The Office verifies the original worker, claim, execution receipt and every case in the original report. It checks the clean unpublished
candidate, original Office-owned Block revision, current issue, human input, Effects and
repair state. The ordinary QA report must pass every other check. One read-only Riley
assessment determines whether each candidate log independently proves the original verdict
and the parent log proves the comparison. An interrupted request can read back its one
reserved worker. If proof is missing or changes, the original job stays stopped.
If the board-lane check stopped a request before Riley started, Morgan can submit the
identical selection again. Office reuses the original stopped request after verifying
its retired scheduler claim and the absence of worker activity or Effects on that claim.
On each provider read it resolves the project's unique `Block` or `Blocked` Status option
and verifies its project, field, item, option and revision against the Office move receipt.
A confirmed assessment and its request settle atomically, retaining the original report,
evidence and worker attribution. The scheduler owns the subsequent card return and publication.

For Jira/Azure work, a QA stage that stopped in setup (nothing tested, no paid run) is run again
on resume instead of being reconstructed. A review stage whose worker returned its own verdict
is likewise run again on resume, since a read-only review repeats nothing. So is plan, implement,
repair, QA or retest when its latest run finished and returned its own result with every write read
back and its paid runs counted: its blocker is that result's own words, so a phrase such as "tests
timed out" describes the work and not an interrupted run. Plan, implement, QA and retest work only
in their own worktree or test environment. Repair also writes to the provider, but only a
fast-forward push of the same branch and returning its pull request to draft, which repeat
idempotently, and only a result that passed those guards is run again. A result with an unverified
or unknown write, or an unknown paid-run count, is still reconstructed, and so is any other stage
that writes to a provider (a Jira update, opening or publishing a pull request), whose wording
still decides. Once the
implementation that a recorded continuation produced has passed, the receipt of the run it
replaced is settled history: stage, chat and reconcile workers are shown it as settled and told it
is history, a restated copy is dropped from any stage's result, and it gates nothing. A review decides on the source and its evidence; work
that belongs to a later stage is not a reason for it to block. After three setup stops in a row on one
candidate, the next resume shows the count and latest reason without starting a worker;
resuming again runs one more attempt. The read-back before that attempt is told the stops are the
reason for it and not a current hold; the QA agent checks its own setup again
(`server/jira-azure/qa/setup-stop-cap.ts`).

A browser observation counts toward the QA gate when it was made in the application the report's
setup names: on the setup URL's origin, at or under its path (`server/qa/setup-url.ts`). For
Jira/Azure work, a QA stage blocked only by one of the gate's fixed refusals, with its paid runs
counted and every receipt verified, has the gate run again on its saved result when the ticket is
resumed. If the gate accepts it, the result is taken as a pass under a new attempt with its own QA
comment, and no PM transition or QA worker runs; otherwise the stage runs as usual
(`server/jira-azure/qa/gate-refused-pass.ts`).

A QA worker that leaves a browser window open for a person to sign in also writes a record in its run
directory: the browser's loopback debugging port, the sign-in page and the application
(`server/qa/sign-in-wait.ts`). While the work waits on that sign-in for its current candidate, the
harness reads the tab URLs on that port and nothing else: no page content, no cookie, no input
(`server/qa/browser-pages.ts`). The sign-in is seen as done when a tab is in the application and no
tab is still on the sign-in page (`server/qa/sign-in-observed.ts`). For Jira/Azure work the Office
then requests one resume of the ticket, the same resume a person asks for, so the setup-stop cap,
the PM read-back and QA's own check of the signed-in actor still run
(`server/jira-azure/qa/resume-after-sign-in.ts`). The ticket and its wait are read again after the
browser read, and the request is saved together with the record that this sign-in was handled, so
a restart between them loses neither. A request the queue refuses is recorded as handled and not
asked again; a failure to save is not a refusal. For GitHub delivery, where the wait parks the card, the
harness moves the card from Block back to the pickup lane with one issue comment, through Effects,
and the ordinary parked resume follows (`server/delivery/parking/sign-in-unpark.ts`,
`server/delivery/parking/return-to-pickup.ts`). Each is tried once per recorded wait, and a GitHub
job is returned this way at most twice. A missing or
malformed record, a browser that no longer answers, a hold, a pause, or a card a person moved
leaves the work for a person to resume.

A QA run that stopped in setup without exercising any case or making a paid run posts no QA
comment. A setup stop that parks for a person or sends the ticket to repair still posts it: the
park is settled against that comment, and a repair should be explained on the ticket. When the stage runs again after a
setup stop and the harness's own two matching reads show Jira still in that stage's status, no PM
run is spent moving it (`server/jira-azure/qa/status-held.ts`).

A writable Codex worker saves its finished result as a completion checkpoint before it returns. If
the stage time limit stops the worker after that save, the checkpoint is the stage result: the
runner uses it directly, and for a Jira/Azure stage already recorded as interrupted the next
resume accepts it instead of reconstructing the stage. It passes the same gates as any result
and no work is run again. A worker that stalled, a reader, or a worker stopped while an action
was still running is not covered. On resume, a checkpoint for another candidate or attempt is
not accepted.
For a writable post-merge CI diagnosis, the Office saves the checkpoint only after the worker
returns a complete result, so recovery from that file is unavailable after a time or output limit.

A stage runner holds its ticket or job for the whole run. When a store transaction fails, the
store restores its saved contents in place, so that record stays the live one and nothing the
runner writes afterwards is lost. If a Jira/Azure stage result was saved to its attempt but is
not on the ticket, the next run of that stage applies it under the same attempt: no worker runs
again and writes already verified for that attempt are not repeated. The attempt is marked as
applied only once applying it has ended, so a restart before its verdict reaches the ticket applies
it again; a verdict already on the ticket is never applied twice. If applying it failed, the attempt
is not applied again.

The move to Jira Blocked is the one Jira write that does not go through TWG. The workflow requires
a comment in the transition request itself, as Jira's own dialog sends it, and TWG posts a
transition comment separately. The harness resolves the Blocked transition for that issue by
reading Jira, then sends one Jira REST transition carrying the decision comment, through Effects
like every other write. Its Jira API token is read from the login Keychain (service
`the-office-jira`, account the Jira user) when a park is sent; it is never stored, logged or put
in a command's arguments. Before the write the harness asks Jira which account the token acts as.
A missing token, a token Jira does not accept, a token for another account or a missing transition
refuses the park before any write, and the ticket keeps its Office block. A move Jira refuses after
that stays unconfirmed with Jira's reason and is never resent; the settlement described next
recognizes only the older TWG refusal, so such a move needs IT. Every other read, the read-back
and the fallback comment stay on TWG.

A Jira move to Blocked that carried its decision comment and was refused by Jira is settled as
rejected at the next resume, by reading Jira: the ticket is still at the status it was parked
from, nothing changed its status after the Office's verified QA comment, and no comment carrying
that decision exists. The refusal text alone is never taken as proof. If the read does not prove
it, the ticket says so and stays blocked.

The harness writes the comments people read on a Jira ticket, in one shape: a headline, a short
plain summary, what is needed, the findings, a few real links and one closing reference line
(`server/comments/`). It posts the QA comment for qa, retest and staging-qa, which is verified by
read-back and gates the stage, and the Dev update after a draft PR or a repair, which informs and
never gates. It is posted once the stage result is accepted. An update that may have reached Jira
is settled by reading the ticket, at once and again at the next resume if that read failed: found,
it is verified; absent, it is closed as not sent. It is never resent. Workers return the outcome and evidence and post no Jira comments of their own.

When a Jira/Azure ticket's repair budget runs out, Sam assesses one revised technical approach
before any further repair. That assessment runs as a code-review pass on the same candidate, but it
is not a review of a new candidate: the harness asks for no Jira status move for it, and the
ticket keeps its status until the repair that follows is reviewed. The PM read-back before it is
told that the exhausted budget and the failed QA result are the reason for the dispatch, not
blockers for it. Until the assessment has run there is nothing to reconstruct, so a resume
dispatches it without a completion reconciliation.

The revised approach Sam returns is recorded with every gate level (plan, review, validation) kept
at least as strict as the ticket's current one: its changed checks and reason are what extend the
repair window, and the assessment never lowers a gate. The assessment runs once. If it returned a
result that did not reach the ticket, the next resume applies that saved result without running Sam
again, and the PM read-back is told so.

What a resume does with the current stage is one named step, decided in `server/jira-azure/resume-step.ts`
in this order: apply a result the worker already returned, accept a finished result a timed-out run
saved, continue a stopped session, run again a QA stage a provider limit cut off, read back a stage
whose outcome is unknown, or run the stage. The PM read-back before a plain resume is told that expected step,
and that the step's own inputs (findings an earlier run left open, an earlier failed or blocked
result, the repair budget, the routing of any repair) are not in themselves blockers: the harness
routes them after the step. A hold such a result reports that is still current remains a blocker,
and the read-back still returns any current hold. A first pickup, a QA handoff, and a
saved-source continuation follow their own routes. The ordinary resume event names its step.

The one-time CEC-154 corrected-plan decision is spent. The Office reads its saved proof
and original incomplete result to identify the corrected attempt, apply its QA guidance,
and attribute the operator's decision. If a restored store contains a queued decision,
the Jira delivery queue blocks it before resume once dispatch is eligible. The saved
binding and attempt and repair counters are preserved.

A QA or retest run that a provider capacity limit (usage limit, rate limit or quota) cut off
before it returned a result is run again at the next resume. Nothing is reconstructed: the harness
treats that run's work as confined to its own test environment, and it posts the Jira comment
itself and posted none. The rule holds only while no worker on the ticket has since failed with an
unknown write and no harness write for the ticket is unsettled. The PM read-back and the rerun's
worker are told the interruption is history, not an open item. The interrupted run and its unknown
provider usage stay in history, and its IT investigation closes when the rerun returns a result.
A crash, a time limit and staging QA keep their existing handling. A stage whose worker ran
read-only follows its own rule below.

A QA worker attaches to a browser a handoff names while that browser is live. When its process and
port are both gone the handoff has ended and the worker starts its own browser. On a sign-in page it
clicks a single sign-on button itself and stops only at a password, verification, account or consent
prompt, never typing a credential. A QA run that stopped in setup, tested nothing and waits on its
own environment (a browser, a sign-in) does not park the Jira ticket in Blocked; it stays blocked in
the Office. A setup stop that asks a person to decide still parks. When such a ticket is resumed, the read-back before
the resume is told that the wait is what the resume answers and is not to be returned as a blocker;
the QA worker verifies access itself and stops again if it is missing.

A QA, retest or staging QA worker that returned normally, and whose result the Office then refused
to accept (a report it would not save, for example), left nothing unknown. The stage is blocked in
those words, without an uncertain-effect stop, and the next resume runs it again. A record saved
before this rule, with the interrupted-stage wording, resumes the same way. The rule holds only
while no run on the ticket has failed since. A QA run that did not return keeps its handling.

A dispatched read-only stage worker that died, timed out or hit its provider's limit before it
returned wrote nothing. The worker layer types such a failure apart
from a writer's (`server/workers/exit-failure.ts`), and the stage runner keeps that typing
(`server/jira-azure/read-only-stop.ts`): the stage is blocked in those words, its stop is not
`uncertain-effect`, and its receipt is not uncertain. The next resume runs the stage again and
reconstructs nothing. A record saved before this rule as an unknown write resumes the same way: it
is recognised from the failed run's typed failure in the work log, the runner's own receipt, and
the failure that receipt's result quotes. A later unconfirmed Jira status move or other unknown
write requires reconciliation. A refusal before launch cannot settle a previous writer's effects.
A writer's failure, processes left behind, a failure after the worker
returned and Sam's single revised-approach assessment keep their handling. The rerun's worker is
not shown the runner's placeholder result, and it and the PM read-back are told the stop is history.

The Office requests that resume itself (`server/jira-azure/retry-read-only-stop.ts`), once per
stop, after the same growing pauses as any automatic re-run (30 seconds, 2 minutes, 5 minutes) and
not before a provider's own retry time. After three such stops of the stage in a row the stop is a
person's. It leaves the ticket alone when the Office is paused or draining, the ticket is parked or
held, a request is waiting or was already made for that stop, the ticket has since been blocked for
another reason, or a write owned by the ticket is unsettled, including a move of one of its subtasks.
The harness must verify the stage's Jira status and assignee before resuming. For a stage without
a mapped status it checks the ticket's saved status. Three unsuccessful reads, or a resume a guard refuses,
leave the stop to a person until the service restarts. The resume is the ordinary one: the PM
read-back and every gate of the stage still run, and the stage's status move is checked again as
on any resume. When the reads fail because a person took the ticket back in Jira and the pilot has
nothing of its own, the assignment poll releases it (see Discovery, decisions and intake).

A QA stage on the browser route runs for up to 90 minutes, and the worker is told that limit.
A Jira/Azure repair also runs for up to 90 minutes. Other stages keep their existing limits (45
minutes for Jira/Azure stages, 60 for GitHub delivery stages).

Ellis does not investigate a timed-out run whose saved result the stage accepted: that
investigation resolves from the accepted result.

Stopped work is counted by the cause the harness itself recorded. It is counted as needing a
decision only when its park reached a person, it is under a hold, it lacks authority or it is a
release-marker refusal (a published park still decides first). A park
waiting on a release is a prerequisite, a write of unknown outcome is unconfirmed, and a status that
names its own cause (failed, interrupted) keeps it. Work with no recorded cause is shown as exactly
that, never assumed to be a decision (`server/scheduling/stop-cause.ts`). Work whose exact stop a
harness repair in progress covers is counted as awaiting repair, in place of a failed, interrupted
or unexplained stop only (see Repair wait under Incident ledger).

Ellis's follow-ups close when the work they are about finishes, and only real trouble reaches
Morgan or Joe:

- An investigation of a failed worker is kept as history once the delivery it ran for is
  completed or cancelled, or its Jira/Azure ticket is complete. A Jira/Azure stage worker is
  recorded without a request ID: it is investigated on its own, and a later completed run of the
  same ticket stage settles its read failure.
- A read-only run that the provider refused because the account reached its usage limit is
  recorded as a provider limit, with the time the provider says to try again, and is not
  investigated: an investigation would run on the provider that is refusing work. A writer the
  provider cut off the same way keeps its effect of unknown outcome and is investigated as before.
- A failed run of Harper's follow-up about an investigation is not investigated
  (`server/it/investigations/follow-up-request.ts`). The stop it is about already has its
  investigation, and a new one per failed follow-up would never end. The follow-up stays failed
  on its own record.
- Harper keeps later corroboration with the original recommendation. Further proof
  from a counted incident and evidence-only updates to the same proposed instruction
  stay private. A recurrence after a provider closes an improvement calls for coverage
  review. Automatic improvement filing requires the original destination, project grant
  and independent incidents. Repository guidance requires Joe's approval.
  Filing binds the displayed revision and repository at submission and before issue creation.
  A change to either binding or a missing binding needs fresh approval before a new send.
  An earlier dispatch still follows its original read-back path. Declining keeps the private evidence links.
  Before a create, the harness checks existing recommendations, installed rules, issues,
  pull requests, pending writes and verified completed repairs linked to the requested work
  and its incident. A possible match prompts a coverage review. Reconciliation keeps the
  original marker, writer, destination and any saved provider receipt. The saved recommendation
  stays covered after an edit, including when older sends kept only its title and marker.
  Retirement still allows the original issue to be recorded when the proposed publication matches
  the saved send. Closure is checked in the original provider and repository so only the
  owning issue can release improvement capacity.
- An unpublished recommendation for the Office can still ask Morgan to route a fix after
  the Office has shipped it. An operator who has checked the regression can record coverage
  with `POST /api/commands?project=<id>`, action `close-office-improvement`. Supply
  `resolution` with the recommendation's `id`, source `repository`, `digest`, single
  `incident`, and `completion` (completed checkpoint ID or delivery merge SHA), plus the
  Office `pullRequest` number, its exact merge `commit` and the review `reason`.
  The Office checks GitHub and the running release, then rechecks the original work and
  recommendation. Pending writes, publication history, changed evidence or an active
  diagnosis prevent closure. The original failure and review history remain available.
  Harper confirms the follow-up on the next pass. No issue, maintenance run, lesson or
  delivery grant is created. Repeating the same evidence preserves the decision. A new
  incident or additional evidence goes back to Morgan for review. Existing trial requirements still apply.
- The IT diagnostics a worker prompt or Ellis's chat carries are capped at a fixed character budget
  (`server/it/bounded-diagnostics.ts`). The follow-up the run is about is kept first, whether the
  run is the investigation itself or Harper's follow-up about it, then follow-ups that are not
  investigations, then the newest investigations. Follow-ups and retry budgets left out are counted
  and earlier reports are reduced to their time and follow-up count, so a long investigation
  history cannot push a prompt past the provider's input limit.
- An investigation of a run the provider refused at its usage limit is kept as history once a
  later run on that provider has completed. The refused run is not repeated, no lesson is
  recorded, and a retrospective queued for it is dropped, whichever rule closed it, unless it is
  running now; one waiting to retry a failed attempt is dropped too. The refusal was the
  provider's.
- Ellis removes a failed read-only learning attempt from current follow-ups when Harper
  accepted a later attempt for that same request. The accepted report, claim, worker and
  execution receipt must agree. The failed attempt stays in history and no recovery lesson
  is created about the retry or the withdrawal of its proof. Missing or conflicting proof
  restores the follow-up, even when the underlying ticket has finished.
- An investigation whose source is a failed run of Harper's follow-up about an investigation is
  kept as history (`server/it/investigations/follow-up-source-resolution.ts`), without waiting for
  its ticket to finish. These were saved before such a run stopped being investigated. The stop the
  follow-up was about keeps its own investigation. No lesson is recorded and a retrospective queued
  for it is dropped, whichever rule closed it, as for a provider refusal. Harper's follow-up
  reconcile drops it too, since it runs ahead of the ledger. One with a proposed Office fix stays
  with Morgan and still records its changes.
- An investigation of a failed run of any other hand-off Harper sent is kept as history when the
  follow-up that hand-off is bound to needed input as the run ended and has since moved on
  (`server/it/investigations/moved-on-handoff-resolution.ts`). Harper never runs a hand-off again
  under its id, so nothing else could settle it. The follow-up's first change away from needing
  input after the run ended is the receipt, and a later return to needing input does not undo it. A
  source that is no longer retained counts as moved on. Harper and the IT ledger both drop a
  retrospective queued for the investigation and record no lesson. One with a proposed Office fix
  stays with Morgan, and a leftover-helper failure is diagnosed once first. The rule is read last,
  so an investigation another rule settles keeps its receipt. Only a follow-up that records needing
  input qualifies: one about a recovery, a feature or an orchestration improvement. A hand-off sent
  for a follow-up that was only unresolved (a parked ticket, a stopped maintenance run, a failed
  message) is not covered, and its investigation stays with Morgan.
- When that hand-off investigation has already lost its queued retrospective, failed read-only
  attempts for the dropped batch can also move to history. The Office reconstructs the request
  from its saved learning event, checks the original hand-off receipt again and leaves current
  or ambiguous work alone. This does not record a successful retrospective or a new lesson.
- An old blocked nightly checkpoint is settled by a later night that completed.
- On a hands-off project one stopped daily maintenance run whose automatic read-backs are used up is
  not put in the outbox while the next night's run is not yet overdue (26 hours), provided the night
  before ended in a completed run that re-observed its sources: the next scheduled run takes it over
  without a person. It stays in the maintenance view with its error. A second stopped night in a row
  reaches a person as one item, the later run's; a night that ended only in a read-back or in
  never-started retries counts as stopped (`server/maintenance/single-missed-run.ts`). Weekly runs,
  projects with no automatic read-back and projects that are not hands-off are unchanged.
- A daily checkpoint ends as its maintenance run did: the coordinator tick copies the run's status to it.
  That tick does not run while a deployment holds the fence, so a service that restarts after the run
  completed and before the copy gives the checkpoint its run's result and end time at start-up
  (`server/store/interrupted-work-recovery.ts`, `server/maintenance/checkpoint-outcome.ts`); with
  coordination off or the project paused it is left for the tick, which waits in the same cases. A
  working checkpoint whose run is not completed, has no end time or belongs to another checkpoint is
  handled as before: interrupted for read-back, unless its run is still queued and clean.
- A stopped daily checkpoint whose one linked run the harness itself completed is closed by the harness
  on the next coordinator tick, keeping the earlier failure in the run's read-back step, when nothing of
  its own is in flight and no Office write is unsettled (`server/maintenance/completed-checkpoints.ts`).
  The run's receipts are judged by the rule it was accepted under: every receipt verified, except that a
  completed Brain run may carry a write the worker reported as refused before it took effect. A write
  of unknown outcome always leaves the checkpoint for read-back.
- Harper and the Brain maintenance worker distinguish publication, native completion,
  capture decisions and cleanup. A lookup failure leaves missing facts unknown. A later
  verified closeout cannot fill gaps in the original execution history. Check the original
  run and publication IDs, merges and completion receipt before proposing any next step.
  Escalate unfinished published work to the Office without repeating it. The worker
  receives applicable project maintenance guidance through the existing lesson selection.
- Brain maintenance keeps client-specific decisions and outcomes in private evidence, including anonymized reports. This overrides the older historical-report instruction in the retained handover. The author publishes only independently useful guidance with its conditions, evidence and limits. The independent reviewer checks the note, metadata, examples and links for engagement details.
- A blocked Brain nightly checkpoint whose own run did finish is closed by the harness, not by the
  worker's notes: Brain's gate file must show that date published by the run's own session, the
  accepted read-back must cover every call and receipt, and git itself must show each published pull
  request merged into the target branch with no remote branch, local branch or worktree left at its
  head (`server/maintenance/brain/published-cleanup.ts`). The worker's follow-up notes have no
  fixed format and are never parsed by that legacy path.
- An operator can archive one failed native attempt after three exhausted reads.
  The archive checks the exact historical recovery
  hold, native failure, inactive work and unchanged provider evidence again at execution.
  The catalog issue needs fresh, complete session ownership coverage. Competing work,
  unsettled writes and an outstanding diagnosis or retrospective hold the archive.
  A `failedNative` disposition leaves its checkpoint, counters, evidence gaps and failure
  intact. It cannot become a completed follow-up, generate a new blocker lesson or
  trigger a retrospective.
  A future scheduled run must still check live state before repeating any work.
- An operator who accepts incomplete history for one exhausted Brain run can request
  [verification of its original publication](history-retirement.md#published-brain-run-with-missing-office-history)
  with `completedNative: true`. Office requires an unambiguous checkpoint and a matching
  report author, publication and file list. When later attempts cite that native ID,
  each needs its own completed Office claim, a pre-dispatch observation of the
  original active run and an [independent refusal receipt](history-retirement.md#a-later-worker-reported-the-same-active-run).
  The Office binds all those records to the request and checks them again after
  reading the publication. Only the original checkpoint receives credit. The
  disposition and verified completion commit together. All failed histories remain
  available, and this path never retries work or sends a completion notice.
- Other explicitly retired `incomplete-history` Brain attempts can separately record verified native
  completion after its original worker ended (`server/maintenance/brain/retired-completion.ts`).
  The exact date, run and original worker author must match; the native publication ID must match
  its completed follow-up. The native report at `nightly/reports/<run>.json` must match the gate's
  digest. This bounded path requires the completed follow-up shape (steps, captures and cleanup),
  reads capture disposition metadata without opening bodies, verifies each capture's publication
  hashes against the completed PRs, and checks the exact merged PR heads, merged file bytes and
  branch/worktree cleanup. Missing or incompatible evidence leaves the attempt unchanged.
  Active native work, Office workers, claims, recovery or unsettled Effects still block it. Reads
  are revalidated before the local transaction. The run and checkpoint become completed once,
  with a separate `nativeCompletion` marker and an explicit historical-evidence warning in Team
  updates. Original steps, uncertain historical receipts, errors, end time, retirement and retry
  history remain intact. This does not certify complete original execution coverage, settle any
  Effect, dispatch a worker or claim a new nightly. `lastDaily` advances only to the completed
  native slot; the next scheduled date and native retry budgets are unchanged.
- A blocked Brain run that provably never started is tried again by the harness, not read back by a
  model: its worker returned no receipt, the nightly gate reads exactly as it did before dispatch for
  the same slot with nothing active, and the primary checkout is at the same commit with the same
  uncommitted changes (`server/maintenance/brain/not-started.ts`). It is retried after five minutes, at
  most six times for one checkpoint; after that, and for any run that left a receipt or moved the gate,
  the ordinary read-back applies. A worker's session inventory request reads again for up to ten
  seconds while the inventory is incomplete; a newer incomplete read still replaces an older complete one.
- A Brain native run that an earlier worker left active is released by the next night's worker, not
  by the harness. Brain's gate refuses every claim while a run is active, so one stopped run would
  block each night after it. The Brain prompt (`server/maintenance/brain/stopped-native-run.ts`)
  lets the worker record that run failed under its own ID, with Brain's `failed` command, only when
  terminal evidence matches the run's author session. A fresh, complete session inventory and
  current process evidence must confirm the author has no live worker or process. The run must
  also have published nothing (no pull request, pushed branch or published outcome) and left no
  work (no checkout registration, worktree or branch of its own, and a clean primary checkout).
  The worker then claims once. Brain's one-hour backoff normally refuses that claim, the night
  ends `skipped` with the reason Brain gave, and the next night claims normally. The release
  explanation goes only in the result summary and ledger. That
  night's work is not made up the same day. A live or unknown author, a publication or work the
  run left, and a release Brain refuses or `status` does not confirm stay blocked for a person
  because a later night could otherwise publish the same work twice. The harness adds no check
  of its own.
- A blocked Brain nightly checkpoint held for a harness repair is resumed, once the fix runs, only by
  its native read-back (`reconcile-native-checkpoint`; see A checkpoint's resume under Incident
  ledger): one read of the native gate, no model run, and the checkpoint is completed only from a
  native completion that already exists. A checkpoint retry and a maintenance reconciliation are never
  queued as a repair resume. Once the repair wait lifts, IT's ordinary checkpoint recovery applies again
  and, with budget left, can queue a retry beside the resume, which can lead to a paid maintenance run.
- A session log is read from a captured clone that shares the log's blocks: the service opens the clone
  inside a directory only it can read, removes its name at once and reads from that descriptor, so capture
  does not grow with the log's size and nothing is copied (`server/workers/session-context-clone.ts`).
  For the moment between the clone and the unlink the clone has a name; a capture directory left by a
  service that died then is removed by a sweep at start and every five minutes after, once it is older
  than a minute
  (`server/workers/session-snapshot-cleanup.ts`). Hosts without the clone primitive keep the byte copy.
- Office collects native sessions, their context and Git checkout identities in a reusable
  background worker. A refresh makes one round trip from the service, so a busy service loop
  cannot delay each session read in turn. The 45-second ownership window starts before dispatch.
  Office applies current worker claims on receipt. A failed scan leaves ownership unverified and
  the next refresh can start a new worker.
- The session inventory is complete when every Codex process is explained: by a session transcript it
  holds, by being a running Office worker, or by descending from one of these. Three kinds of process
  that hold no transcript and cannot work in a checkout are explained by what they are: an exec-server
  running nothing (`server/workers/idle-exec-servers.ts`), the desktop app's read-only memory writer
  started by its Computer Use service (`server/workers/computer-history-writers.ts`), and a
  `codex login status` query such as the Office's own health check runs
  (`server/workers/login-status-queries.ts`). Each is recognised by its exact start-up arguments, never by
  words in a prompt. The exec-server check accepts configuration overrides and named
  `--enable` flags before the subcommand. A child process disqualifies the server, and
  a bare interactive CLI still needs independent session evidence.
- Claude’s native active list covers interactive sessions and working or blocked background tasks,
  including those between processes. When a completed task still reports a busy process, the Office
  keeps the background session active if the task, process and session identities all verify.
  Incomplete or contradictory identities leave ownership unverified.
- A session shown actively working or waiting on the exact ticket is reported as `owned` for every
  provider, ahead of incomplete or expired coverage. The shared ownership gate (`assertOwnership`)
  stops quota recovery, covered-alert closeout and saved-implementation
  continuation only on `owned`. Missing, expired, unavailable or uncertain
  coverage is unavailable context: that work continues under its claim, holds and own read-backs.
  Worker guidance says the same for every provider. Recoveries that check for `clear` themselves
  keep that rule.
- After the Office starts, a queued harness request that reads the shared session inventory waits until
  the inventory has been complete once, so a cold first read cannot spend it
  (`server/scheduling/inventory-startup-wait.ts`). These requests wait:
  - `resume-discovery`, `reconcile-implementation`, `reconcile-validation`,
    `reconcile-scope-repair` and `cleanup-merged-candidate`;
  - `reconcile-preparation` and `reconcile-closeout` with a head;
  - `reconcile-base-update` for a bound board preflight, the completed writer of a stale base update,
    or the original quota writer with missing settings;
  - `reconcile-review` whose head names the exact declined technical-review worker for the stopped job,
    or a reviewer for a blocked PR review that cited an uncertain operation.

  Work that does not need session ownership can continue. Ordinary issue pickup
  and new writer claims also wait for the first complete inventory after startup.
  The startup wait ends at the first read with complete coverage.
  A headed recovery of a declined technical review, stale base update, quota base update with
  missing settings or draft-comment omission check also waits before claim for fresh, complete
  inventory that confirms clear candidate ownership. This wait can return as inventory or ownership
  changes. The request's own ownership check still runs at execution. A startup wait alone records
  no stopped work. A hold on the request's key and a pause or drain keep their own subjects.
- A Brain result stops for read-back when it is blocked or reports a write whose outcome is unknown.
  A write refused before it took effect is a known outcome and does not stop a completed run.
  Morgan receives the last read-back summary, open or changed effects with their latest saved disposition
  and a bounded evidence excerpt, and the scheduler's provisional next observation when one remains.
  Earlier checks stay in the store. A prior disposition only guides
  attention. Each timed check still covers every original call and saved receipt with fresh evidence.
  Reconciliation never replays a write or establishes native completion on its own.
- Harper can use one knowledge claim to review two [routine completions](knowledge-loop.md#when-harper-runs)
  together. Each keeps its own evidence and outcome. Blocked work receives a separate review.
- A failed project refresh or assignment read is retried by Ellis; Morgan is told only after
  three failures in a row. While a GitHub quota hold stands neither is retried or counted (see GitHub
  quota hold). The Azure monitor's reads are read-only, so a lingering helper is not
  treated as a possible write.
- Harper hands a blocker follow-up to Morgan as one read-only diagnosis at a time
  (`server/knowledge/handoff-admission.ts`, from `reconcileBlockerFollowups()`). While its request is
  queued or working, or its claim or worker is still running or stopping, nothing more is sent for that
  follow-up, whatever its detail says. Once it closes, another is sent only if what is due changed. For
  an IT recovery that is a new needs-human episode: an observed exit (IT retrying, or resolved) and a
  return. For the project refresh and assignment reads it is also a change between a temporary read
  failure and any other failure, the two kinds of advice Ellis gives Morgan. Issue 592 widened the temporary
  reads to gh's 408, 429, 499 and 500: a recovery still needing a person whose saved diagnostic is one of
  them, with its key recorded under the former category, gets one more read-only diagnosis once its
  earlier hand-off closes, and none after that for the episode and category. For a stopped maintenance run
  it is the run's own stop: the status and stage it stopped in and when it ended
  (`server/knowledge/maintenance-handoff-key.ts`). A run stops in its pump, or at start-up recovery if it
  was left working, and is never pumped again: both pumps take only queued runs. A read-back adds a step
  and rewrites the run's error in its own words, and the run's only later status is reconciled, which
  is not handed off; supersession and source loss also end its hand-offs. So a stopped run is diagnosed
  once, however its read-backs word the blocker or whichever write they still find unverified: Morgan
  owns the follow-up, and a different write found during the same stop is for Morgan's read-back to
  diagnose (Joe's decision, 2026-11-25). A changed prerequisite reaches Morgan through the run that
  replaces it, once that run stops, under its own follow-up. A key saved before this rule came from that
  run's only stop and is read as it on the follow-up's first reconciliation. For anything else it is the
  requested action without provider occurrence details such as GitHub's request ID and timestamp.
  Each send has its own id. A diagnosis that started is never settled: one a restart interrupts keeps
  its session, any answer and the interruption, and unchanged material sends nothing more. Queued
  requests that never started are settled as failed, with the reason and the id of the hand-off kept
  (`supersededByHandoffId`), when the store opens (before start-up recovery) and on every
  reconciliation; nothing is deleted. The scheduler reads them as history that only their own
  conversation's writes, receipts and claims can hold back, not a write of their ticket's delivery
  (`supersededHandoff` in `server/operations/stale-records.ts`, used by `scheduledWork()`). A failed
  person's message is read back by whichever request is queued or working for exactly that original,
  Harper's kept request first (`pendingReadback()` in `server/conversations/conversation-recovery.ts`).
  One IT already tracks is read back through IT's recovery, with its backoff and three attempts
  (`readBackConversations()`); IT adopts the live replacement of a settled request it remembered without
  spending an attempt (`recoverAttempt()`), and neither Harper nor IT queues another while Harper's
  earlier read-back of it is still stopping. The first open after upgrading changes an affected store,
  so a failed activation then stops at rollback eligibility rather than rolling back; an older build
  skips the settled rows but would send again for a new provider footer, so a downgraded store stays
  fenced or offline until a build with this rule resumes it. An older build also reads a maintenance
  follow-up's stop key as new: once its last request closes it can send once for that follow-up, and
  again for each later rewording.
- Session visibility and service status probes are informational and stay with Ellis. They are
  listed but not counted as follow-ups, and do not by themselves show Ellis as retrying, even while
  such a watch is being retried or once it names Morgan. Any other recovery in progress, and anything
  waiting on Joe however it is flagged, is counted. Probes are
  raised only for services the project uses. A confirmed logout still reaches Joe, and work that
  needs a complete session inventory reports its own block.

A Jira/Azure developer stage (implement or repair) on Claude that is stopped by its time limit
is continued, not restarted or reconstructed: the next run resumes the stopped session's
conversation under its own session ID, in the same worktree, and is told to check what is
committed and finish what remains. The worktree must still be on the ticket's branch and hold
the accepted commit. A stage is continued at most twice, each with a fresh time limit; after
that, or after any other kind of failure, it stops as an interrupted stage. If the ticket was
already recorded as interrupted, the next resume continues the session instead of reconstructing
the stage. Codex stages are not continued this way; a Codex worker's saved completion checkpoint
is used instead.

A stage worker that produces no output for 20 minutes is stopped as stalled, whatever its time
limit; a stalled Claude developer stage is continued like one that reached its limit. A Claude
worker is stopped with an interrupt first, so it ends its turn and records where it stopped; if
it has not exited five seconds later its process group is terminated as before.
What the worker prints in answer to that interrupt is not treated as its own completion of the
assignment. A read-only worker stopped as stalled is retried like one that timed out.

This policy is not a new automatic retry budget. Existing feature, delivery,
maintenance and investigation limits remain authoritative. Special historical
continuations keep their already-bound evidence and approvals; this baseline
neither replays nor retroactively upgrades them. Retiring incomplete history is
an explicit record-bound administrative decision, never proof of success or a
fixed cause.

## Operations, communication, leadership and learning

Harper groups accepted observations and direct triggers by typed subject before dispatch. Routine progress waits for completion. A changed decision, finding, verified result or new stop after progress can run immediately. One combined report records the terminal outcome, distinguishing cancellation from delivery. Repeated reads do not spend a review. See the [producer inventory and rollback](knowledge-loop.md#when-harper-runs).

Joe can [reopen a declined lesson filing](knowledge-loop.md#what-joe-decides) for local review.
This keeps the lesson's tier and previous decision on record. It does not queue a GitHub operation.

The learning queue also checks older, unstarted batches containing a single recovery. It can link the batch to a later retirement or maintenance stop report when the original observation, current owner proof, saved facts and completed worker all agree. The scheduler repeats this check before claiming and charging. Maintenance saves the original batch with the report and attempt IDs in `recoveryCoverage`. It leaves claimed, attempted, frozen, mixed or ambiguous inputs in place and preserves the original report and budget history. A material decision recorded after the report can receive its own review when it has separate keys and references. Recorded progress still prevents reconciliation of the historical batch.

The intake listener records each automatic decision. A successful pickup queues its job. Harper receives evidence of holds and ownership decisions, including a later transition from a prior decision to Ready.

```mermaid
flowchart TD
    SCH["Shared scheduler and configured cadence"] --> OBS["Provider observations and project maintenance"]
    OBS --> NAT["Native project workflow: identity, scope, budget and publication gates"]
    NAT -->|Failure| EL["Ellis: scoped read-only diagnosis; supported service recovery"]
    EL -->|Only human can resolve| HU["Existing outbox decision / access question"]
    SCH --> CO["Human / team conversation with registered project context"]
    CO --> OWN["Route implementation to Morgan; advice stays advice"]
    SCH --> AV["Avery: scheduled weekday goals review and explicit advice"]
    AV --> GO["Goals, priorities and scoped handoffs to Morgan"]
    EV["Accepted work, blockers and conflicts"] --> CAP["Harper: existing learning opportunity capture"]
    CAP --> RET["Budgeted retrospective / curation and lesson proposals"]
    RET --> DEC["One weekly digest in Questions for you; existing accept / decline / revise and installation policy"]
    DEC --> LES["Relevant active installed lessons and assignment lookups"]
    LES -.-> CO
    LES -.-> NAT
    LES -.-> OWN
    EV --> NOT["Configured merge / goal / direct notices"]
    NOT --> SEND["One durable Slack send; confirmed from its send receipt"]
    SEND -->|No coherent receipt| RB["Read back same intent; never resend blindly"]
    EV --> TIME["Confirmed work segments, queue time, usage and cost evidence"]
    TIME --> PUB["Configured guarded publication and read-back"]
```

A question in chat or the outbox keeps its own draft and submission ID. Talking about a
stopped GitHub delivery, hours, an assignment or an approval never queues an inventory
refresh or authorizes a retry. Automatic recovery runs independently of chat.

The composer names each available check. A GitHub inventory alert can request an
inventory refresh, a mailbox alert can request intake, and a blocked Jira/Azure pilot can
request its own guarded resume. The Office queues these requests in the transaction
that finishes the reply. A pause, changed target or competing request prevents the
handoff while preserving the answer. The pilot offer also depends on the current
project hold, approval, claims and any unconsumed QA handoff. Ellis reports
whether a fresh check finished before answering. Maintenance verification
reads the eligible original run. Slack verification checks the original delivery without
sending again. Approval, saved-plan and implementation decisions keep their own controls.

While a Slack delivery is uncertain, Morgan's verification owns the original message's
outbox item. The Office accepts one pending request. A queued reader that finds the
same delivery already confirmed acknowledges it without another lookup. Confirming a
delivery leaves any missing Ellis handoff open and preserves Morgan's saved answer.

The CLI's optional `--recheck` uses the same rule. The Office returns an exact duplicate
before checking current availability and rejects a changed submission under the same ID.
Queued historical questions remain readable. Their old recheck flag cannot trigger a
general refresh.

When Morgan asks Ellis to check operational evidence, the Office saves Morgan's answer and
queues one bound handoff when Morgan finishes the request. The IT scheduler claims the
handoff with its own conversation ID. Ellis's read-only reply returns to the original
conversation. A failed or interrupted Ellis handoff stays stopped and leaves Morgan's
answer intact. The original thread shows Ellis's disposition and the incident ledger
records the stop. Joe can ask Ellis a fresh direct question if more evidence is needed.
That new question has its own disposition. The earlier stop remains visible in the
incident ledger and scheduler.
Avery's structured goal reports keep their existing CTO route.

For a historical Morgan request stopped by the former inline lane refusal, the operator
can POST `{"action":"recover-it-handoff","messageId":"ORIGINAL_ID"}` to
`/api/commands?project=PROJECT_ID`. The Office checks the exact delivery claim, ended
worker and single certain saved answer naming Ellis. A competing claim, a prior reply,
an unsettled effect, a pause or a drain holds recovery. A prior verified settlement
holds admission and leaves the missing Ellis reply visible. An ended read-back
without evidence of resolution can be followed by
the eligible Ellis handoff. The command returns the existing handoff after admission.
Once Ellis's bound reply carries a certain receipt for the exact original question,
the outbox and queue read the original failure as history. The original records
stay intact. Morgan's request, maintenance and Slack do not replay.

A Slack send is confirmed from its own send receipt when the receipt is a coherent Slack message link for the saved target: a `D` conversation for a person, the saved channel for a channel post, and a timestamp no more than five seconds before the delivery was saved (`server/conversations/slack/send-receipt.ts`). The text is not read again. Only a send whose receipt is missing or not coherent, such as one that ended without a result, is read back; nothing is resent.

For Slack read-back, the harness compares the message's own text from its saved channel and timestamp. A connector may return a link preview as a separate field. If detailed history or a thread combines the two, the reader requests concise history in a narrow window around the timestamp and checks the exact entry. For a DM it addresses history with the verified user ID and checks the observed conversation ID. A flattened or changed body that fails comparison keeps the original delivery uncertain. Recovery reads the same delivery without sending again.

Harper supplies advisory guidance across roles; exposure is not proof of use or
improvement. Delivery results use the `knowledgeCitations` array for exact
references from supplied lessons or recorded excerpts and a brief explanation of
the concrete action each informed. An empty array is valid. Activity counts one
citation event per assignment only when the harness accepts a passing stage,
using the original completed worker result before harness additions. A Codex
result completed from its checkpoint retains the exact checkpoint digest.
Re-accepted QA and recovered Jira attempts retain the original worker link.
Assignment detail shows the accepted references and explanations.
Feedback and curation run asynchronously and cannot block delivery. A proposal
confers no publication authority. Repeated mechanical defects belong in code
and behavioral tests.

Only a new eligible Harper suggestion can carry an explicit sender grant from
the accepting review. After project coordination the existing Office tick may
start one background request, counted by the deployment fence. The service
checks the project and Brain holds, private source, grant, destination and
receiver release. It dispatches through Effects once per grant and practice.
A proven pre-launch refusal can resume. A matching status read confirms the receipt. Uncertainty permits readback only.
Brain owns private intake, nightly curation and any later publication.

Avery's scheduled review is at 5 PM America/New_York on weekdays. Project
maintenance and learning follow their own configured cadence and budgets; no
chart adds a new scheduled job. Slack notices are configured separately, with
no automatic backfill or resend. A Slack delivery left unconfirmed by an earlier
run of the service is checked once per release without a person asking, as
scheduled work behind what a person asked for: read-only, nothing is sent. One
holding a coherent send receipt is confirmed from it and any other is read back;
one that still does not match keeps its outbox item and its original error
(`server/conversations/slack/reread-uncertain.ts`). A notice whose delivery is
unconfirmed is listed in the outbox once, as that delivery's read-back. Pauses stop new work and retain resources until
termination is confirmed; drains let already-claimed work settle. UI timers do
not rewrite actual time or provider usage. Publication and corrections retain
their existing Effects/read-back rules, including the documented absolute-total
hours exception; that exception is not a general resend policy. A GitHub hours
sync that stops before it writes anything has sent nothing: with no write
outstanding for the ticket, that day is not an uncertain write. It is returned to
pending and the current total is written with read-back, with growing pauses from
five minutes up to six hours and no last try; it stays visible until it posts, and
a board changed outside the Office is still never overwritten. A reconcile asked
for such a day does the same at once (`server/time/unsent-time.ts`).

A GitHub board hours update publishes one absolute ticket total. The saved publication lists
exactly which day revisions and seconds went into that number. Immediate verification and later
read-back settle all matching days together. Changed revisions and newly accrued days stay
pending. A matching number alone cannot settle a day. The board, item, field, ticket and saved
baseline must match the publication. The same check can confirm a late first write before the
queued retry, retaining the original miss evidence (`server/time/settle-board-hours.ts`).

After two confirmed misses, the ticket stays visible for Joe. Previously dispatched
corrections retain their original proof and are reconciled by read-back. A missing
receipt does not grant permission to repeat a write.

Board estimated cost (`Est. Cost (USD)`) is an absolute total as well. A cost write whose
outcome is unknown is read back every five minutes. The attempted value on the board
verifies it. A read that starts at least ten minutes after dispatch and still shows the
previous cost confirms a miss. On the first confirmed miss for a ticket, the Office records
the attempt as not landed and queues one fresh attempt. Publication checks the board again
and settles the entry without sending a write if the intended total is already present.
The Office keeps the first attempted value so it can recognize a late landing as its own
write. A second miss exhausts automatic resends and leaves the entry uncertain. An unrelated
board value also leaves the entry uncertain. Scheduled read-back continues and can settle
the entry automatically if it later sees the intended total (`server/telemetry/cost-readback.ts`).

After two confirmed GitHub hours misses, only Joe may authorize one
correction. The local operator command `inspect-hours-correction` takes
the exact project, ticket key and entry ID. It checks the work log, the
last verified total, both misses and the unchanged board field timestamp.
Inspection grants no authority. With Joe’s approval, send the returned
grant and `approved: true` in `approval` to `approve-hours-correction` for
that project and key. The scheduler rechecks the measurement and board,
then uses one Effect per missed publication for the absolute total.
A changed proof stops the write. An uncertain dispatch gets read-back
only. Ordinary reconciliation and automatic retries gain no authority.

Jira worklogs are published through Effects in `server/time/jira-worklog-effect.ts`.
Each attempt gets a fresh ledger publication and its own Effect
(`jira-worklog:<projectId>:<publication id>`). The publication is saved as prepared and the day
reserved before Effects runs; the identity and worklog reads are its preflight, and the
publication is saved as dispatching before the one TWG add or update. An attempted write whose
outcome is unknown is settled only by read-back, never resent. A verified Effect whose ledger
record was not finished is completed from its saved receipt without calling Jira. `reconcile-time`
queues a day to publish again only when no write can have been dispatched for it: no known
worklog and no attempted publication or Effect. An interruption during the preflight reads now
holds the day until `reconcile-time`, which requeues it with no Jira call unless the day already
has a known worklog, which stays held for a person. Publications saved before this change keep
their original read-back. The GitHub absolute-hours exception above is unchanged.

### GitHub call accounting

Each running Office instance counts its own GitHub CLI calls over a rolling hour (`server/github/`).
Counting refuses and reorders nothing; the quota hold below reads its samples and refusals.

- **One spawn path.** `server/workers/spawn-command.ts` is the only place a subprocess is spawned, behind
  the pre-dispatch cancellation and live-provider guards. `command` (`server/workers/process.ts`) sends a
  `gh` call made inside a bound Office context to that Office's metered runner, and spawns everything else
  directly. The metered runner (`metered-runner.ts`) hands each `gh` call to the raw executor exactly once,
  with the caller's hooks, and never consults the context, so a process is counted once whether it came
  through `command` or through the injected runner. Other programs pass through uncounted.
- **Binding.** HTTP requests and the service timers run with the runner bound (`server/index.ts`,
  `call-scope.ts`). `Offices` also passes the same runner to each Engine's GitHub monitor and to each
  Coordinator, which hands it on to delivery, merge notices and the rest. The GitHub login probe uses it;
  public status checks and the other login probes keep the base executor. A call made outside a bound
  context (start-up) is spawned directly and not counted. A worker's own `gh` calls are not seen.
- **Sources.** Work is labelled where it runs, and nested reads and Effect read-backs inherit their owner:
  `monitor` (the GitHub monitor's poll), `pipelines` (the workflow read after it), `assignments` (the
  assignment poll and assignment reads), `bot-adoption`, `alerts`, `discovery`, `dependency-refresh`,
  `pr-observation` (the poll's PR observation), `merge-notices`, `pump`, `delivery:<stage>` (a delivery step,
  by the stage it started in), `it`, `health` (the GitHub login probe), `quota` (rate-limit samples), `time`
  (hours publication, read-back and unsent release, and an hours reconciliation no scope owns), `cost` (cost
  publication and read-back, and a cost reconciliation no scope owns) and `other` (a bound call no scope
  named). Scheduled time and cost callbacks name their configured project. Ellis's tick is `it`, and so is
  every call of a harness request IT saved as its recovery, through any scope nested in it; a request IT's
  recovery joined is counted once.
- **Units.** For each source and endpoint family (fixed labels such as `pulls`, `pull`, `check-runs`,
  `graphql`, `monitor-pr-graphql`, `gh-pr`): CLI invocations, observed HTTP attempts and successful pages,
  full responses, authorized 304s (each a response and a revalidation), stated rate-limit refusals, other
  failures, opaque operations, and invocations whose traffic is unknown. Slurped pages are counted from the outer envelope.
  High-level `gh pr`, `gh issue`, `gh auth` and `gh run`, and a failure with no stated answer, record the
  invocation and mark its traffic unknown. A refusal is GitHub's stated rate-limit refusal, by the rule the
  login check uses, with a credential failure taking precedence, whether gh states it or an HTTP 200
  GraphQL body's `errors` does. A direct GraphQL query also adds the `points` its body's `rateLimit.cost`
  reported, including on failed queries. A missing or malformed cost adds one `unknownCost` and makes the
  point total partial. Each page of the project-board read requests only `rateLimit.cost`, so it records
  points under its caller without adding a quota balance sample. Opaque commands retain unknown traffic.
- **PR inventory families.** Every page of the monitor's open-PR inventory is `monitor-pr-graphql`, root or
  child, by a fixed operation marker that survives a pinned owner. A review continuation, a head read by OID,
  a suite continuation and a run continuation each also count in `prChildInvocations` and, when it succeeds,
  `prChildPages`: root invocations and pages are the family's
  totals less those. A PR's terminal REST read (`server/github/pr-transitions.ts`) is counted as
  `pull-terminal`, `pull-reviews-terminal`, `check-runs-terminal` and `statuses-terminal`, so recurring
  `pull`, `pull-reviews`, `check-runs` and `statuses` under `monitor` should stay at zero. No argument,
  path, header, body, field or credential is kept. The first root page of a refresh also carries the
  repository's open-issue list, in the same request and family. `issues` under `monitor` therefore counts
  only the REST list read after a page that could not prove its list complete; `issue` stays the read of
  one issue by number.
- **Rate limits.** One `gh api rate_limit` sample serves every project, at most once a minute while the
  Office has a GitHub project, and none while the fence is held or polling is off; GitHub does not count that
  endpoint against the REST limit. It reads core and GraphQL `limit`, `used`, `remaining` and `reset` with
  the time observed. Headers on an `--include` response count for the resource they name. A GraphQL body's
  `rateLimit` (`limit`, `used`, `remaining`, `resetAt` as epoch seconds) counts for GraphQL with `body`
  provenance, before that response's headers. A failed sample keeps the last reading and records only that
  it failed.
- **Report.** `/api/health` carries a `github` block: the service instance, when collection started, the
  covered interval and whether it spans the full hour, totals, sources with their families, and the same
  counts by configured project ID. Calls without a project scope appear under `office`. It also reports
  the latest core and GraphQL readings and what was used within each reset window seen. It is read from memory, so
  reading it calls no provider. A restart starts a new ledger: the first hour after a deploy is partial.
- **Merge-notice candidates.** In GitHub health, `mergeNoticeEvidence` shows the issue key, pull number and
  timestamp of each observation by project. Use it alongside the merge-notices source and endpoint families
  to explain repeated verification and issue checks. Each verification identifies whether the shared inventory
  was complete, failed or absent. Events record method entry and decisions. Provider pages
  and opaque calls are counted by the call ledger. The cooldown event gives the actual deadline. A later
  verification with a matching, expired PR-wide or issue-specific wait contributes one observed expiry recheck.
  A reopened PR clears its waits. Each project keeps up to 4,096 events and 4,096 remembered deadlines in memory.
  The rolling hour reports partial coverage after startup or in-window eviction. Deadline evictions can leave
  a recheck unexplained. Keep unmatched source traffic in the residual.
- **Assignment poll timing.** In the same health block, `pollTimings` reports each GitHub project's rolling
  hour in process memory. Timestamps are Unix milliseconds. Each poll lists the scheduled deadline when
  observed, the request's first enqueue, the scheduler's claim, the actual start, each issues traversal
  and board read, completion of the assignment read, the end and the outcome. Joined ticks reuse the
  request. The first due tick appears immediately as `enqueued`; its claim updates the same row.
  A source span begins on first dispatch after quota admission. A direct poll has no scheduler claim. A missing phase is null. A held or failed poll can show
  a partial set of reads. A skip records the claim when present and leaves the poll start empty.
- **Stopped-writer read attribution.** The optional local startup setting `recoveryReadAttribution: { "project": "<project-id>" }`
  selects one configured GitHub project. When enabled, the GitHub health block records the first look, pre-adoption
  reread, post-salvage reread and original PR-create Effect lookup from a scheduled assignment poll's PR observation.
  It reports physical counts and inventory outcomes by poll and hour. A due timer can join an existing queued request.
  Direct, held and IT-owned polls stay outside the attribution. Provider execution, fresh recovery checks and original Effect
  read-backs still run in their existing order. The report holds up to 4,096 poll, visit and list observations in memory.
  Startup, lost observations and late completions can leave partial coverage. Physical completions use the call ledger's
  window. Each purpose shows observed attempts, so a failed paginated call can leave earlier attempts unknown.
  Unmatched traffic stays in the existing source and family totals. Repeat first looks count only in a complete poll.
  They measure how often the repository list was read again. Savings require separate evidence of equivalent fresh
  membership and effective read scope. This setting is off by default.
- **Interpreting the window.** Maxima measure due-to-enqueue, enqueue-to-claim and read-completion-to-end
  (the poll tail) for intervals ending in the window. Gaps between starts and between the oldest source
  times of completed assignment reads include the preceding observation across the hour boundary.
  Active and idle minutes follow the existing GitHub monitor's 60- and 120-second refresh choices, not the
  assignment poll's own idle rule, which also counts intake in motion (see Settled GitHub reads). Time
  before the first decision, or while the timer is fenced or disabled, is unknown. A restart begins a
  partial window. Quiet eligibility, including stability and the ages of complete PR and alert reads,
  remains unmeasured. Compare cost only after a full post-deployment hour with a comparable workload.

### Settled GitHub reads

The monitor reads its open PRs as one batch, and neither it nor the assignment poll reads GitHub again for
an answer that cannot have changed.

- **Idle assignment poll every 120 seconds.** The next assignment check is due 60 seconds after a poll
  ends, and 120 seconds after a completed poll on a GitHub project with nothing in motion that a poll serves
  (`server/scheduling/assignment-poll-interval.ts`). Idle starts from the monitor's own rule: no open PR and
  no unfinished job, parked and stopped jobs included (`server/scheduling/nothing-in-flight.ts`). It also
  needs no latest intake review per ticket that is queued, working, blocked or interrupted; on the legacy
  intake route, no orphaned Ready review whose card is still eligible; no Ready card the last read credited
  to a verified Backlog promotion still awaiting its handoff, unless held; no Backlog promotion or issue
  assignment Effect prepared, dispatching or uncertain, and no promotion verified since the last read; with
  background authority, no bot adoption under way or settled since the last read without a job; on a
  hands-off project with background authority, no alert record under way or unsettled
  (`alert-scan-interval.ts`) and no candidate cleanup the poll retries; and no outstanding Brain
  repair-assignment follow-up. Other Effects (time, cost, comments, Slack) have their own read-backs and do
  not count. A failed or held poll, and every Jira and Azure project, keep 60 seconds. The rule is read when
  a poll ends: work that starts after an idle poll by another path (an operator Start, an IT requeue, a
  refresh that sees a new PR) waits for the check already set, at most 120 seconds after that poll ended,
  and the interval is 60 seconds from the next poll on. A forcing path that clears the next check (pickup,
  assignee or triage settings, activation) still polls on the next tick, also while a GitHub poll is
  running: the poll stamps an empty next check with its start and leaves a cleared one empty. An idle GitHub listener's
  read stays "Up to date" for 210 seconds instead of 150 while its saved next check lies the idle interval
  past the read (`server/office/listener-health.ts`).
- **Read retention after a restart.** Each coordinator tick keeps the latest 25 completed requests for
  each of `poll`, `refresh` and `observe-dependencies`, even on paused projects. It also keeps older reads
  whose scheduler claim is still open or was interrupted. A handler can save its result before the
  scheduler closes the claim. In that window the request itself accounts for the admission during a
  restore drill. A missing request without a completed read claim still leaves the backup unverified.
- **One GraphQL open-PR inventory per refresh.** The monitor reads the configured repository's open PRs
  newest created first through `gh api graphql --include` (`server/github/pr-observation-graphql.ts`): 10 PRs
  a root page, each with its first 10 reviews and, on its last commit, the head's statuses and its first 10
  check suites with up to 50 LATEST runs each. When that commit is not the head (a fork's or a deleted ref's
  head, or no commit listed), its data is discarded and the head's statuses and first suite page are read by
  the captured OID. Reviews continue 50 at a time on the same PR at the captured head; suites continue 10 at
  a time on the head by OID; a suite's runs continue 50 at a time by its node ID, LATEST on every page
  (`pr-head-checks.ts`). Repository, PR, head, suite and commit identity, fresh advancing cursors, constant
  counts, distinct nodes and final coverage are checked for every connection; statuses come from the head's
  plain `status` list, with distinct IDs and context names. A head with more than 1,000 suites, the most REST
  covers, fails before any further check page. A read failure, including partial `errors` or a timeout,
  keeps the prior rows and observation time, sets the status to `blocked`, and records the current error.
  A quota deferral keeps the prior rows and observation time and restores the prior status and error.
  The Outbox keeps the original inventory error, the last successful check and the current check
  state. It names a next check only when IT has one scheduled. The same item records recovery when
  a coherent poll publishes. IT retains project-progress ownership.
  Only a complete inventory is published, and nothing is cached.
  `server/github/pr-observation-shape.ts` gives each PR the REST-built shape: REST casing,
  `[bot]` logins, three-valued `mergeable`, links from closing directives in the full body before it is
  bounded, each review's own commit, LATEST runs in REST's order (descending numeric run ID, each a positive
  safe integer unique to the PR) linked by their `permalink`, then statuses newest first, by context in
  code-unit order within the same second; `EXPECTED` statuses, which REST never lists, are dropped. REST
  leaves that equal-time order unspecified, so a tied pair can show in another order than REST's; no
  decision reads it. A check or review value that is not a GraphQL enum, an unknown PR state, mergeability or
  status state, a missing actor, an unavailable review commit or an invalid run ID fails the read. The
  monitor no longer reads the open-pulls list or a PR's detail, reviews, check runs or statuses each refresh.
- **Open issues on the inventory's first page.** The first root request of a refresh also selects the
  repository's open issues (`server/github/open-issue-list.ts`): one page of up to 100, newest created
  first, as the REST list orders them. The monitor uses the page only when it proves the list complete: it
  is the last page, its count equals the nodes it holds, and every node is a distinct open issue of the
  configured repository with a title and an update time in REST's form. A complete empty page is an empty
  list. Any other page gives no list, never part of one. Then, once the inventory and the Actions runs read
  have both succeeded, the monitor asks the quota check and reads the REST list (`issues?state=open`, every
  page) as it did on every refresh before; a repository with more than 100 open issues always does. Rows
  from the two sources are never mixed, later root pages are unchanged, and nothing is kept between
  refreshes. A row from the page can only say open: an issue that left the list is still settled by its own
  read by number, and a failed read fails the observation. A provider error for the issue selection fails
  the whole inventory request, where the two reads used to fail independently: the observation is blocked
  with that error, with no retry without the selection and no REST list, and the pipelines read waits for
  the next published observation. The REST list is not sent after a failed or held inventory or a failed
  Actions runs read, so that failure or deferral stands in place of a list failure.
- **Current-head check evidence.** A complete selection with failed checks names the effective blockers.
  For a qualified Pin Courier or Dependabot merge, the ordinary PR observer can read one failed Quality
  job's exact current attempt and bounded install log. A verified pnpm age violation names the package
  and its publication time. The detail shows when it first meets the age rule if policy evidence
  supports that time, or the cutoff reported by pnpm if eligibility is uncertain. The observer reuses
  the log and policy result only after the job and run agree on that attempt again. A core quota hold
  defers the additional reads while ordinary protected observation continues. Merge, Effects preflight and reviewed-merge resumption
  keep their existing authorization and current-head check decisions.
- **Terminal reads once.** A PR the last observation had open that a complete inventory no longer lists is
  read by number once. A close or merge reuses that detail, reads every review, check-run and status page of
  the head it returned, and appends the row in prior order with its URL, state and `mergedAt`; the next poll
  reads it no more. A PR its detail shows open keeps its last row. A failed read fails the observation, so
  the open row stands and the transition is read again. Terminal and tracked-issue reads ask the quota
  check first, like every other read of the refresh. Readiness, merge, approval, closeout and every
  Effect read-back keep their own live reads; none reads the observation.

- **One open-PR inventory per poll.** `server/delivery/intake/shared-pr-inventory.ts` reads the complete
  open-PR list on first use and shares it with the poll's bot adoptions (Dependabot, Pin Courier),
  alert tracking, discovery, dependency refresh and merge notices; each keeps its own author, branch,
  hands-off and pause rules. A write-free poll makes one `--paginate --slurp` traversal, counted under the
  first source that needs it (usually `bot-adoption`); the labels are unchanged. A failed or incomplete read
  is shared too and proves nothing: adoption skips the poll without withdrawing a record, and discovery fails
  the poll before anything is admitted. When `linkPR` or `relinkPinCourier` dispatches a PR-body PATCH,
  whatever its outcome, the inventory is dropped and the next reader traverses the list again; the PATCH
  keeps its own read-back. The inventory lives for one poll; the pump and other callers read their own.
- **Dependency refresh for live jobs only.** `refreshDependencies` (`server/delivery/intake/pr-discovery.ts`)
  selects jobs that are not completed or cancelled before any read. In the poll it takes their rows from the
  inventory and reads `pulls/N` once per live PR without a usable row, including when the inventory fails
  or when the pump calls without one. Each detail read requires a live job still tracking that PR.
  A parent is another live job whose PR head is this PR's base. Before applying results, refresh checks
  that the same live job still tracks the PR and that its parent is still live. A job cancelled or
  finished during the reads keeps its routing. Missing PR identity stops routing.
- **Merge notices.** `observeGitHubMergeNotices` skips a candidate whose PR is in the poll's complete open
  list; without a complete list every candidate takes its live read. A PR verified closed and unmerged is
  read again after 30 minutes, or at once after it is seen open again. All jobs on the PR share that wait.
  A verified merge with no assignee or reporter for the configured recipients waits 30 minutes for that
  issue and PR. A change to the notice settings ends either wait. Waits are in memory
  (`server/conversations/merge-notice-cooldown.ts`) and clear on restart.
- **Slack merge recipients.** For each GitHub or Jira person notice the Office records an administrative
  `slack-recipient` lookup. Its ephemeral Codex connection can list workspaces, search users and read
  individual profiles. It starts no model turn. Each attempt refreshes the GitHub account or Jira issue
  identity through the project connection. An explicit People mapping needs one exact current match.
  Without a mapping, the provider email must match one current profile. A conflicting provider match,
  unavailable or incomplete directory, ineligible account or ambiguous identity blocks the notice.
  Confirm the configured organization and workspace. If the native profile omits the workspace ID,
  only a previous confirmed DM for that same user and workspace plus a current matching provider email
  and organization can fill the gap. A first contact with direct workspace evidence needs no history.
  Before handoff, check current authority, person settings and duplicate destinations for that merge.
  The existing sender verifies the destination again. A connector authentication failure during a
  directory call blocks the notice. Restore the Office connection and verify directory access first.
  For `retry-notice-recipient`, supply the ticket key and, when more than one person notice is
  blocked, the exact `noticeId`. A supplied ID must match that ticket even if only one notice
  remains. The selected notice must have a qualifying lookup and no saved delivery attempt.
  Retrying repeats the identity checks and can send the notice.
  Read back uncertain deliveries without sending again.
- **The one durable no-notice reason.** A verified merge older than the valid start of every enabled
  destination can never be sent. Its job keeps a `noMergeNotice` marker (`server/conversations/no-merge-notice.ts`)
  bound to the repository, issue, PR, merge SHA, merge time and a fingerprint of the direct settings
  (enablement, start, recipients, workspace, mappings) and the channel settings (enablement, start, channel,
  workspace, version). While the binding holds the job is not read again; when any part changes the marker is
  discarded and the merge is read again. Linkage failures, malformed identity and provider errors record
  nothing and are read on the next poll. Slack delivery keeps its own read-backs. Jobs saved before the
  marker take the ordinary read, and an older release ignores it.
- **When.** A resource at or below 10% of its limit holds the background work that asks for it until that
  reading's reset. Work that reads GraphQL, or depends on a step that does, asks for core and GraphQL
  (`GRAPHQL_WORK`); core-only work asks for core and continues on its own budget while only GraphQL is low.
  Only a reading of a resource counts for it, so no other resource's reading lifts it. Readings are kept by
  resource and reset window, from a `rate_limit` sample, an `--include` header block or a GraphQL body's
  `rateLimit`; a reading updates only the window it reports. GitHub can answer GraphQL from two windows at
  once while `rate_limit` shows only one, so every live window counts: the most-used reading of each window
  read in the last hour whose reset is still ahead. The hold runs to the latest reset among the low windows,
  and at a window's exact reset the rest are weighed again. A stated rate-limit refusal of any call
  (`quota-refusal.ts`, the login check's rule, a credential failure taking precedence) holds until the
  `Retry-After` or zero-remaining reset its included headers give, or else for a minute, doubling on each
  repeat to 16 minutes; an answered call after a quiet spell as long as the last backoff starts again from
  a minute. Refusals while a hold stands join it and are not counted as repeats. A refusal holds every
  caller, core-only work included. A bare permission 403 or other GraphQL error is not a refusal and keeps
  its own error path.
- **Probe.** A primary refusal that the latest core reading does not explain starts one `rate_limit` probe,
  shared with the routine sample: one in flight and at most every 30 seconds across projects. A secondary
  refusal never probes. A failed probe changes nothing, and the probe's own refusal never probes again. With
  no reading and no refusal (a cold start) nothing is held. Memory only: a restart holds nothing.
- **Deferred.** The provider refresh with its pipelines read, which reads GraphQL: the monitor asks on entry,
  before each inventory and board page, and once more before publishing. A hold met mid-read (`server/github/quota-hold.ts`)
  discards what was staged; the status and error from before the read are restored, a first observation
  stays absent, and the next eligible refresh starts fresh. The monitor returns the hold and publishes
  nothing, so `provider-observation.ts` keeps the last observation, its time and any error, and the GitHub
  mailbox check mirrors that standing observation, or changes nothing before a first one. The service tick
  queues no refresh while held, and queues it on the first tick after. In the assignment poll
  (`server/scheduling/held-poll.ts`): assignment reads, the board, bot and alert scans for new intake,
  discovery and merge notices (its link check is GraphQL), and everything that consumes the assignments
  read (assessments, review settlement, intake, parked resumes, Backlog retirement, card admission). The
  background assignment read asks before its REST read, before each board page and before publishing the
  completed board; a hold met between them
  takes the held poll once and returns the deadline, never a listener error. The poll's REST-only
  dependency refresh for live jobs runs while core itself is clear, and waits under a core hold or a shared
  refusal; a failed lookup there keeps the routing and writes no error. The last assignments, board, their time and any error stand; `listener.deferredUntil` records
  when observation resumes, and the next full read clears it.
- **Never deferred.** The poll keeps its one-minute tick for protected work: a bot adoption or alert record
  under way (`adopting` or `tracking`, or owning an Effect still dispatching or uncertain by its attempt ID,
  `server/delivery/intake/intake-under-way.ts`) runs its own path with the live reads its reconciliation
  needs, and takes up no new PR or alert; adopted PRs with live deliveries are reverified; parked waits,
  pending candidate cleanup and the PR observation of live jobs run. Pump routing, dispatch-time assignment
  checks and their board pages, merge (its live GraphQL policy and review-thread query included), closeout,
  Effect read-backs and every delivery stage are outside the hold, except the read-back of a finished
  adoption's or alert's uncertain card add (`settle-card-adds.ts`), which waits for the next full poll. A refusal there
  keeps its failure or uncertain disposition.
- **No error, one episode.** A deferral writes no reader `error`: the error of the refused read stands
  through the hold as one incident-ledger episode, and the next completed read clears it as before. A board
  page GitHub refuses during a refresh records the board's diagnostic, with the refusal's text, as that
  observation's error against the last observation's rows and time, and the held polls after it keep it. A queued
  refresh or poll that meets the hold completes with "GitHub quota low. Observation resumes at <time>." The
  listener's health row says the same. Ellis queues no listener or refresh recovery and spends no attempt
  while either resource they need is held (`server/it/quota-deferral.ts`): a recovery that exists stays current with its count and
  diagnostics, none is created, and one routine follow-up carries the same line. One already handed to Morgan
  keeps Morgan's follow-up, and its own path queues nothing more. Jira/Azure projects are never held.

- **By principal.** Calls, samples and refusals carry the principal that made them
  (`server/github/identity/write-credential-scope.ts`): `operator`, or `app:<installation id>` for the
  Office GitHub App. Every repository of one installation shares that installation's primary budget; the
  operator keeps its own resource and reset windows. A refusal of one principal holds only that principal,
  with its own retry time and backoff, and its probe reads with that principal's own credential.
  `/api/health` keeps its totals and the operator's quota fields as before and adds `principals` and `app`
  (public identifiers and token-exchange counts) beside the operator's own `gh` login row, which stays
  separate. Token exchanges are App-authentication traffic and are counted there, not as GitHub calls.

### GitHub write identity

Every Office GitHub mutation is a write route: one project and one fixed operation label
(`server/github/identity/write-operations.ts`): `push`, `force-push`, `branch-delete`, `pr-create`,
`pr-edit`, `pr-ready`, `pr-close`, `merge`, `issue-create`, `issue-edit`, `issue-assign`, `issue-close`,
`comment`, `workflow-dispatch`, `workflow-rerun`, `board-add`, `board-status` and `board-field`. The
inventory (`write-inventory.ts`) lists every publisher of each route, the mutation it sends, and the
publishers that do not yet go through the checked claim: the journal-only board writers and the model
workers that still publish directly until D4. Two of those workers are gated rather than shared: the draft and
preparation workers, which can edit a pull request (`rest-update-pull`) wherever the harness does not run their
stage. A route is sent as the operator (Joe's stored `gh` login) or
as the Office GitHub App, never by a model's choice.

- **Configuration.** The public `githubApp` block of `office-config.json`
  (`server/github/identity/app-config.ts`) names the App and installation ids, the bot login, each project's
  repository and repository id, the approved key-source selector (`{ "kind": "keychain", "service", "account" }`)
  and `writes[projectId][operation]`. It never holds a key or token: unknown fields, secret material, unknown
  projects, malformed references and conflicting forms stop start-up. With no block every route on a
  never-activated project selects the operator exactly as before.
- **Entries.** `"operator"`; a pending trial `{ "mode": "qualify", "effectId", "installationId",
  "repositoryId", "adapter", "target", "beforeDigest", "expectedDigest" }` (plus `board`/`field` on board
  routes); explicit promotion `{ "mode": "office-app", "proofEffectIds": [...] }`; and deliberate rollback
  `{ "mode": "operator", "revokes": "<activation Effect id>" }`.
- **Durable state.** The project store's `github_write_routes` table holds one current activation reference
  per project and operation; the proof, full binding and rollback audit live on the qualifying Effect
  (`route-activation.ts`). A route is never-activated, active(X) or revoked(X). Anything else holds every
  fresh write on it: an orphaned reference, a missing Effect or marker, conflicting unrevoked markers, a
  reference that disagrees with its Effect, ordinary App history without an activation, or an unreadable
  store. A lost marker is never rebuilt from configuration.
- **Trial.** A pending entry grants its one designated Effect id an App write, bound to the concrete adapter,
  target, pre-state digest and intended-change digest; every other write on the route still uses the
  operator, and a retry suffix needs its own grant. A different target or change on the reserved id holds.
  The trial is verified by the adapter's independent read-back; only actor-bearing evidence (the bot on the
  bound target) qualifies. A lost response is reconciled read-only under the saved App writer. A `pr-edit`
  trial may designate only the trial command's own adapter, `github-pr-edit-trial`
  (`server/github/identity/trial-grant.ts`): start-up refuses an entry naming a harness PATCH, and the
  resolver holds the designated id of one that reaches it any other way, so a harness or CI metadata PATCH,
  including one an earlier build prepared, is never sent or qualified as the App trial.
- **App comment trial command.** `pnpm office app-trial check|run --project <id> --file <packet.json>`
  (`server/github/identity/app-trial/`) posts Joe's approved public packet to `/api/commands`, under the
  service's origin, fence and body-size checks. The packet names the project, repository and id, App,
  installation, bot login and id, an `office-app-trial:` Effect id, the issue number, id and node id, the
  marker, the full body and both digests. Before an intent exists, the packet must equal the store project,
  the `githubApp` block and the pending `comment` entry. Its recomputed change must equal the approved
  digest, and the route must select that id as the designated App trial; the operator an undesignated id
  would get is refused. The project must not be paused, draining or holding the issue. GitHub must show the
  repository id and the open, unlocked issue. `check` also requires the conversation to lack the marker and
  admits the trial again after that listing, then stops and sends nothing; it exits zero when the trial is
  bound. `run` sends one comment through the checked proof-comment adapter and Effects as the App
  (`joe-approved-app-trial`, work `issue`, or `pr` for a pull request trial). Its writer selection applies no route transition, admits the
  trial again after its marker listing and requests the token for the packet's own installation and
  repository ids. The admission runs once more after the token wait, so a refusal there creates no intent.
  The intent's expected state holds the entry digest and the digest of the whole packet. Its preflight
  admits the trial again and re-reads the marker. It then re-reads the repository and then the issue under
  the App token as the boundary's credential check. Finally, the same synchronous admission runs as the
  caller's claim, after the boundary's writer checks. A change found at any of these steps rejects the same
  intent unsent; `run` then answers with that rejected, spent trial and its saved reason, not a refusal.
  This includes a marker, repository or issue read that fails in the preflight. That failure is also
  recorded as an unsent rejection, and the approval for the prepared intent is spent.
  The marker is last observed by the preflight's listing, which finishes before the repository and issue
  reads, so a competing marker can appear during either read and until GitHub applies the POST. The issue's
  open, unlocked state is last observed by the issue read and can change after it. No awaited Office step
  lies between that issue read and the POST, and GitHub has no conditional comment create. After an
  attempt, a second `run` with the same packet only reads back the saved Effect under its pinned writer,
  whatever the pending entry says now; the App block must remain for that writer's token. A lost response
  is recovered only from a complete listing with every body readable. A read-back that fails leaves the
  attempt and its receipt as they are, and `run` answers with its status, the diagnostic and the same-packet
  guidance. A prepared intent that was never sent is re-bound against the current config and continues on
  the same id; the admission runs again after its target read and before its saved writer requests the
  token, so a change there refuses with the prepared intent left as it was. A rejected trial is spent: no retry or writer successor is ever derived from its id, and
  only a stored retry or writer successor of the id (not another approved id beneath it) refuses the
  command. `run` exits zero only for a verified Effect whose read-back qualified the approved bot. It never
  promotes the route.
- **Pull request comment trial.** The same command also takes a packet with `pull` in place of `issue`. The
  `pull` field holds the PR's number, id, node id, head sha and ref, and base ref. Its fixed adapter is
  `github-pr-comment`, the `rest-pr-comment` mutation under the Pull requests grant. The trial posts one inert
  marked comment on the PR conversation through the shared PR conversation comment adapter
  (`server/github/pr-conversation-comment.ts`). Dependabot's redo command `@dependabot rebase` goes through
  that same adapter with its saved argv unchanged.
  - **What the approved change binds.** The PR's ids, head and base are part of the payload, so they are
    inside the approved change digest. A replacement packet with another head, base or id never matches
    the configured entry, even when GitHub agrees with it.
  - **Target checks.** Before the intent exists, and again as the App-scoped credential check, GitHub must
    show the PR in this repository at the approved head and base, open, unmerged and unlocked. As with an
    issue, those facts are last observed by that read and can change before GitHub applies the POST.
  - **Qualification.** Only this operation qualifies a PR conversation comment, with the saved POST ID and
    the bot by login and id. A harness proof comment on a PR records no evidence.
  - **Issue packets** and their payloads and digests are unchanged.
- **Pull request description trial.** The same command takes a packet keyed by `edit`, which never parses as a
  comment packet (`server/github/identity/app-trial/trial-pr-edit.ts`). It qualifies the `pr-edit` route.
  - **Packet.** The common identity fields, then `edit`: the PR's number, id, node id, head sha and ref and
    base ref; the one issue it natively closes; the approved current title, body and edit-history
    fingerprint (`descriptionRevision`); and the new body. The pre-state digest covers the title, body and
    fingerprint; the change digest covers the PR facts, the issue and the new body. The command body must
    stay within the 4,096-byte request limit, so both bodies are at most 1,000 characters. A new body
    holding text the Office redacts when it saves an intent (a credential-like query value, for example) is
    refused, because the claim sends the saved payload.
  - **Admission.** As for a comment trial, against the pending `pr-edit` entry, with work `pr`. The PR must
    also be unowned: no Office job that has not finished and no adoption names it. Use a scratch PR.
  - **Check.** `check` reads the PR at its approved identity, head and base, the exact pre-state, and every
    scoped read below as the operator, and answers with that read report. It sends nothing and creates no
    intent.
  - **Scoped reads.** As the boundary's credential check, under the App token minted for `rest-update-pull`,
    the trial runs every read a `pr-edit` adapter makes after promotion
    (`server/github/identity/app-trial/scoped-reads.ts`): the PR over REST, its closing references by
    `gh pr view`, the paginated closing references, the delivery closing-link read-back, the description
    edit history with editor evidence, the linked issue, and the dependency-bot body and link read. Each
    is read-only and records its own outcome (`ok`, `forbidden`, `not-found`, `differs` or `failed`); the
    dependency-bot read is `ok` only for the open PR at the approved head, as the relink requires. The
    report is saved on the intent's receipt at once. Any read that is not `ok` rejects the intent unsent;
    its saved error and the command's answer list every outcome, and the trial is spent. After the reads,
    the PR target and the exact pre-state are read again under the App token; that history read must
    also show the PR open at the approved head and base, and the patch observer's baseline must have
    matched the approved history.
  - **Dispatch.** One body-only PATCH through Effects with the patch observer; the title is never sent.
    The scoped-read report is saved on the claimed intent before the PATCH and kept on the receipt,
    including one a reconciliation writes. The receipt also holds the PR opener's numeric id from the REST
    read after the PATCH.
  - **Qualification.** Only the dispatch's own observation qualifies: a first read the dispatch reserved
    (never reconciliation), observed with matched content, under the trial adapter, the trial
    authorization and a trial grant. The recomputed comparison must show exactly one new edit by the pinned
    bot (by numeric id), recorded with the edit id, that id and the pinned REST login. A first edit of a
    never-edited description also qualifies, only in its one unambiguous shape
    (`server/github/identity/app-trial/first-edit.ts`): an unedited baseline, then exactly the original
    entry, dated at the PR's creation and made by someone other than the App (neither the bot's login nor
    its numeric id), and the App's own later
    edit. A baseline with no edits qualifies only in that shape. Delivery's shared comparison and its D5
    rule are unchanged. A PR the App opened (its opener id is the bot's) or one with no opener id stays
    unqualified. A lost response is read back under the saved writer, never resent, and never qualifies.
  - **Requalification** after a rollback is not supported by this command, which sends no `revokes`.
- **Promotion.** `office-app` applies only when every mutation of the route has a verified, actor-bearing
  trial for the full binding, the trials follow the route's latest revocation (or none, on first
  promotion), no proof belongs to an earlier activation, and no unchecked publisher shares the route. A
  `pr-edit` proof also needs the configured numeric bot id it pinned, a saved qualification that recomputes
  exactly from its dispatch observation, and a receipt showing every scoped read `ok` under its own
  installation token, so a missing permission stops promotion (`app-trial/pr-edit-proof.ts`). A gated
  worker of the route must also have drained: promotion is refused while one has a run that has not ended, or
  while any delivery claim is stopping, because its processes are not yet observed gone. One
  project transaction saves the marker on the first proof id in sorted order and sets the reference;
  ordinary App writes start only after it commits. Reloading the same activation changes nothing.
- **Worker gate.** The draft and preparation model workers can edit a pull request under the shared login: the
  draft worker on a job the harness does not deliver (a legacy-recovery job, or any job on a project that is not
  hands-off), and the preparation worker wherever the harness does not prepare, including its hands-off fallback
  for a closed pull request, a different base or open dependents. While the project's `pr-edit` route is requested
  (a `qualify` or `office-app` entry), active, or held, either worker stops before its model starts, with no
  model worker started and the job blocked for a person (`server/github/identity/worker-gate.ts`). A route
  admits them only when an ordinary write would select the operator cleanly: never activated with no App entry,
  or revoked with its committed rollback entry and an unchanged binding. Ordinary harness preparation is not
  affected. The configuration is read at start-up, so in any run of the service that can promote the route the
  gate has already refused these workers; the promotion's drain check covers any worker started before it.
  Deploy a change to the entry only while the service is idle. A worker process whose id was never recorded,
  because the service stopped between starting it and saving its id, is outside what the store can see.
- **Rollback.** On active(X), `{ "mode": "operator", "revokes": "X" }` re-reads and matches the reference,
  Effect, marker and binding inside one transaction, saves the rollback digest and project time on X and sets
  revoked(X). Operator writes resume only after that commit, through the stored login with ambient
  `GH_TOKEN`/`GITHUB_TOKEN` removed and the operator verified. Reloading it keeps the first record. An unknown,
  another route's or a superseded id holds.
- **Requalification.** On revoked(X) only an entry naming X sends: the rollback entry, or a new trial naming
  the same revocation, `{ "mode": "qualify", ..., "revokes": "X" }`; a new activation then needs fresh proof
  and explicit promotion. An absent block, a missing entry, bare `operator`, a stale binding (a changed
  repository, repository id, App or installation) or an invalid reference holds fresh writes under both
  principals on any previously activated route.
- **Writer pinning.** The writer is selected, and its credential acquired, before `Effects.execute` creates
  the intent or a caller records a dispatch or create fence (`write-boundary.ts`). The intent saves the
  principal, expected login, binding and its grant. The prepared claim re-reads the route and current entry in
  its transaction. A competing selection leaves the prepared intent and its writer intact. A writer the route
  no longer authorizes is rejected unsent (`writerRefusedAt`). A caller's own `claim` runs only after the
  writer checks pass, and its refusal is recorded the same way. A fresh
  intent follows the route's current principal (`activeEffectId`, or a fixed-id caller's
  `writerSuccessor`). A held route (`WriteHeld`) or unavailable credential (`CredentialUnavailable`) creates
  no intent. Attempted intents keep their original writer for read-back, whatever the configuration says now.
- **Credentials.** The App JWT is RS256, `iat` 60 seconds back and `exp` nine minutes ahead; an installation
  token names one repository id and the mutation's permission subset and is validated (Metadata read, no
  excess grant, the one repository, usable expiry) before use, cached in memory only. It reaches only `gh`
  and `git` children of the write, as `GH_TOKEN`, never argv; git's helper is reset to
  `gh auth git-credential` by per-invocation configuration. App and rollback pushes need exactly one HTTPS
  destination for the bound repository, with no embedded credential, extra header, askpass or competing helper.
  An App push additionally needs a qualified digest of the hook chain and its supported local delegates.
  An unresolved delegate holds the push (`push-destination.ts`). Tokens, signing JWTs and PEM
  keys are redacted everywhere text is saved.
- **Authorship.** Readers expect one writer per record (`office-authors.ts`): its saved writer, or the
  historical operator `JFusco` for a legacy record; never a live viewer read. Provider-only discovery
  accepts the bot, or the operator for a record from before the route's cutover; an operator record after
  it is kept for reconciliation. An exact issue identity with a matching creation receipt uses the saved
  writer, including after rollback. An Office merge is recognized through its own merge Effect, with GitHub's
  `merged_by` equal to the saved writer.
- **Delivery 1 is fixture-only.** Every live route stays on the operator until its live qualification (G1
  key handoff, G3 per-route trial); user-owned board routes have no installation grant and stay on the
  operator until Joe decides the G2 board question. A build that predates writer provenance and these
  activation checks must not run with an activated route: keep publication paused for a rollback to such a
  build. The workflow-owned `BOT_TOKEN` stays outside this rollout.

### Deployment fence and admission journal

A deployment holds the Office-wide deployment fence (`server/office/deployment-fence.ts`) while it
replaces the running release. It is one row on the control database, separate from the leases
start-up recovery deletes, so a newly started release opens already fenced. An unreadable row
counts as held.

While the fence is held:

- **Scheduling and ticks.** No claim is taken and no tick starts. The scheduler pumps, the queue
  producers at the top of the pump, the coordinator tick, the daily CTO collection and Ellis's tick
  do not run. Ellis's tick is skipped whole, forced checks included, so no recovery attempt is
  spent on a refusal. Start-up feature recovery still marks interrupted work but reserves no
  replacement until the fence is released.
- **Work already in flight.** A tick, an Ellis recovery or an HTTP write that began before the fence
  was taken is not interrupted. It may still queue a new request, which is journaled and waits
  unclaimed. `/api/health` reports `busy` until each of these ends.
- **Already-owned work.** It may finish. A stopping worker is still settled and its claim released.
- **Refresh.** The provider refresh is deferred to the first tick after release, not dropped.
- **HTTP.** Every write is refused with 409 except the fence's own endpoints and the `pause` and
  `drain` commands with a declared whole-number `Content-Length` of 1–4096 bytes. A `pause` or
  `drain` request with a missing or out-of-range length gets 409 without its body being read.
  Reads, including `/api/health` and its `fence` field, still answer.

Only the token that acquired the fence releases it; the stored row keeps a digest, never the token.
The fence grants no authority and changes no recovery budget.

Each project database keeps an append-only admission journal (`server/store/admission-journal.ts`).
It records new scheduler claims, effect intents, and queued harness and delivery requests in the
same transaction as that write and outside the saved state. The journaled writers are
`Store.claimWork`, `Effects.execute`, `enqueueRequest`, `requestDelivery`, the history-retirement,
PR-metadata and saved-implementation operator commands, and the closeout cleanup
request. The completed receipt of a synchronous review, implement or assignment-review resume,
or of a writer release, adds no admission-journal row.

The journal omits status changes to existing records under a claim, during start-up recovery and
through operator commands. An IT tick that began before the fence was taken can also requeue
an existing request under the same ID without advancing the cursor.

A deployment compares a project's journal cursor from before a release started with its cursor while
that release is still fenced. An unchanged cursor means no new admission rows were appended.
The deployment makes the comparison before releasing the fence, when operator commands that can
requeue existing records are still refused.

### Deploy building blocks

`server/release/` holds the parts a deployment is assembled from. None of them stops, starts or
reconfigures the service on its own; the deployment controller below sequences them.

- **Deploy lock** (`deploy-lock.ts`). One deployment per data root. A live owner refuses a second
  deployment. Acquisition uses a guard file. A takeover atomically replaces a confirmed dead
  owner's lock and names the owner it replaced. An inconclusive PID check, an unreadable lock or a
  leftover guard refuses acquisition.
- **Deployment journal** (`deploy-journal.ts`). One append-only file per operation under
  `deployments/`, outside every release directory. It fixes the ordered steps when the deployment
  starts and takes an `intended` entry before a step and its outcome after, each synced to disk. A
  step cannot start until the one before it is `done`. An `uncertain` or `failed` step ends the
  journal, so an uncertain step is never resent from it; an abort or rollback after one is a new
  operation with its own journal. A cut-short final line is reported and nothing more is appended.
- **Idle wait** (`wait-idle.ts`). Idle is two consecutive, separately fetched `/api/health` reads of
  the same service instance, each `busy: false` with this deployment's fence held. An unreachable
  service, a read still unanswered at the deadline, a changed instance, a fence that is open or
  held by another token, unreadable health, or the deadline each end the wait with a named refusal
  and no idle receipt.
- **Store backup** (`backup-stores.ts`). Copies each store database into `backups/<operation>/` with
  an inventory of sizes, digests and schema. Version 2 also records the controller snapshot at
  `recovery/deployments/controller.sqlite` or reports a gap if it could not be captured. It records the
  journal prefix, release identities and hashes of the required archive prefixes and evidence.
  Where a historical checkpoint exists, the backup captures its SQLite database
  and archive prefixes under the existing lock. An incomplete export leaves a recovery gap.
  The backup receipt binds the inventory digest. The [isolated restore drill](deployment.md#check-a-backup)
  reports missing proof and never writes back to service files. A configured project whose store file does not exist is listed under `absent` with
  the path looked up, and is not copied. Only a lookup that reports no file (`ENOENT`) counts as
  absent; any other lookup error, or a file that cannot be opened, fails the backup. A missing
  control store (`office-control.sqlite`) always fails it. A missing configured path can also be a
  configuration mistake, so the inventory records the path it observed. A retry clears stale
  staging after checking it contains no declared database. The backup is for recovery by a person.
  No deployment or rollback restores from it. A [macOS controller can reduce allocated
  space](backup-retention.md#storage-on-macos) before sealing the inventory. The backup format is unchanged.
- **Admission snapshot** (`admission-snapshot.ts`). Reads each project's journal cursor on a
  read-only connection; the database file is not written. A project whose store file does not exist
  is recorded absent, with no cursor; that is not a gap. Two snapshots compare as unchanged only
  when both name the same projects and every cursor is readable and equal, or the store is absent in
  both. A store absent before and present after was created since the old service stopped, and is a
  change. Anything else, including a store that disappeared, a malformed absent marker or an entry
  with no project name, counts as admitted or unknown. Entries from older journals carry no marker
  and compare as before.
- **Store fingerprint** (`store-fingerprint.ts`). A digest of each store's schema and rows, read on
  a read-only connection. It leaves out what a release writes by starting under the fence and
  admitting nothing (`fenced-start-writes.ts`): planner statistics in any store and, in a project
  store, the values of the start time, revision, clock and recent-event list (in their `state_parts`
  rows, and in the `state` row of a store that still has one), `office-opened` events added after the earlier read, the event
  counter while it names the last event, and where the `state_parts` rows sit in their table.
  Events the earlier read held must still be there unchanged, and a later event of any other kind
  is a change. So are a new table or index, a migration that changes any other saved state, one of
  those four state keys removed or no longer in its shape, and a change to any other row. A project
  store whose file does not exist is recorded absent and compared as the cursor is. Any other
  missing store is unreadable. A snapshot's cursors and fingerprints must agree on which project
  stores are absent; when they do not, the snapshot has a gap and never compares as unchanged.
- **Plist rendering** (`render-plist.ts`). Derives the service plist for another release of the same
  data root. Only the working directory, the entry script and the release's own `node_modules/.bin`
  PATH entry change. Rendering requires a Node service with absolute data and working directories.
  Any reference to the current release commit outside those three locations causes refusal.

### Saved state in parts, and the rollback floor

A project's state is saved one row per top-level key (`state_parts`), and a save writes only the keys whose
saved text changed (`server/store/state-parts.ts`). Earlier releases also wrote the whole state as one
`state` row beside the parts on every save. The deployment controller's own store,
`deployments/controller.sqlite`, is a store of the same kind, opened by the release the controller pin
names and not by the service.

- **A store that still has the whole row** keeps it byte for byte equal to its parts while the only saved
  differences are in the keys a service start rewrites (`server/store/start-state-keys.ts`: start time,
  revision, clock, recent events). So a start under the deployment fence writes exactly what it always
  wrote, and the rollback comparison is unchanged. The first save that adds, removes, moves or changes any
  other saved key removes the row in the same transaction. The row is never created again, except as the
  literal `{}` for a saved empty state, which the parts cannot hold.
- **The floor is 252f140 (2026-11-21).** Releases from that commit up to the one before this change read
  the parts when the row is absent, and their first save writes the row again, so going back to one of them
  needs no restore. The controller's own rollback reinstalls the release that was running before the
  failed activation, under its usual eligibility checks; that release is above the floor as long as the
  service was. `pnpm office deploy COMMIT` refuses a target below the floor unless `--below-floor` is
  given ([Deployment](#deployment)). The controller's rollback, the controller pin and a release
  activated by hand are not checked: there the floor is a rule for whoever chooses the target. One
  deployment does end differently than before: when the target is a
  release from the floor up to the one before this change and the store had no row, the target's start
  writes the row again. A row that appears is a difference to the rollback comparison, so a failure after
  that start goes to STOP for a person, where a start that admitted nothing was rolled back before. No
  state is lost. A failure before the target opened the store is rolled back as usual.
- **Below the floor a release reads only the row.** Started on a store without one, it begins from an
  empty state and saves that as a new row, leaving the parts where they are. Do not start one on such a
  store. To go below the floor on purpose:
  1. Stop every writer of each affected database: the service for the project stores, and any controller
     process for `deployments/controller.sqlite`.
  2. Take a current consistent copy of each (`sqlite3 <db> ".backup <copy>"`). Legacy deployment
     backups contain the project stores and `office-control.sqlite`. Version 2 also captures the
     controller store at `recovery/deployments/controller.sqlite` or records a gap if it is unavailable.
     Each snapshot preserves the saved state at capture. A copy taken after the row was removed has no row.
  3. Have the last release that writes the row open and save each database once, with no work admitted
     (the service under the deployment fence for the project stores; that release's controller for its
     own store), and stop it.
  4. Confirm read-only, on each database, that the row equals the parts in order (`{}` for a saved empty
     state). A copy's date or checksum does not show this; read the row and the parts.
  5. Only then start the older release or move the controller pin. `pnpm office deploy` launches a
     target below the floor only with `--below-floor`.
- **Coming back from below the floor**, come up only through this release or a later one. The reader
  refuses a database when it has at least one saved part and a whole row whose bytes differ from the
  parts joined in `position, key` order. Before starting any writer, moving the controller pin or
  entering a deployment that could start an older writer, check every stopped database with this
  release's read-only reader. Run `pnpm office baseline` from this release's checkout for the project
  stores and use `readSavedState(path)` (`server/store/read-saved-state.ts`) for
  `deployments/controller.sqlite`. Where it reports a disagreement, follow the next section; the
  baseline command stops at the first project it refuses, so run it again after each is resolved.
  A release from the floor up to the one before this change must not be started first: it takes a
  differing row without asking and writes the parts over from it.

#### A store whose saved copies disagree

When a store holds parts and a whole row that differs from them, it is not opened, and nothing in the file
is changed: no journal mode, table, index, migration or save. The error names the database. For a project
store the service exits at start-up with it, and launchd starts the service again every 30 seconds with
the same result; `pnpm office baseline` fails with the same error. For `deployments/controller.sqlite` it
shows as a deployment controller that will not start, recorded in `deployments/STOP.json`. Only a release
from below the floor writes the row alone, and it either started from a current row or, finding none,
from nothing; the two copies cannot say which, so neither is taken.

1. Stop the service so it is not restarted (`launchctl bootout gui/$(id -u)/com.jfusco.living-office`),
   keep every other writer of that database stopped, and do not start a release older than this one on
   it.
2. Take a consistent copy of the database (`sqlite3 <db> ".backup <copy>"`) and work on a second copy of
   that.
3. Read both copies of the state from the working copy using `SELECT body FROM state WHERE id=1`
   and `SELECT key, body FROM state_parts ORDER BY position, key`. After a run below the floor, the
   row is what that run saved and the parts are what was saved before it. Use verified project history
   and backups to choose a complete copy or establish and approve a reconciled JSON object.
4. On the working copy, apply the choice in one transaction and preserve all other tables.
   - Keep the parts by running `DELETE FROM state WHERE id=1`.
   - Keep the row by running `DELETE FROM state_parts`.
   - For reconciled state, bind the approved JSON text to `UPDATE state SET body=? WHERE id=1`
     and run `DELETE FROM state_parts` in the same transaction.
5. After committing, create a standalone file at a new path with
   `sqlite3 <working-copy> ".backup <install-copy>"`. On that install copy, check the remaining state
   byte for byte against the chosen text and confirm this release's `readSavedState(path)` reads the
   intended state. Keep all affected writers stopped if either check fails.
6. With all affected writers still stopped, set aside any `-wal` and `-shm` files left by the old
   database and put the verified install copy in its place, preserving the database's owner and mode.
   Resume with this release or a later one after the checks pass for every affected database.

If the intended state cannot be established, retain both original representations in the preserved
backup and keep all affected writers stopped.

### Deployment

`pnpm office deploy COMMIT` replaces the running release with a verified one. The command only
launches the controller and reports; the controller (`server/release/deploy.ts`) runs from the
release named by the controller pin (`controller-pin.json` in the data root), never from the
invoking checkout or the target release. A person sets the pin. An operation keeps the controller
it started with: a resume or an `end` runs under the pin its journal recorded. The operator's
procedure, the bootstrap and STOP recovery are in [the deployment guide](deployment.md).

A deployment is refused, with nothing changed, unless the target release verifies against its
manifest, launchd runs a release of this data root and the running process loaded that release,
`/api/health` reports the deployment fence, the fence is open, no STOP record stands, no other
deployment holds the lock, and no earlier deployment is unfinished. A deployment that journaled a
plan and recorded no outcome is unfinished until it is resumed or a person ends it. A busy service
is not refused: the fence stops new work being admitted so the work in flight can drain, and the
service is stopped only after it reads idle.

Before it launches the controller, the command refuses a target that is not the release floor or a
descendant of it (`server/release/release-floor.ts`): the oldest commit whose release reads a
project's state from its parts. An older release reads only the whole state row, which a store
drops at its first saved change beyond what a start writes. The command reads the history of the
invoking checkout, read-only and without contacting a remote, and refuses when that history cannot
prove the target holds the floor: a shallow clone never can. `--below-floor` is a person's
override; it skips the check and is not passed to the controller. Resuming, ending and pinning are
not checked.

Every launch, whether a deploy, a resume or an end, first loads the controller's start-up modules
from the release it will run, with this data root, in a child process that runs nothing else
(`server/release/controller-start-check.ts`). The release's own checks run as those modules load.
Among them is `localBindings`, which reads `office-config.json`. If that release rejects the
configuration, or its modules fail to load for any other reason, the launch is refused before the
launch record is written. The refusal names the release and its error, and no STOP is written. A
configuration that only a newer release accepts is caught here rather than at the controller's
start-up.

It then runs these steps in order under the deploy lock. Each is journaled `intended` before it runs
and settled after:

1. `fence`: acquire the deployment fence. The token stays in an owner-only file beside the journal,
   never in the journal or an effect.
2. `idle`: wait for two idle `/api/health` reads of the same instance with the fence held.
3. `stop`: `launchctl bootout`, then confirm launchd no longer has the service and its process is
   gone.
4. `backup`: copy every store into `backups/<operation>/`. A configured project with no store file
   yet is listed as absent; the control store must exist.
5. `snapshot`: record every project's admission cursor and a content fingerprint of every store. A
   project with no store file yet is recorded absent, which is no gap.
6. `plist`: install the plist rendered for the target, after re-verifying the target against the
   manifest digest frozen at the start.
7. `start`: recheck the frozen target before sending `launchctl bootstrap`.
8. `verify`: `/api/health` must report the target manifest's hash, a service instance not seen
   before and this deployment's fence still held.
9. `record`: write `active-release.json`, the receipt of the verified activation. The plist stays
   the source of truth for what runs. The service reads this receipt to name its own release in
   `/api/health` (see Release identity under Incident ledger).
10. `release`: release the fence. The `record` and `release` writes each require a fresh health
    read of the verified instance with its fence held.

**Mutations.** Fence acquire and release, the stop, the plist install, the start and the
active-release record each go through Effects on the controller's own store
(`deployments/controller.sqlite`) under one identity per operation and step. Read-back comes first,
so a step whose outcome is already visible is not dispatched again. A dispatched step that read-back
cannot confirm is uncertain and is never resent. A first read that fails while nothing of the step
has been sent (no intent, or one still prepared or refused) changed nothing, so the step is refused.
The deployment ends `refused` at `fence` or `aborted` at `stop` with the fence released. It enters
rollback at `plist` or `start` and ends `stopped` with a STOP record at `record` or `release`.
Once a run has sent the step, a failed read leaves its outcome unknown, as before
(`server/release/settle-mutation.ts`).

**Before the stop.** A service that does not become idle, or is no longer the idle fenced instance
when the stop is about to be dispatched, is left running; the deployment releases its own fence and
ends `aborted`.

**After the stop.** The controller confirms the service is still down before backup and snapshot.
Loss of that confirmation goes directly to STOP. Other failures in steps 4 to 8 enter a rollback
with its own journal (`rollback-…`). The rollback halts the service, checks eligibility, reinstalls
the saved plist, restarts the previous release, verifies its hash under the fence and releases
the fence. This includes a plist install or a start that read-back could not confirm: the step is not
sent again, and the rollback's own separately identified steps settle the service by read-back. The
rollback is code only. When the deployment's journal is intact, has the deployment's own steps and
ends at `backup` or `snapshot` (intended, done or failed), no target plist was intended. Then the
rollback needs only the service confirmed stopped. It checks that at eligibility, before restoring
the plist and before sending the restart, and records that basis. From target plist intent onward it
requires a complete, matching baseline taken after the old service stopped. The controller checks
that the service is still stopped and that every admission cursor and store fingerprint still
matches before restoring the plist and before sending the restart. A target that started under the fence
and admitted nothing still matches, so a failed verification after such a start is rolled back,
unless that target wrote a whole `state` row the store did not have (see the rollback floor above). A
target whose start added a table or index, migrated any other saved state or changed any other
row does not match. Nor does a project store that was absent at the snapshot and exists now. A
missing baseline, unreadable store, or difference goes to STOP. If the restarted previous release fails verification, the controller
attempts a separate halt and records whether it was confirmed. Backups are for manual recovery.

**STOP.** These each leave `deployments/STOP.json` naming the operation and its last journaled
step: a fence acquire, a stop, an active-release record or a fence release that read-back cannot
confirm; a journal that ends in a cut-short line; a rollback that is not eligible or does not
complete. The launcher also writes STOP if a recorded launch cannot start, times out, exits non-zero,
or returns without an outcome for its operation. A launch refused by the start check is not recorded
and writes no STOP. A saved outcome stays available for diagnosis
after an abnormal exit. While the record stands every deployment is refused.
Only a person removes it. `pnpm office deploy end OPERATION` releases the fence that operation's
token holds and nothing else, and records an unfinished operation `ended`.
`pnpm office deploy resume OPERATION` continues an operation whose controller died, from its
journal: the step in progress is settled by read-back. An operation that recorded an outcome, or
whose fence a person ended, is not resumed.

No deployment path pauses, drains or resumes a project. The fence is the only hold a deployment
places, and the only one it lifts.

### Observation and recovery evidence

A completed scheduler request only says its handler returned. On a refresh or assignment poll the
reader records the observation for that request and its active claim. A fresh observation must
come from that invocation, fall within its attempt and be newer than the retained observation.
Quota deferrals, failed reads retaining prior data, partial reads and unknown outcomes are
distinct. Historical requests without proof remain unknown. Poll coverage records the assignment
read, bot adoption and PR observation separately. A returned handler does not prove publication
or any other write. Each Effect keeps its own read-back requirement.

The Outbox, project work and Service health show one observation for the selected provider,
project and repository. An IT handoff keeps the last successful time visible while a check
is queued, running, deferred for quota or unsuccessful. Only a newer confirmed observation
of the affected data clears the warning. For staging, the deployment time matters even
when newer builds are available. A GitHub mailbox check can verify the same data directly.
Account probes and assignment polls cannot clear a data warning. Informational checks
do not count as decisions, and only credential evidence prompts sign-in advice.

Use `GET /api/office?project=<project>&diagnostics=1` for that project's latest completed or
stopped reads, nonterminal work across all lanes, active claims, runnable queue, waits, outstanding
outbox and unconfirmed writes. These views overlap. A write without a matching active work key
stays visible. The separate query keeps this inventory off the browser event stream.

`pnpm office incident status <id>` and `GET /api/incidents/<id>` include a recovery breakdown.
An aggregate verified verdict can include a manual move or an untested job. Only a recorded
automatic admission and advancement across a declared boundary count, with the original stop
identity intact and no later recurrence or outstanding write for that subject. The original
digest survives a change of head or episode. When its details are unavailable they remain
unknown. The projections neither change verdicts nor authorize any work.

### Closing out a verified successor publication

A stopped push publisher can reconcile an original failed release with an exact successor attempt. Office checks the original merge and unrelated workflow outcomes, verifies the successor still contains the merged source after wiki reconciliation, checks the release commit and tag, and verifies the npm archive against signed provenance for the configured workflow. A completed audit of the original diagnostic worker must account for every call. The capture’s own pre-launch refusal remains separate. Only then do the original issue and PR enter the usual closeout. No new release or workflow attempt is dispatched.

### Working through blocked items

When a completed conflict update is stopped because the target advanced, a reconciliation request bound to the exact original writer can start another update from the saved local merge. The Office checks the writer's completion, the unchanged published PR head, the clean local worktree, current ownership and settled writes. The Office retains that merge under a local ref and prepares the branch at its published head. The next writer fast-forwards locally to reuse the saved merge, then includes current main and runs fresh checks. The existing PR stays on its accepted head until the ordinary publication stage. The old attempt counts toward the conflict refresh limit.

For local preservation or the operator-selected board-miss continuation described under Published base updates, a conflicting PR may still record an older base. Before and after checking the local merge the Office must confirm the same open conflict, repositories, branch names, published head and recorded base. The recorded base must be a strict ancestor of the target. The PR’s live base reference and the repository branch must independently agree with the target commit. A mismatch stops recovery. This proof never admits ordinary reconciliation of a current candidate except for that operator-selected board-miss continuation. Publication still requires its ordinary authority and checks.

At the three-update limit, an operator may authorize one continuation of a completed, checked
conflict merge overtaken by a direct wiki merge. Use `POST /api/commands?project=<project>`
with action `resume-wiki-base`, the issue `key` and `wikiBase` containing the exact `job`,
`worker`, stopped-card `episode`, `published` head, `local` merge, `target` commit and `graphBlob` Git object ID.
Once admitted, repeating the same selection returns the original request, including any later refusal. The automatic limit
and earlier steps stay intact.

The local merge must have the published head and previous target as parents. The new target
must be a two-parent merge directly onto that previous target. The Office compares both trees
without rename detection, allowing only edits to existing journal Markdown files and the
generated wiki graph, and computes a clean integration tree in disposable Git storage.
Before approval the operator independently regenerates the wiki graph on that integration
and confirms only `scripts/wiki/graph/data/graph.json` changes. The service computes the
expected tree in a temporary Git index by replacing that one regular file with the approved
blob ID, keeping its mode. The service never runs the repository generator. The writer
merges without committing, runs the native generator, verifies the blob and staged tree,
commits once and runs the repository checks on the new head.

The claimed reconciliation rechecks owners, original work, writes, the Block card and live
refs. The scheduler returns the card before the next writer can start. The new merge must
match the checked tree, both selected parents and the current target, with fresh checks on
that new head. The writer saves nonempty check logs in a new directory reserved for its
delivery claim. During a quota hold this continuation waits for its assigned writer because
the fallback writer requires a different evidence directory. The Office verifies the original
step and its check files before dispatch and again before accepting the new result. It also
checks the branch, clean checkout and new check logs again after refreshing ownership. A passed writer’s open PR metadata finding stays in history for harness
publication and independent readiness review. Neither that finding nor the earlier review
approves the new head. Other blocking findings still prevent recovery.

For an admitted wiki update, the scheduler waits until both the issue and PR have fresh,
complete ownership checks and neither has another owner. If ownership changes after claim
but before dispatch, keep the returned card and queued job. Once a writer starts, ordinary
failure handling applies.

For an earlier ownership stop that already returned to Block before dispatch, the operator
can submit `continue-wiki-base` to the same project endpoint with the issue `key` and
`wikiOwnershipReturn`. Supply the original `request` ID, current stopped-card `episode`,
`stop` timestamp and `binding` (SHA-256 of the stored JSON for `baseRefreshResume`).
The Office verifies both card histories, the retired claims, preserved merge, current
target, unchanged checks and clear owners. It records a single return on the completed
request. The scheduler owns the card return and checks its receipt before dispatch.
A repeated decision returns its original receipt. No extra automatic update is granted.

If a writer stops before committing because the expected graph and tree disagree with
the clean pending merge, leave the checkout untouched. Reproduce generation with the
repository identity and exact parents in an isolated copy. Verify wiki integrity twice.
The generated file and full index must match the original mechanical merge.

An operator can submit `revalidate-wiki-base` at the same project endpoint with the issue
`key` and `wikiRevalidation`. Bind the original `request`, blocked `worker`, current card
`episode`, `stop` timestamp, digest of the saved resume as `binding`, and independently
verified `tree` and `graphBlob`. The Office verifies the worker's original mismatch,
unchanged index, claims, cards, owners, publication and target. The original request
retains both proofs. The scheduled writer checks generation, parents and fresh results
in the actual checkout. Changed files or target require new evidence. The automatic
budget and independent review still apply.

### Incident ledger

The Office keeps one office-wide record of stopped work, on the control database beside the
deployment fence (`server/incidents/`). Its scheduled collector only observes: it reads each
project's state and the scheduler's own projection, writes two tables of its own, and never
writes a project store, calls a provider or runs a model. A person can also record a repair start
and a fix binding on an incident (see Write-back below), and the Office compares the release it
runs with fixes that are on `main` (see Deployed fixes below); both read GitHub and write only the
ledger. Two steps write a project store. While a repair is in progress, the stops it covers are
marked in their project (see Repair wait below). And once the fix is found in the running release,
the Office resumes the marked stop once and removes the marker. It queues a recovery request for
a GitHub read-back, a `resume-ticket` delivery request for a Jira/Azure pilot ticket, or the native
read-back (`reconcile-native-checkpoint`) for a Brain checkpoint. It directly requeues GitHub
review jobs, jobs the approach guard rejected at `implement` and stopped assignment reviews, and
grants a dead writer run one more harness restart (`release-writer`) (see Resume after a fix below).
An incident by itself describes a stop and grants no retry or authority over the work. Resuming
requires a fix bound to a route, that fix in the running release, and automatic resumes enabled.

**What is read.** Once a minute, unless a deployment holds the fence, one collector per signal
reads every project:

- stopped work: everything the scheduler projects as blocked (tickets, delivery jobs, requests,
  intake reviews, checkpoints, maintenance, notices and conversations), and waiting work whose own
  record is a stop (a pull request that is not ready, checks or required Azure policies still
  running, a merge waiting for approval, a pull-request review that needs follow-up) or that waits
  on a configured hold, a retry the Office planned or an unfinished structured prerequisite; a
  feature waiting on answers to its current question round, while the feature itself waits, is not
  paused and is held neither by the automatic policy nor by configured intake, recorded in the
  harness's own words with no question, answer or detail kept; and Harper's weekly roll-up while the
  retry the Office saved for it is still ahead. A feature's recovery deadline alone is not read;
- runs that failed after dispatch, by failure category, each counted for 24 hours;
- IT recoveries handed to a person;
- IT investigations that name the harness or propose an Office fix;
- improvement proposals addressed to the Office harness;
- the latest error of the assignment listener, the mailbox intake and the GitHub and Azure readers,
  kept while the reader's next read is under way; a Jira mailbox blanks its error when a check is
  queued or starts. Its subject stays open during that check unless a successful check was recorded
  after the observed failure. A present error is read as usual. A GitHub project's mailbox error is
  the GitHub read's own and is reported once;
- Slack deliveries that could not be confirmed and were not replaced;
- any other open outbox item, by its title only. The item of a ticket or intake review, and the
  summary of reviews that cannot read session ownership, are kept only while stopped work reports
  or keeps open none of their records: the ticket or a stopped request that only mirrors its
  blocker, the review, or every review in the summary. Work the scheduler projects but stopped work
  does not record, such as finished history or a review running again, covers nothing, and nor
  does a stopped-work read that failed before the record was first seen.

A saved stop is read only while the record's status makes it current; a watching job keeps only a
wait's own stop. A record that could run but is held by the scheduler's condition, a prerequisite
or a configured hold, is described by that condition and not by what the record last said. An
intake review another delivery owns is not a stop. A paused or draining project is one subject,
the project, with one cause for both. Evidence is one bounded line with credentials removed,
including the provider token formats the office-wide redaction does not cover; a conversation body
is never copied.

**Cause identity.** Only text the harness is known to have written is identity. Such a cause is
fingerprinted from its source, provider, stage, typed cause and normalized text, without the
project, so the same cause in two projects is one incident. Everything else is identified by its
subject, stage and typed cause, and its wording is evidence only:

- `model`: the stop repeats what a saved result said. For a ticket that is its last refused
  transition, then the stage's last result; for a job the stage's last result, a blocked metadata
  assessment or a CI diagnosis; in each case when the stage's run recorded no harness failure that
  still stands. For an
  intake review, any detail without a typed failure or prerequisite error; for maintenance and the
  checkpoint that repeats it, the last step's blocker; a pull-request review that needs follow-up;
  an investigation; an improvement proposal.
- `unknown`: the record does not say where its text came from: work with no retained record, a
  delivery request's error, a ticket blocker with no saved stop, result or failure behind it, what
  a run that completed handed back to a request, notice, conversation or Jira mailbox read, a
  mailbox checkpoint whose last intake run completed (whether or not the intake error still
  stands; with no intake run or a typed failure its text is the harness's), a recovery's copied
  detail, and the outbox item of an unprojected ticket or review. For these the
  scheduler's own cause, which can come from the text's wording, is neither kind nor explanation.

A merge waiting for approval is identified by that restriction, not by the job's changing detail.

A result the stage runner wrote itself when it cut a stage short carries the runner's own receipt
for that ticket and stage; it is the harness's, and groups.

**Subjects and episodes.** Each affected subject is bound to its project, kind, source ID, stage,
saved stop, the run that last worked it, candidate head and whether a write filed under any of its
references is still unsettled. Two sources that report the same stop yield one subject: a failed
run is folded into the job, ticket, review or maintenance run it worked for, and an unconfirmed
Slack delivery into its notice or conversation, which then carries the unsettled write and, when
it has no explanation of its own, the delivery's; a delivery request that only mirrors its
ticket's stop is folded into the ticket. If that request is the only subject covering an unprojected
ticket, it takes in the ticket's stage run. A checkpoint that only repeats its maintenance run's
stop folds into that run. A failed intake run is folded into the Jira mailbox error when the
record proves it caused it: its standing typed failure is what the error says, it started after the last
successful check and it ran wholly within the check that recorded the failure, as the project's
persisted events show; otherwise the two stay apart. A kept ticket or review outbox item is bound
to its record's saved stop, head and last run, which it takes in, and to that record's unsettled
writes; its episode stays the item's own. An improvement proposal's write is unsettled only while
one filed under its own issue work key is. An exhausted recovery and the record it tried to recover stay separate subjects. A subject whose signal is gone is cleared. A subject that returns
after it cleared, or whose stop marker changed, is a new episode of the same incident and one
observed resume, and how long it has stood is counted from that latest stop; the count survives
the projection dropping an old cleared subject, because it is read back from the events. A
subject is open in one incident at a time: observed under another cause, it leaves the incident
that held it in the same change, whatever cannot be seen. Two copies of one subject left open by
an earlier release are both kept until it is observed again, which selects one. Otherwise a
subject is not cleared while its signal cannot be seen: its owner's source while its project is
paused or draining or its collector failed for that project, the mailbox subject while a check is
under way without a newer success, and everything of a project that could not be read. While an
owner cannot be seen, the runs and deliveries its open subjects hold stay with them. Those a
pause newly hides fold into the pause. A readable outbox uses both fresh and retained stopped-work
subjects as coverage.
During an outbox outage, only fresh stopped-work reports can release its saved items and free their
runs to fold into the subjects that now cover them. What each source says of a subject, whether a write
it knows of is unsettled and its explanation, is recorded apart; the subject's own facts combine
them with the owner first and the rest in collector order. While another source cannot be seen it
keeps exactly its own part, wherever the subject's cause now puts it, and a readable source that
reports nothing withdraws its part, the owner's included, so a fact only the owner gave goes when
the owner drops it. A subject recorded before parts were kept retains its earlier aggregate
alongside facts learned on partial reads. A pass that reads all of the original sources replaces
that aggregate.

**Expected waits.** Holds, decisions, merge approvals, prerequisites, pauses, authentication
blocks, provider waits, planned retries, uncertain effects and questions are recognised from typed
fields and the office config, never from wording, and recorded as expected. A hold may be
configured under the ticket or its pull request; a park on a provider's own wait is that wait; a
retry whose budget is spent explains nothing. A delivery job's current retry decision (the one the outbox reads)
comes before an uncertain write and a provider wait: a pending card read-back or GitHub quota wait reads as
`retry`, while a hold, a decision, authority loss or a prerequisite still outranks it, and a negative decision
(withdrawn, vetoed or exhausted) suppresses the generic transient fallback. Repair handling reads the original
stop. A stop kind the
harness derived from a model's blocker is left out, so a model's words never choose the
explanation. Each subject keeps its own explanation; the incident names one only when every open
subject shares it. An incident with an open subject that has no explanation is eligible for
research at once. Otherwise it becomes eligible only after an open subject has two observed
resumes, or with three open subjects, two projects or 24 hours. Eligibility permits investigation; it does not lift the hold,
decision or wait. It is about now: withdrawn as soon as no reason for it holds, and earned again
if one returns.

**Record.** An append-only event history (`incident-observed`, `subject-observed`,
`episode-observed`, `subject-cleared`, `research-promoted`, `research-withdrawn`) with stable
event IDs, and one projection per incident with a revision. A change is recorded whole or not at
all; an event ID reused with different content, whatever order its properties are written in, or
a projection that skips a revision, is refused.
An unchanged office costs no write, and the tables themselves are created by the first recorded
change, so a release that starts under a deployment's fence leaves the control database as it
found it. The lifecycle states `triaged`, `fixing`, `shipped`, `deployed`, `verified`, `recurred`,
`dismissed`, `needs-joe` and `abandoned` are defined; observation alone reaches only
`observed` and never changes a state a later step set. `fixing`, `shipped` and `dismissed` are set
by the write-back events below. The Office moves `shipped` to `deployed` when the running release
holds the fix, and returns `deployed` to `shipped` with `fix-withdrawn` when the release loses the
fix, its identity becomes unknown, or a display mark names an earlier activation (see Deployed
fixes). A dismissal that no longer holds returns its incident to `observed` (see Dismissal).
The Office moves `deployed` to `verified` or `recurred`,
and `verified` to `recurred`, from what became of the fix's resumes and from the cause stopping
work again (see Resume after a fix). `triaged`, `needs-joe` and `abandoned` have no writer.

`GET /api/incidents` lists the ledger (`open=1`; `research=1`, which leaves out dismissed
incidents); `GET /api/incidents/<id>` returns one incident with its events and, once its fix is found in the
running release, how each bound subject stands for a resume (see Resume after a fix);
`GET /api/incidents/<id>/evidence` returns its evidence packet. All three are read-only.

**Write-back.** Three events can be recorded from outside observation, by a person, through one
route and one validation: `POST /api/incidents/<id>/events`. The
deployment fence's gate refuses it like any other write. They are `repair-started` and `fix-bound`,
described here, and `dismissed`, described under Dismissal.

- `repair-started` records the repair issue, read back from GitHub as an issue of the Office's own
  repository, and a digest of every subject open at that revision: its key, episode count and
  marker, stage, saved stop and head. It moves an incident that is `observed`, `triaged` or
  `recurred` to `fixing`; fixes bound to an earlier repair stay on record.
- `fix-bound` records a fix as GitHub reports it. A full commit SHA is read back and compared with
  `main`. A pull request of the Office's repository is read back for its state, head and merge
  commit: merged, the fix is its merge commit, compared with `main` like any commit; open, the fix
  is its observed head. A number alone is neither a commit nor a merge receipt, and a comparison
  GitHub does not answer plainly is refused. The incident stays `fixing` while the fix
  is not on `main` and becomes `shipped` when it is. A pull request whose head moved is bound
  again by a new event; an earlier binding is never changed.

A fix states, for every subject its repair recorded and for no other, one of: a route (action,
payload of at most 4,096 characters, expected stage) with a repaired boundary; a route whose
boundary is undeclared, with the reason; or no route, with the reason. A boundary is one of a
closed list of observable checks (`stage-result-passed`, `stage-left`, `record-settled`); nothing
executable is accepted. Each binding must carry the digest recorded when the repair started, so a
binding written for another stop, stage or head of that subject is refused. A repair covers at
most 1,000 subjects.

A route is one of a closed inventory (`server/incidents/repair/resume-routes.ts`): the existing
handlers the Office intends to resume stopped work through, and nothing else. A binding with a
route is refused, and nothing is saved, when its action is not in the inventory, its payload does
not have that action's shape (`{ key }`, `{ key, head? }` where the handler takes a head, or
`{ key, head }` with a head that is not blank for `release-writer`), the
action does not apply to the subject's kind, a key that names the subject's own record names
another, or its expected stage is not the stage the stop was recorded at. A key is compared and
saved exactly as sent, so one with space around it is refused. A project's delivery work shares one
subject kind (a GitHub job by its ID, a Jira pilot ticket as `ticket:KEY`, a Jira queue request by
its own ID), so a job route also needs the incident's cause to record the GitHub provider and a
ticket route Azure. The stage is compared only while the ledger still holds the subject as the
repair digested it; a subject that has stopped again or moved since is bound without that check
and reads `gone` once the fix serves. What `head` names is the
handler's own meaning (an original worker's ID for most, a commit for a board preflight) and is
never assumed to be a commit. These checks read no project; the handler's own preconditions are
checked again when a resume is admitted and when it runs.

Every event carries an ID its sender chose and the incident revision its sender read. The same ID
with the same request returns the saved event and the revision it produced, without reading
GitHub again, beside the incident as it stands now; the same ID with
another request, a stale revision, a transition not in the table or a binding that fails any rule
above is refused and nothing is saved. Observation changes neither the state these events set nor
the repair and fixes they recorded.

**Resume after a fix.** Once an incident's fix is found in the running release, the Office uses
the bound route to resume the work once per subject and fix and lifts the repair wait. It does
this through the inventory above, a switch, a reading and a pass. The seven GitHub read-back
routes are dispatched: `reconcile-implementation`, `reconcile-validation` and
`reconcile-scope-repair`, which always need a head, and `reconcile-preparation`,
`reconcile-base-update`, `reconcile-closeout` and `reconcile-review`, with a head or as their
saved-result form without one. `resume-ticket` is dispatched for a Jira/Azure pilot ticket (see
A ticket's resume, below). `review-pr`, `review-candidate` and `requeue-implement` are dispatched
as synchronous transitions that requeue the job directly (see below). `release-writer` is
dispatched as a grant of one more harness restart to a dead writer run (see A writer release,
below); it restarts nothing itself, and the restart it allows is a paid run. `review-assignment` is
dispatched as a synchronous transition that requeues a stopped assignment review directly (see An
assignment review's resume, below). `reconcile-native-checkpoint` is dispatched for a Brain
checkpoint (see A checkpoint's resume, below). `retry-checkpoint` and `reconcile-maintenance` are
not dispatched, by decision, and their inventory rows say why: a checkpoint retry can start a paid
maintenance run after the repair wait lifts, and a maintenance reconciliation can repeat a paid
read-back on replay and can finish with the original run still blocked. `reconcile-review`
without a head verifies a saved independent review against the unchanged pull request and issue
and runs no model. Several of the other handlers start a model run when the scheduler runs the
request (the implementation, validation, scope-repair, preparation and
closeout read-backs), so a resume through them is a paid run no person started.
`requeue-implement` starts no run itself, but the job it queues runs implement again on the same
candidate, which is also a paid run no person started. `review-assignment` starts no run itself
either. It requeues the review locally. On a project that is not hands-off, the ordinary pump then
checks the review's assessment, its assignment, holds and pilot ownership, and may reach a paid
read-only PM run with a 15-minute timeout. Hands-off intake takes its existing deterministic path.
**CMS vendor-review rejection read-back.** Morgan can verify the earlier GitHub
changes through the original maintenance outbox action when Codex stopped at its
strict response-schema check. The Office binds the saved provider rejection and
terminal record to the owning vendor attempt. It checks the earlier accepted
follow-up and its command inventory independently, then reads each original comment
at its exact provider ID. Both comments must still match the original author, body,
and creation and update timestamps. The Office records one local disposition for
the two verified effects and keeps the failed attempt, its receipts and the
unfinished checkpoint in history. Missing evidence, a changed effect, or a
competing owner leaves the action open. A running or stopping worker for the run,
its checkpoint, or a related conversation counts even without an active claim.
Morgan's read-back and aliases dispatch no model and make no provider writes.
When the only unsettled receipts belong to exact answered Harper handoffs with
failed local reads, the original action explains which historical evidence is
missing. A terminal command and a final-result digest leave the complete native
record and effective read-only transport unproved. A served lookup is evidence
of that lookup alone. The original receipts and the read-back hold remain in
place. The current Morgan claim still authorizes the local disposition only
while the original action, mirrored checkpoint and competing-owner and effect
checks agree.
A positively identified ordinary vendor stop keeps its original routing across
read-back retries. Ellis's independent diagnosis and Harper's retrospective keep
their existing routes.

A resume is one per subject and fix, and none is admitted while the switch is paused.

A ticket's resume. A subject whose route resumes a ticket (`<project-id>/delivery/ticket:KEY`) is admitted
by `server/incidents/repair/dispatch-ticket-resume.ts`, not by the job admission: same switch,
same reading, same release check, same once per subject and fix, same repair wait in effect for
the exact stop. It then requires that stop to carry a date the project saved (`ticket.stop.at`;
below), the ticket to be there with the route's key, no delivery request
for that ticket queued or working, no scheduler claim active for the ticket, its run or any of its
delivery requests (a QA ownership check runs under a claim while its request stays blocked), no
blocked delivery request of the ticket holding an unconsumed `officeQAHandoff` (between its
checks an approved handoff holds no claim, and a plain resume would change the blocker it waits
on), and the ticket not at the QA setup cap
(`server/jira-azure/qa/setup-stop-cap.ts`: three or more setup stops in a row on the candidate, whether
or not the count was already shown). In one project transaction it calls the project's own
`requestDelivery(key, 'resume-ticket', …, { repairResume })` (`server/jira-azure/pilot-delivery.ts`),
removes the wait marker and emits `repair-resume-admitted`; the binding is saved on the delivery
request with the ticket's stage and that event's ID. `repairResume` is a routing of its own, never
`automatic`: with it `requestDelivery` assesses, opens and closes no intake episode on any branch,
refuses a feature binding, automatic intake or a QA handoff beside it, refuses a ticket at the
mailbox, and refuses, instead of returning, a request already queued or working for the ticket.
The feature gate and every other check are unchanged, as is the handler when the request runs,
with one exception in `drainDelivery`: a repair resume that fails under a closed feature gate ends
blocked, where an ordinary request is queued again, so its paid read-back runs once. Whatever `requestDelivery` refuses with is the refusal `ticket-not-resumable`, and the transaction
is undone whole. The handler makes a paid model read-back, and where the head moved can post one
Jira Dev update, before its last refusal point; that is accepted, one per ticket and fix, with no
ceiling until budgets exist. No Jira delivery path consults the repair wait today, so for a ticket the wait
holds nothing back; admission still requires it. While a delivery request for a ticket is queued
or working the scheduler gives the ticket no entry of its own (`server/scheduling/scheduled-work.ts`),
so observation clears its subject and the marker pass removes its marker: a ticket another request
takes while it awaits repair reads `gone` for that fix and is not resumed by the Office, and
for a queued or working request `request-pending` is recorded only when that request arrives
between observation and the resume pass of one tick. A claim, or a waiting handoff on a blocked
request, leaves the ticket in view: `request-pending` is recorded once and the ticket is put to
admission again each pass. A ticket's episode marker is its saved stop's date, or its run and
attempt when it has none (`server/incidents/sources/stopped-record.ts`). A stage run removes the
saved stop when it starts, so a stop after a run never carries the earlier date and the wait ends
with it; run and attempt are repeated by a later stop of the same run, which is why a stop with no
date is refused as `ticket-not-resumable`. A ticket the Office itself resumed also leaves view
while its request is queued or working. If the handler refuses before a stage runs, the ticket
returns with the stop it had and the ledger records an opening after the deployment mark; that
stop is dated at or before the mark, so it is not a recurrence (`server/incidents/repair/verify-incident.ts`). The
outcome pass reads a ticket's resume by the rules it reads a job's by (see below); a resume the
handler refused shows nothing that moved, and is `stalled` after 24 hours.

A checkpoint's resume. A subject whose route is `reconcile-native-checkpoint` is admitted by
`server/incidents/repair/dispatch-checkpoint-resume.ts`: same switch, same reading, same release
check, same once per subject and fix, same repair wait in effect for the exact stop. A checkpoint
that is gone has no stop for the wait to hold, so it is refused `wait-ended`. The project must be
Brain, the only one with a native gate. The route's key must be the checkpoint's own ID, and no
request for that key may be queued or working, whatever its action or head. Then the store-side
conditions of the native handler (`completeNativeCheckpoint`,
`server/maintenance/brain/brain-checkpoint.ts`) are checked, with the same comparisons
(`server/incidents/repair/checkpoint-eligibility.ts`): the checkpoint blocked or interrupted, its
run linked back to it, reconciled and with no blocker follow-up, no older `repairResume` field and
no continuation on the checkpoint, the run's latest maintenance read-back passed with at least one
receipt and every one verified and certain, and no work under the run running or stopping. One
more is the admission's own: no other checkpoint points to the same run. `checkpoint-retry-queued`
names only the run, so this is what lets a later retry event be put to this checkpoint; the pump
links a checkpoint only to a fresh, queued or working run, never to a reconciled one, so none comes
to share it later. A failed condition is `not-dispatchable` with the condition named, writes
nothing and keeps the wait. The wait's deadline is read again after these checks, as for a job.
The native gate, its slot, the completion's identity and the completed wrapper run are left to the
handler. In one project transaction the native read-back is queued through `enqueueRequest`, which
writes its admission-journal row and `operation-queued`; the request carries `repairResume`; the
wait marker is removed; and `repair-resume-admitted` is emitted. The binding saves the original
run (`stood.run`), its step count and that event's ID. Nothing is written on the checkpoint,
whose own `repairResume` is an older field of the refresh continuation. The wait is read once more
before the transaction returns, and one that ran out undoes it whole. Before the scheduler calls
the handler, it requires a marked request's `stood.run` to be the run the checkpoint links to now
(`server/incidents/repair/bound-checkpoint-run.ts`); otherwise the request ends blocked through the
ordinary failure path and nothing is read. An unmarked native read-back keeps its key-only call.
The handler reads the native gate once, with no model run. Lifting the wait returns the checkpoint
to IT's ordinary recovery (`server/it/delivery-recoveries.ts`): with budget left, IT can queue
`retry-checkpoint` beside the resume, which can resolve the same native completion or queue a retry
that leads to a paid maintenance run. With its retry budget spent, IT can reuse an identical
native read-back request while it is queued or working. If the resume's request already ended
blocked and the checkpoint remains eligible, IT can queue its own read-back.

The switch (`server/incidents/repair/resume-control.ts`) says whether automatic repair resumes are
admitted, office-wide. It is one row on the control database beside the fence and the ledger, and
survives a restart and lease recovery. It starts paused, and a saved switch that cannot be read is
paused. Its table is created by the first change, never by opening it, so a release that starts
under a deployment's fence leaves the control database as it found it. Every change advances its
revision and records a reason and a time. A pause is always accepted. Enabling must name the
revision that was read, so a pause made in between is never overridden unseen. Pausing it pauses
no project and cancels nothing already admitted. `GET /api/incidents/resumes` reads it, `POST`
changes it (refused by the fence's gate like any other write), and `/api/health` reports it as
`repairResumes`.

The reading (`server/incidents/repair/assess-resumes.ts`) is returned as `resumes` by
`GET /api/incidents/<id>` once the incident's latest fix is found in the running release. For each
subject that fix bound it states one of: `no-route` (the fix declared none, the route is not valid
for the subject, or this release cannot dispatch it, with the reason its inventory row gives
where it gives one), `gone` (the subject cleared, or no longer
stands as the fix bound it; it is never resumed in a later form), `held` (it could be resumed and
the switch is paused), `due` (it could be resumed and the switch is enabled) or `admitted` (its
resume was queued for this fix; it stays so whatever the subject does next). It is computed from
the ledger on each read. An unadmitted subject with a route this release cannot dispatch reads
`no-route` while its stop remains open as bound. If the stop clears or changes, it reads `gone`.

The pass (`server/incidents/repair/resume-arrivals.ts`) runs on the incident timer after the
repair waits are kept, and never while a deployment holds the fence. For every `deployed`
incident it puts each subject the reading calls `due` to admission in its own project
(`server/incidents/repair/dispatch-resume.ts` for GitHub read-backs, `dispatch-ticket-resume.ts`
for `resume-ticket`, `dispatch-transition-resume.ts` for `review-pr`, `review-candidate` and
`requeue-implement`, `dispatch-writer-release.ts` for `release-writer`, `dispatch-assignment-resume.ts` for
`review-assignment`, and
`dispatch-checkpoint-resume.ts` for `reconcile-native-checkpoint`).
The pass reads the clock for each subject so admission uses that subject's current wait.

The deployment mark alone does not admit a resume. It says what was found when it was made, and
in the tick after a rollback, before the withdrawal pass has run, it names a release that no
longer serves. A resume is admitted only when the release that runs now is verified and known to
hold the fix (`server/incidents/repair/running-release.ts`): its commit is the one the mark
names, or GitHub was asked about it and said it contains the fix, by the answers the comparison
keeps (see Deployed fixes). Otherwise the subject is refused as `release-unconfirmed` and tried
again next pass. The request records the release that ran, not the one the mark names.

A job's admission (a ticket's is described under A ticket's resume, above) reads everything at
that moment, with nothing awaited between the checks and the write, and refuses when: a resume is already bound for
that incident, subject and fix (it is returned, never repeated); the project is paused or
draining; the route is not dispatched in that form; the repair wait of that incident is not in
effect for the subject's exact stop, because it ran out, the stop changed, or something stronger
explains it (see Repair wait: a hold, a decision, a merge approval, a prerequisite, an unsettled
write, missing authority); the subject has no delivery job in that project, or the route's key is
not that job's; another request for that key is queued or working; the route's `head` is not the
one its handler would take for that job now (`head-mismatch`, below); or the same request
completed earlier and stands as its own answer. Otherwise, in one project transaction, the existing request
is queued through `enqueueRequest`, marked with `repairResume` (incident, subject and digest, fix
event and commit, action, a digest of the payload, the release, the time), and the subject's
repair-wait marker is removed. The request's admission-journal row commits with it. No counter,
attempt count or budget of the job is changed; the scheduler runs the request under its existing
ownership and the handler checks its own preconditions.

Three job routes are synchronous transitions rather than requests: `review-pr`, `review-candidate` and
`requeue-implement` (`server/incidents/repair/dispatch-transition-resume.ts`). Their admission
makes the checks above, except the head and the earlier completed request, and also refuses while
a scheduler claim is active for the job. Then, in one project transaction, it makes the transition
the operator's command makes, with the same checks and the same status and detail on the job: for
the reviews `server/scheduling/review-transitions.ts`, shared with `recheckPR` and
`recheckCandidate`; for an implement `requeueImplement`
(`server/delivery/recovery/implementation/requeue-waited-implement.ts`), shared with the
operator's `requeue-implement`. It then saves a `completed` request as the receipt of the resume
with `repairResume` and how the job stood, removes the repair-wait marker and emits
`repair-resume-admitted`. It does not emit the operator's event, so a later recheck or requeue by a
person reads as moved by hand. A transition its own checks refuse is `transition-refused` and
writes nothing. No admission-journal row is written: the receipt is no queued work, and the
scheduler reads a completed request as terminal. The admission finds the job by the bound ID; the
operator's command finds the first job of the key that is not cancelled. Both refuse while a
scheduler claim is active on the job as delivery work, by kind and ID.

A writer release. `release-writer` takes `{ key, head }`, where `head` is required: the ID of the
dead writer run, compared exactly as given. The generic job admission refuses it as
`not-dispatchable`; `server/incidents/repair/dispatch-writer-release.ts` admits it. It makes a job
resume's checks (above, except the earlier completed request), refuses while a scheduler claim is
active for the job, and finds the job by the bound ID even where another job shares its key. Then
the harness's own restart rule, short of its allowance (`stoppedWriter` in
`server/delivery/attempts/restart-writer.ts`), must name a dead run of the job, and `head` must be
that run: otherwise `head-mismatch`. The wait's deadline is read again after those reads and just
before the write. In one project transaction it saves the grant on the job (`job.repairRelease`:
the resume identity, incident, subject, fix event and commit, the run, its stage and the accepted
head), a `completed` receipt with top-level `head: ''`, `repairResume` and how the job stood,
removes the repair-wait marker and emits `repair-resume-admitted`. The job stays stopped and no
counter changes. The harness's restart spends the grant at a later poll with all of its own
checks (see the writer restart, above); a grant admitted before a withdrawal of the fix is still
spent that way, while the outcome is judged only while the release that runs now holds the fix.

`requeueImplement` requeues a job blocked at `implement` with the approach guard's message, whose
last two implement results are a structured wait or decision and then a passed result the guard
rejected. It refuses a job with a pull request, a hold, a write to read back or an active worker,
and a legacy recovery job. It runs the guard on a copy without the rejected result and requeues
only if the guard accepts it; the scheduler then runs implement again, a paid model run. A job
whose pair a later run replaced is refused, so a resume under a later fix is `transition-refused`.
The guard's rejection (`APPROACH_GUARD_REJECTION`, `server/delivery/pipeline/approach.ts`) names
uncertain effects among its reasons but reports no write. `classifyStop` therefore labels a new
stop with exactly that message, bare or as saved, `unclassified`, after the typed errors and
before the uncertain-write wording. A longer message and a typed uncertain effect stay `uncertain-effect`,
and a write still unconfirmed on the job is read from its receipts, which keeps the repair wait
from holding it. A stop saved before this rule keeps its saved kind, `uncertain-effect`, so its
resume is `wait-ended`. The transition saves no stage step, so declare `stage-left` for
`implement`. Acceptance saves a rejected passed result as a step before it rethrows
(`server/delivery/pipeline/accept-stage-result.ts`), so `stage-result-passed` for `implement` can
read as crossed while the job is still blocked at `implement`.

An assignment review's resume. `review-assignment` is a synchronous transition too
(`server/incidents/repair/dispatch-assignment-resume.ts`), for a subject `project/intake/ID`. A
resume already bound for that incident, subject and fix is returned first, even once the review is
gone. Then its admission refuses when: the project is paused or draining (`project-paused`); the
route is not `review-assignment` dispatched for an assignment review (`not-dispatchable`); the
subject is not an assignment review of this project, or the project does not hold that review
(`no-record`); the repair wait of that incident is not in effect for the review's exact stop, or a
later review of the same ticket supersedes it (`wait-ended`), since the scheduler and observation
read only the last review stored for a ticket; the route's key is not the review's ticket
(`key-mismatch`); a request for that ticket is queued or working, in the recovery queue or in the
delivery queue, where a Jira/Azure `start-pilot` waits, or a scheduler claim is active for the
review itself (`request-pending`). The wait's deadline is read again just before the write. Then,
in one project transaction, `requeueAssignmentReview` (`server/scheduling/assignment-transition.ts`)
refuses a review that is queued or working, or whose ticket a delivery job holds in any status but
`cancelled` (`transition-refused`); otherwise it sets the review `queued` with `queuedAt` from the
store's clock and changes nothing else. The admission reads the wait again, and one that ran out
undoes the transaction. It saves a `completed` delivery-lane request as the receipt with
`repairResume` and the review's baseline (no steps, at `assignment-review`), removes that review's
repair-wait marker and emits `repair-resume-admitted`, the only event, with no role. The baseline
records that event's ID. No admission-journal row is written and the receipt is never run.

The review keeps its IT ownership-recovery count (`itRecoveryAttempts`) and its read-retry record
(`retry`) exactly as they were. A spent budget does not refuse the resume: a review whose read
retries are marked exhausted, whose three retries are spent before the flag is set, or whose IT
recoveries are at their cap of three is resumed once per fix (Joe, 2026-11-24, "Resume it once").
No budget is reset or replenished, so the ordinary retry planner and IT's ownership recovery keep
their own limits; the receipt is what limits the Office to one resume per fix. The operator's
`review-assignment` command (`recheck`, `server/scheduling/operator-commands.ts`) is not changed and
is not this transition: it picks the latest review of the key, returns without a word while that
review is queued or working, resets the IT count, stamps the wall clock and emits
`assignment-recheck` as the PM. A person's `review-assignment` or `defer-non-ready` command after
the resume reads as moved by hand.

The head check (`server/incidents/repair/route-head.ts`) asks the handler's own admission rule,
the function the handler itself calls when the request runs, so admission and execution cannot
come to disagree about which run a request may read. A handler refuses any run but the one that
rule names, and a request it refuses ends blocked with the resume spent; so a head it would not
take is refused before anything is queued. By route: where a saved prerequisite result sends an
implementation request to the handoff, the one latest completed writer that handoff reads, else
the implementation recovery candidate's run; the validation candidate's; the scope-repair
candidate's; for preparation at `draft` the published-draft candidate's, else the
completed-conflict-draft candidate's, and at any other stage the post-conflict or ordinary
read-back candidate's; for a base update the board preflight's commit; for closeout a pending cleanup's original run, else the closeout recovery
candidate's; and for `reconcile-review` with a head
the run of a saved negative continuation review, or the original worker of an eligible historical technical-review refusal. A form without a head is admitted only when
the handler's saved-result form is what would run: no exact original stands, and the job is the
one that form reads (`prepare-pr` and blocked; `update-base` and stopped; for closeout the first
job of that key at `closeout`, cancelled ones included, since that is how the saved closeout is
found). A base update whose dead writer run qualifies for the harness's own restart is refused in
either form, for as long as it qualifies and so also after the six-hour restart window. Its work returns to a person when the wait runs out. A head given where the saved-result form would run is refused,
also where the handler would ignore it (`reconcile-base-update`, `reconcile-review`). A job that
shares its key with another job that is not cancelled is refused, since every handler finds its
job by key, and a rule that throws is a refusal. `reconcile-review` without a head is not checked
this way: it is queued at whatever stage the job stands, and its handler refuses it then if no
completed PR review is saved. The check comes last, after the pending-request check; it reads the
job, its runs and their saved evidence and writes nothing. Reading takes time, so the wait's
deadline is read again afterwards, moved on by what that reading took on the project's clock: a
wait that ran out meanwhile is refused `wait-ended`, whatever the rule said.

One resume per subject and fix: any request in the project's store that carries that binding
counts, whatever its status, and recovery requests are never pruned. The binding is matched by a
digest of the incident, subject and fix event (`server/incidents/repair/resume-binding.ts`), not
by those strings: everything saved in a project's state passes the credential redaction, which
can change an event ID a person chose, and a digest comes back as it went in. The project's store
is the authority. The ledger records afterwards. Each pass first gives every bound request in
every project its `resume-admitted` event, taken from the saved request and dated when it was
admitted, whatever state the incident is in by then; so an admission whose event was lost is
recorded without queueing again, even after its fix was withdrawn. A refusal is one
`resume-refused` event per subject, fix and reason, a subject held by the paused switch included
(`resumes-paused`). Neither changes the incident's state or revision. A refusal consumes nothing:
the subject is put to admission again each pass and is admitted if the reason goes while its wait
still holds. `wait-ended` covers both a wait that is over for good and one that a hold, decision,
prerequisite or unsettled write outranks for now. The refusal the queue itself makes
(`already-reconciled`) is undone as a transaction, so no refusal writes a project. The head check
comes before it: a run an earlier request already reconciled is one its handler no longer reads,
so that binding is refused `head-mismatch`, and `already-reconciled` is left for a head the
handler would still take. A stop whose
wait already ran out is not resumed; it has gone back to a person.

After that pass the Office judges what became of each resume it queued
(`server/incidents/repair/judge-resumes.ts`): for every `deployed` incident, each subject of its
latest fix whose admission the ledger holds, and only while the release that runs now is verified
and known to hold the fix (the deployment mark alone can outlast the release it names). The
reading (`resume-outcome.ts`) is pure and takes the first that applies: `recurred` (the ledger
recorded the subject opening in the same incident after the deployment mark that stands, by its
own order of writing, `IncidentLedger.openedAfter`, and the project did not date that stop at or
before the mark; a resume is admitted only for a subject that still stood as bound, so such an
opening followed the admission too, unless the mark was made again after it); an outcome already
recorded, unless it is `chained` or `stalled`; `untested` (the fix's mark was withdrawn and its
replacement followed the admission in ledger order or is dated after the saved admission time,
which also covers late admission records); `gone` (the project no longer holds the request);
`untested` (the binding does not record how the job stood); `moved-by-hand` (an operator's command
event for the request's ticket after the admission's own project event: `pr-preparation-queued`,
`candidate-base-update`, `candidate-review-recheck`, `pr-review-recheck`, `implement-requeued`;
for an assignment review only `assignment-recheck` and `pickup-deferred`, so neither list moves
the other's subject);
`untested` (the boundary is undeclared); `advanced` (the declared boundary is crossed,
`boundary-crossed.ts`) or `untested` when it cannot be judged; `gone` (the job is missing or
cancelled); `stalled` (see below), which replaces `chained` and is not followed by it; `chained`
(the job, or the resume's own request, opened in another incident after the admission). A boundary
crossed by any automatic path counts; the request's own end is never evidence, since a completed
request can leave the job where it was. So that "after the admission" can be read at all, admission saves on
the binding the job's step count and stage and the ID of the project event it emitted: a job's
steps carry no time. A changed outcome is recorded as one `resume-outcome` event and as the
subject's entry in the fix's `outcomes`, with the incident's revision advanced and the incident
read again for every subject. The project's own date for a stop is known while the projection
holds the subject; once it has let a long-cleared subject go, the order of writing decides alone.
The project's events are read only while a subject's outcome is still open, and the other
incidents only while it can still be called chained or stalled. The pass changes no incident state and writes no
project store, and asks the deployment fence before each subject is read and again before each
write.

A ticket subject (`project/delivery/ticket:KEY`) is read by the same rules from the ticket's own
records. Its request is the delivery request bound to the resume. The ticket is seen as a job
(`ticket-progress.ts`): its stage, completed at `complete`, and one step per row of the project's
`attempts` table in the order saved, with the outcome the attempt ended with; admission saves the
attempt count as the step count. A read-back that accepts the earlier run saves no attempt, so it
crosses `stage-left` and not `stage-result-passed`. An operator's move is read from the delivery
queue (`ticket-moved-by-hand.ts`): a later request for the same ticket that is marked `operator`,
is a QA-plan retry or is a saved-implementation continuation. `DeliveryRequest.operator` is set
only for a request the `start-pilot` or `resume-ticket` command creates
(`server/office/http/commands.ts`); a command that finds one already queued or working creates
none. Activity is the ticket's delivery work in the work log (a pipeline stage, `readback`,
`reconcile`, `transition`), found by the ticket's key since those runs carry no request ID. The
resume's own request is looked for elsewhere as `project/delivery/ID`. Admission marks that count as
counted (`stood.ticketAttemptsCounted`), and a marked count is trusted as it is. A ticket's resume
admitted before attempts were counted recorded none and carries no mark; where attempts had begun
by its admission time it is read as not recording how the ticket stood, which is `untested`. The
ticket's attempts are read only while its outcome is still open: a final outcome gives way only
to a recurrence, which the ledger alone shows.

A checkpoint subject (`brain/checkpoint/ID`) is read by the same rules, as a checkpoint whatever
its ID begins with, and its request is the native read-back bound to the resume. A checkpoint has
no stage of its own and no steps, so in place of a job the pass supplies whether Brain still
holds the checkpoint and the crossing read from the binding's original run
(`checkpoint-progress.ts`). Only `record-settled` is judged; `stage-left` and
`stage-result-passed` are `untested`, and so is a binding saved without `stood.run`. It is crossed
when the checkpoint is completed and, among the steps the original run saved after the admission,
there is a passed `checkpoint-native-readback` whose `native-checkpoint-readback` receipt is
verified, certain and, read as JSON, names this checkpoint and that run. Whichever request made it
counts. A checkpoint the ordinary completion read-back closed (`checkpoint-completion-readback`,
`server/maintenance/completed-checkpoints.ts`), or any other completed checkpoint without that
proof, is `untested`, so an ordinary completion alone never verifies an incident. For a
checkpoint Brain still holds, a missing original run, one with fewer steps than at the
admission, or a checkpoint and run that no longer name each other cannot be judged. A checkpoint
that is gone, with nothing earlier deciding, is `gone`. The move is read from the project's
events by ID (`checkpointRetried` in `moved-by-hand.ts`): the first `checkpoint-retry-queued`
after the admission's event whose message begins, compared literally, with
`Original maintenance <stood.run> reconciled. Brain checkpoint will retry after `. That event
names no checkpoint and no actor; a person's retry, IT's, the not-started recovery and the
refresh continuation emit it alike, and any of them reads `moved-by-hand`. The resume's own
request is looked for elsewhere as `brain/reconciliation/ID`.

An assignment-review subject (`project/intake/ID`) is read by the same rules, as a review whatever
its ID begins with, and its request is the completed receipt. A review has no steps, so in place of
a job the pass supplies the bound review's status, read by its ID, and a crossing read from that
review and from delivery of the receipt's ticket (`review-progress.ts`). The review's own
decision counts once its intake claim ends. `stage-left` for `assignment-review` is crossed when
the review ends `ready` or a non-cancelled delivery job holds the ticket. The job proves departure
even while the claim is active or after the review is cancelled or removed. `record-settled` is
crossed only by the bound review's own decision of `ready`, `owned` or `held`. A later review of
the ticket, a delivery job or the receipt is no such decision. `stage-result-passed`, another
stage and a baseline at another stage are `untested` on
the first pass. A review that is missing or cancelled, with nothing crossed and nothing earlier
deciding, is `gone`. The move is read by the receipt's ticket after the admission's event, so it is
found once the review is gone; a later review of the ticket shares that key. Activity is the work
log under the review's ID and the receipt's.

A resume that shows nothing is `stalled` after 24 hours (`stalled-resume.ts`): asked after every
final reading and before `chained`, which it replaces; like `chained` it gives way to any final
outcome and to `recurred`. The 24 hours run from the latest of the admission, the last start,
heartbeat or end of a run filed under the job or under the resume's own request (for a
checkpoint, also under its original run, where maintenance is filed)
(`resume-activity.ts`; a job's `updatedAt` is not read, since many changes do not set it), and the
subject's last standing change in any incident (`IncidentLedger.subjectChangedAt`). The Office
suppresses a `stalled` judgment while the project is paused or draining or the subject is open
in any incident with an `expected` wait. Time spent waiting still counts toward the 24 hours if
nothing moves.

Then the Office settles incidents (`settle-incidents.ts`, verdict in `verify-incident.ts`), from
the ledger. A `deployed` incident is settled only while the release that runs now is verified and
known to hold its fix. While a release comparison is pending or inconclusive, the incident stays
`deployed` and judging and settlement pause. If the comparison confirms the fix, both resume
under the same deployment mark for non-display incidents. The withdrawal pass returns the
incident to `shipped` if the release identity is unknown, the comparison confirms the fix is
absent, or a display mark differs from the verified running activation.

A `deployed` incident becomes `recurred` when a resume's outcome is `recurred` or the ledger
recorded any subject of the incident opening
after the deployment mark's own event, resumed or not, named by the fix or not (Joe, 2026-11-22).
"After" is the ledger's order of writing, not the times on the events, so a clock that steps back
decides nothing; a subject whose own saved stop the project dated at or before the mark stopped
before it and does not count. The first recurrence decides. It becomes `verified` when every
subject of the latest fix is accounted for and at least one resume `advanced`: accounted for is a
binding with no route, a stop that cleared or changed without a resume, or a resume with a final
outcome; a subject still held or due, a resume that is pending, `chained` or `stalled`, and a
subject bound to a route this release cannot dispatch (which the reading also calls `no-route`)
are not. Otherwise it stays `deployed`; no `needs-joe` move exists yet. A `verified` incident
becomes `recurred` when the ledger observes a subject opening and records it after the verification
event, whatever release runs. Stops the project dated at or before the deployment mark are
excluded here too. Each move is one event (`incident-verified`,
`incident-recurred`; legal only from those states, `server/incidents/transitions.ts`) with the
new state and revision; a verification is also noted on the incident. The pass asks the
deployment fence before each listing, each incident, each admission lookup, each opening history
read and each write. `repair-started` and `dismissed` were already legal from `recurred`.
The other passes handle the consequences of leaving `deployed`. Repair-wait markers are kept
for `fixing`, `shipped` and `deployed` only, so the
markers of subjects not yet resumed are removed on the next pass and that work returns to
ordinary recovery; no resume is queued or judged for the fix any more; and the deployment mark is
no longer withdrawn or renewed.

A boundary is read three ways, for a delivery job. `stage-result-passed`: a step of that stage
whose result passed, saved after the step count the admission recorded; a job that now has fewer
steps than that cannot be judged. `stage-left`: the job is at another stage and is not cancelled;
a job that was not at that stage when it was resumed cannot be judged. `record-settled`: the job
is completed. Which step each route's read-back saves, and which it leaves to later work, is
listed in the [operator's guide](incidents.md#what-became-of-a-resume).

`reconcile-review` without a head ends in the job's normal continuation under its existing merge
authorization and readiness requirements. Once queued, a resume is an ordinary recovery request:
with the wait lifted, IT's own recovery for that job finds the identical request, adopts it and
counts one attempt (`server/it/recovery-attempt.ts`), and a request whose head is a run's ID
keeps the harness from restarting that run (`server/delivery/attempts/restart-writer.ts`).

The status includes the `resumes` assessment while the incident is `deployed` and its latest fix
carries a deployment mark, including while a release comparison is pending or inconclusive.
`resumes` becomes `null` when withdrawal returns the incident to `shipped` or settlement moves it
to `verified` or `recurred`.

**Release identity.** The service can name the release it runs only from records it can check
(`server/office/release-identity.ts`). The identity is `verified` when all of these agree: the
service runs from a release directory of its data root; that directory's `release.json` names the
directory's commit and the content hash loaded at start-up; and the receipt a deployment wrote
after verifying its activation (`active-release.json`) names the same commit and hash and the
digest of that `release.json`. Any disagreement, and any record that is missing, is `unknown` with
its reason; a reason never repeats text read from a file. `/api/health` reports it as `release`.
It is read on demand: a release that starts under a deployment is unknown until that deployment
records it, and a release without a matching receipt stays unknown however it was started. The
receipt identifies the release, not the process: the same recorded release restarted is still
verified. Paths are compared as physical paths, so an alias for the data root changes nothing.

**Deployed fixes.** A merge or a binding never makes a fix live. After each observation, and so
never while a deployment holds the fence, the Office takes every `shipped` incident and compares
the fix commit with the release it runs (`server/incidents/deployed-fixes.ts`). When the release
identity is verified and GitHub reports the fix commit in the history of the release commit, one
`fix-deployed` event is recorded, the fix carries the release (commit, hash, deployment, activation
time) and the incident becomes `deployed`. Marking a display fix in a later release requires a
controlled probe, matching installed selector and regression pins, a fresh passing reading and
a verified descendant comparison.
A release that does not hold the fix records nothing and the incident stays `shipped`. When the
identity is unknown, one `release-identity-unknown` event per incident, fix and loaded hash
explains why. If the Office withdrew the fix because its release identity was unknown, the key also
includes the withdrawal event.
An explanation changes no state and needs no GitHub read. An unclear or failed comparison is
retried on a later tick. A definitive answer holds for the life of the process, with at most ten new
comparisons a pass, and each pass starts after the incident the last one asked about, so reads
that keep failing do not hold up the rest. The receipt is read again before a fix is marked: if it
changed while GitHub was asked, nothing is recorded and the answer is kept. A comparison in flight
keeps `/api/health` busy, and it stops, reading and writing nothing more, as soon as a deployment
holds the fence. `fix-deployed` cannot be written through the events route. What a deployed fix
resumes is under Resume after a fix.

In the same tick, before the pass above, the Office checks every `deployed` incident against
the running release (`server/incidents/withdrawn-fixes.ts`).
The Office records a `fix-withdrawn` event when the release identity is unknown, when GitHub
confirms the running release lacks the fix, or when a verified activation changes for a display
incident. The fix loses its deployment mark, retaining the release the mark named, when it was
set and why it went (`not-in-release`, `release-identity-unknown` or `display-release-changed`).
The incident returns to `shipped` and can receive a new mark through the pass above.
A display mark belongs to one activation. Any other verified activation, including the same commit
activated again, withdraws the mark with `display-release-changed` without a GitHub read and requires
a fresh mark. For other fixes, a release that still holds the fix records nothing. The Office reuses
the answer for the commit the mark names and compares another verified release once.
An unclear answer or a failed read withdraws nothing. The two passes share definitive answers,
skip repeat attempts at failed comparisons in the same tick, and share ten reads per tick, with
withdrawals first. When withdrawals use all ten reads and leave arrivals waiting, the next tick
reserves one read for arrivals. A release identity change between the reading and the write
withdraws nothing that tick. `fix-withdrawn` cannot be written through the events route. A withdrawal neither
shortens nor lengthens a repair wait: the mark it removed still
counts as the progress it was (see Repair wait).

**Evidence packet.** What the Office knows about one incident, bounded and hashed, for a verdict to
be tied to (`server/incidents/evidence-packet.ts`). It is built from the ledger and the running
release only; no project store is read. It holds the incident's identity, state, cause, research
status and revision; the loaded hash and the release identity; at most 50 subjects, open ones
first and then the most recently cleared, each with the facts the ledger holds for it (key and
digest, stage, saved stop, last worker run, head, whether a write is unsettled, expected wait,
sources, episodes and bounded evidence); the repair issue; the last five fixes without their
bindings; the last five dismissals and whether each lapsed; and the count of events with the ID,
time and kind of the last 30. Every list that is cut states its total, and the packet as JSON never
exceeds 256 KiB: subjects are taken whole and in order for as long as they fit, so a key or a
digest is never cut. Credentials are removed from every string before the digest is taken, so the
packet carries the SHA-256 of exactly what is handed out; it has no time of its own, and the same
ledger state and release give the same bytes. Wording a provider or a model wrote appears in it
only as bounded evidence; nothing in a packet is an instruction or grants anything.

**Dismissal.** A verdict that the stop is correct can be remembered, against exactly what it
judged (`server/incidents/dismissal.ts`). `dismissed` carries a reason, the digest of the evidence
packet the verdict was formed on and 1 to 20 citations; a citation is a path in the running
release, the SHA-256 of that file as the citer read it, and optionally a line. It is allowed from
`observed`, `triaged` or `recurred`. The Office refuses it unless the digest is the one it computes
for the incident now and every citation matches the code it loaded at start-up; those versions
come from the service's own manifest, never from the caller. It records the subjects open at that
revision as they stood, and the loaded hash. The reason is kept as evidence only: its first line,
at most 1,000 characters, credentials removed, including the value of a credential property in
pasted JSON. The digest of the reason exactly as it was sent is kept beside it, so the same event
ID sent again with other words is refused as a different request.

A dismissal holds only while what it cited and what it judged stay the same
(`server/incidents/dismissal-validity.ts`). After each observation the Office checks every
dismissed incident: a cited file that changed or left the running release, a subject that was not
part of the dismissal, or a covered subject with a new episode or another stage, stop or head,
lapses it. One `dismissal-invalidated` event records the reason, the dismissal stays on record
marked as lapsed, and the incident returns to `observed`. A covered subject that clears, and a
change to a file the verdict did not cite, do not lapse it. The check reads and writes only the
ledger. Research eligibility is still computed from the stops alone; a dismissed incident is left
out of the research listing rather than made ineligible. Nothing produces a verdict yet.

**Repair wait.** While an incident's repair is in progress (`fixing`, `shipped` or `deployed`), the
Office marks the exact stops that repair covers, in each project's own store, where the scheduler
and the recovery paths read (`server/incidents/repair/`). After each observation, and so never
while a deployment holds the fence, every subject the repair recorded that the ledger still holds
open exactly as recorded, and whose project record stands stopped the same way, gets one marker in
that project's coordination state (`repairWaits`): the incident, the repair event, a digest of
that event's ID, the issue, the subject and its digest, and how the stop stood (stage, episode,
saved stop, head). A saved marker is matched to its repair by the digest of the event ID, and the
expiry event's ID is derived from it: the ID itself is saved through the credential redaction,
which can change one a person chose. A marker saved without the digest is matched by the event ID,
and an expiry recorded under that ID stands and is not recorded again. The two kinds of expiry ID
differ in shape, so one repair's digest is never read as another repair's event ID. This pass
writes only that marker map, one transaction per project; the fence is asked again before every
write. A stop already resumed for the repair's latest fix is not marked again, whatever became of
that resume: it has had its one resume (see Resume after a fix). The ledger keeps a subject as it
last saw it while it cannot see a project, so a record that has since stopped again or moved stage
is not marked on the ledger's word. A subject with no record of its own in a project store (an IT
recovery, an investigation, an outbox-only item, a worker run, a paused project) is not marked.

A wait is in effect only for the stop it was admitted for. The project-side check reads the record
the way observation does: a new episode, or another stage, saved stop or head of the same record,
ends the wait without any write, and a marker is read only for the project it names. A marker
follows the repair's own progress (its start, a fix bound, that fix found in the running release,
including a finding since withdrawn)
and runs out 48 hours after the last progress that reached it in time: progress that comes more
than 48 hours after the one before it came after the wait had run out, and does not revive it. The
expiry is recorded once, on the marker and as one `repair-wait-expired` event on the incident, and
the original cause is counted again. An expired wait is never brought back for the same repair and
subject: the expired marker is kept while the repair covers the stop, and if the marker was
removed in between (the stop changed and changed back) it is rebuilt from the recorded expiry, as
expired. A new repair of the incident can admit a new wait. A marker is removed when its incident
no longer carries that repair or the ledger no longer holds the subject as the repair recorded it,
and an expired marker only after its expiry is on record.

Where blocked work is counted for health, a wait in effect shows as `awaiting-repair`, and only in
place of an unclassified, failed or interrupted stop or a missing cause. A decision, a
prerequisite, a pause and an unconfirmed write are counted as themselves, also when they arise
after the marker. The scheduler's projection, and with it the cause and reason the ledger derives
a stop's identity from, are unchanged: a marked stop keeps its fingerprint, its incident and its
digest.

While a wait holds a record back, the Office leaves that stop alone
(`server/incidents/repair/repair-freeze.ts`). A record is held only while a wait is in effect for
its exact stop and nothing stronger explains it. It is never held while its project is paused or
draining, under a configured hold, parked on the board for any reason, waiting for a merge approval
or an answer, stopped for missing authority or authentication (by its saved stop or by the typed
failure of the run that worked it), gated by a prerequisite, or while a write for it is
unconfirmed: a saved stop that says so, a saved result of the record that still owes a read-back,
or a write still dispatching or uncertain in the project's Effects ledger. A delivery job's saved
results are judged by the pipeline's own rule for that, in any of its steps
(`server/delivery/pipeline/uncertain-effects.ts`); a ticket's by an uncertain receipt or an
unverified status change on its stage result or its transition; a maintenance run's by an
uncertain receipt. Those keep their own handling, whether they stood before the wait or arose after it.
One label is not read as an unconfirmed write: a dead hands-off writer's own process failure
(`server/incidents/repair/writer-process-failure.ts`). A timeout, inactivity or non-zero exit of an
`implement` or `update-base` run is typed `uncertain-effect`, and so is the job's stop, though such a
writer commits on its own branch only. Where the snapshot names its project, the harness delivers
the job, the stop's last worker is the latest run of the job's stage, and that run failed or was
interrupted with that typed failure, returned no verdict, had no completion accepted and has no
result saved, the stop kind and the failure are set aside for this decision, and every other
reason above is read as usual. The Effects ledger and the saved results then decide: a write of
the job or its issue still dispatching or uncertain, or a saved result that owes a read-back, still
keeps it from being held. The saved stop is not changed. The
unsettled writes and the prerequisites are read at the moment of each decision, from the project's
own store and with the scheduler's own validation (`server/incidents/repair/freeze-reads.ts`);
nothing about them is kept on the marker or between decisions. A reader that cannot make those
reads, or whose read fails, holds nothing back. A prerequisite in another project is not visible
to these reads and always gates. For a held record:

- an IT recovery about it spends no attempt, queues no request and does not become `needs-human`;
  it leaves one routine follow-up naming the repair issue. The record a recovery is about is read
  from the recovery's own ID: a checkpoint family names its checkpoint, a conversation read-back, a
  service probe and the Office-wide watches are about none, and every other family names a delivery
  job (`server/it/recovery-record.ts`). The question is asked afresh at every place a recovery
  could be written, on the project's clock at that moment: before an attempt and again after its
  awaited read returns, the budget rebuild at the start of a tick, the direct status writes for
  closeout and scope-repair read-backs and the ledger pass that would
  otherwise call an unvisited recovery resolved (`server/it/held-recovery.ts`). A wait that ends
  in the middle of a tick stops holding at once, so nothing written after it is lost; one that
  begins while an attempt is in flight keeps the attempt already counted and any request already
  queued, and writes no outcome;
- IT does not requeue its ownership read (`server/it/delivery-recoveries.ts`);
- its dead writer run is not restarted. The job stays the harness's to restart, so no other
  recovery takes it over in the meantime (`server/delivery/attempts/restart-stopped-writers.ts`).
  Nothing is read or written for it, including a failed read's note or a decline, until the
  worktree reset is sent; from that point the restart is completed whatever arrives;
- an investigation of the run that worked it is not ready. A run belongs to the record its request
  is (a job, a delivery request, an intake review, a maintenance run, a checkpoint, a harness
  request, a notice or a conversation), and a stage run without a request to the ticket whose stop
  names it; a delivery request that only repeats a stopped ticket's stop is that ticket; a Slack
  delivery is about no stopped record (`server/it/investigations/source-record.ts`). The
  investigation is judged on its own runs as well: when a run under investigation itself failed
  for authentication, permission, ownership or a write of unknown outcome, the investigation is
  never held, whichever record it resolves to. That check reads the run's own typed failure, so a
  dead writer held by the exception above can still be investigated while its recovery and
  restart are held
  (`server/it/investigations/held-investigation.ts`, used by `readiness.ts` and by Harper's guard);
- Harper does not hand it to Morgan or nudge IT about it, including through a recovery or an
  investigation about it; the follow-up record is still kept (`server/knowledge/blocker-followups.ts`);
- its read-back or follow-up request is not shown in the outbox, and a held intake review is not
  named in the shared session-visibility request (`server/conversations/outbox.ts`). Wherever the
  outbox is saved or served it is projected as it reads now, at one time sampled from the
  project's clock and with the project's current reads (`server/conversations/current-outbox.ts`):
  on every event, at start-up recovery, after assignment polling, in the messages endpoint, the
  project summaries and the snapshot. A held stop keeps its identity in the incident ledger.
  When a major reservation also has an adoption stop, the ledger uses the served repair-wait
  and retry rules to decide whether to fold that item into the delivery stop. It keeps the
  adoption stop separate when it cannot establish delivery stop visibility.

Nothing is reset, resumed or rewritten: recovery attempts, read-back counts, restart counts and
investigation attempts are exactly what they were. When the wait ends or expires each path
continues from them under its own rules, and the outbox request returns. A wait does not extend a
path's own time limit: a writer run that stopped more than six hours ago is no longer restarted by
the harness, so after a long wait that job is a person's to read back, unless a `release-writer`
resume after the fix grants it one more restart. An `update-base` job in that state is not resumed
by `reconcile-base-update` (see Resume after a fix): only `release-writer` resumes it, and without
it the job is a person's. The Office's own bounded retry of a transient failed read is not held. The
scheduler's dispatch is unchanged; a held record was already not running.

**Rollout note (issue 592).** No new stop, failure, expected-wait or blocked-cause values.
The relabels are exact: a gh 408, 429, 499 or 500 diagnostic that was `unclassified` is now `transient`, its
expected wait going from none to `retry` while the stop is eligible; existing 502, 503 and 504 matches gain the
counted delivery tail. A pending qualified board read-back changes expected `uncertain-effect` to `retry`; a
pending attributable GitHub quota retry changes expected `provider-wait` to `retry`. An exhausted or ineligible
GH-407-shaped stop with its write unresolved reads `uncertain-effect`. These transient incidents get no repair
wait. Deploy PR 578's incident grouping before or with this change.

## Code owners and verification

| Process boundary | Owning source |
|---|---|
| Fair dispatch, lanes and claims | `server/scheduling/scheduler.ts`, `server/scheduling/scheduled-work.ts`, `server/workers/assignment-context.ts` |
| Common worker assignment, provider execution, output and lessons | `server/workers/worker-runtime.ts`, `server/workers/handoff-guidance.ts`, `server/workers/parse-result.ts` |
| Feature research, questions, plan and release | `server/features/workflow.ts`, `server/features/progression/`, `server/features/questions/`, `server/features/release/` |
| Approach and optional gates | `server/delivery/pipeline/approach.ts` |
| Jira/Azure transitions | `server/jira-azure/ticket-stage-runner.ts`, `server/jira-azure/workflow.ts` |
| GitHub result acceptance, merge and closeout | `server/delivery/pipeline/accept-stage-result.ts`, `server/delivery/harness/`, `server/delivery/readiness/`, `server/delivery/closeout/` |
| Independent QA and coverage | `server/qa/assignment.ts`, `server/qa/criteria.ts`, `server/qa/report-evidence.ts` |
| External actions | `server/store/effects.ts` |
| Release build, deployment and rollback | `server/release/` |
| Incident observation and cause identity | `server/incidents/` |
| Release identity and recognition of a deployed fix | `server/office/release-identity.ts`, `server/incidents/deployed-fixes.ts` |
| Evidence packets, dismissals and their lapse | `server/incidents/evidence-packet.ts`, `server/incidents/dismissal.ts`, `server/incidents/dismissal-validity.ts` |
| Repair waits: marker, admission, expiry, effective cause | `server/incidents/repair/` |
| IT, maintenance and native workflow evidence | `server/it/`, `server/maintenance/` |
| Harper and assignment learning | `server/knowledge/lesson-selection.ts`, `server/knowledge/lesson-exposure.ts`, `server/knowledge/learning-events.ts` |
| [Sharing a verified method](knowledge-loop.md#sharing-a-verified-method) | `server/knowledge/sharing/`, `server/knowledge/office-lessons.ts` |
| Conversations, notifications, time and cost | `server/conversations/`, `server/time/`, `server/telemetry/`, `server/leadership/` |

Behavioral checks must prove that all roles use the shared boundary, a normalized
negative result stays negative without another provider turn, missing or changed
criteria cannot pass, older v1 reports still parse, and current-head evidence is
still required. Existing ownership, Effects and staged-delivery tests retain
their original authority. No diagram or unit fixture establishes live QA success.

## Research references

The architecture decision reuses the installed harness instead of installing a
new framework. The recommendation draws on [Anthropic's composable workflow
guidance](https://www.anthropic.com/research/building-effective-agents),
[A2A's task/input lifecycle](https://a2a-protocol.org/latest/topics/life-of-a-task/),
[JSON Schema's structural constraints](https://json-schema.org/understanding-json-schema/reference/object)
and [AWS's retry/idempotency guidance](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/).
These support the design distinctions; they do not prove improved Office
throughput, a successful recovery or an applied lesson.

## Daily checkpoint admission

The coordinator checks the project’s daily handler before calculating the next date or queuing work.
Each Azure project uses mailbox intake. On GitHub, Brain uses native maintenance, CMS Field Vocabulary
uses maintenance follow-up, and Accessibility Standards uses the source scan for its registered
repository. The project’s checkpoint policy supplies the Eastern hour and weekend rule for its
handler. Delivery-only projects continue assignment polling and show no scheduled checkpoint.

Admission applies to future dates. Existing checkpoint records retain their dispatch and read-back
paths, including the handover evidence guard on maintenance requests. Morgan owns the December 2
UI Design Brain checkpoint and its PM outbox read-back ([#1103](https://github.com/JFusco/the-office/issues/1103)).

## Accessibility Standards checkpoint

The Accessibility Standards project's private Office registration sets
`policy.checkpoint.hour` to `16` and `policy.checkpoint.weekends` to `true` for a
daily 4 p.m. America/New_York checkpoint. It sets `policy.handsOff` to `true`
and `policy.merge` to `harness`, and selects Pin Courier and wiki PRs for
adoption; wiki PRs are no longer adopted ([wiki automation](wiki-sync-adoption.md)). The operator read back the saved registration and resolved policy.
Live service readback and observation of the scheduled checkpoint follow merge.

The checkpoint requires the latest main-branch freshness workflow run to be a
completed, successful scheduled or manually dispatched run created within the
past 36 hours. If that run is missing, unfinished, failed, ineligible, stale, or
its report cannot be read, the checkpoint blocks before dispatching the PM.
The Office saves `source-scan` before reading GitHub and `source-review` before
dispatching the PM. With the claim ended and no worker, saved step or unsettled
Effect, outbox readback can settle an interrupted scan or a recorded scan failure
as unfinished. It retains the error and allows a deliberate new request. A stopped
`source-review` uses the original worker readback.

Before dispatching the PM, the Office matches the trusted scanner issue to the
archive ID, uploaded ZIP digest, run attempt, checkout revision, official URL
and locator coverage in its body. It verifies the selected publisher edition,
representation, normalized text and exact passage with the same extraction
rules as the scanner. The producer seals the scan-time representation for a
rolling source with no exact immutable edition. The Office opens it only after
verifying the original archive and its workflow attempt. If a capture expires,
a matching private run copy or verified publisher edition can supply its text.
A different live page leaves that side unavailable when neither source survives.

For a pre-capture observation of a complete, text-only root, the operator may
bind a retained retrieval to the original scan and locator. Store its private
HTML and the verified acquisition receipt in the Accessibility project's
`retained-sources/` directory, named by their SHA-256 digests with `.html`
and `.json` extensions. The producer's `retainedCopy` names that receipt.
The reader checks the receipt, source, locator, representation and normalized
document before accepting the historical side as a private copy.

The release owner provisions the dedicated recipient private key in
`accessibility-source-evidence.pem` under the Accessibility project data directory.
The service's user must own the file with mode 0600. Verify the public
fingerprint against the producer, preserve the previous key and record custody
before any rotation. The repository's Actions artifacts currently retain
captures for 90 days. Verify a naturally scheduled capture after deployment
through the ordinary private comparison. Record the exact archive, attempt and
`sealed-capture` proof for the verified source. A key-present check or a
synthetic comparison does not establish production readback.

An older full scan can supply omitted scope while the accepted baseline and
contract inventory still match. The Office checks intervening attempt execution
times, including reruns of earlier-created workflows. A covering reversion or
an interval the Office cannot verify blocks the older proposal.

The Office retains verified text and the comparison in the original maintenance
run's private artifacts and removes temporary archives and sealed members.
When a scanner enriches an issue, the packet records the original archive's
verified scope or the reason it is unavailable. Each run keeps its own scan
identity. Repeated missing evidence uses a stable reference to the source,
side, historical version and affected scope. An unavailable passage leaves the
baseline and that issue in place. A verified retrieval failure has its own
non-actionable disposition and independent comparisons can still be assessed.

When a verified index comparison covers the accepted locators, all compared
passages and required links agree, and verified history has no full observation
for that source, the private packet records a wait for a matching full scan.
Both PM readers obtain this wait from the verified file. The PM can complete
the read-only review with a cited leave-unchanged finding. The handoff checks
the current issue body before recording the wait in the Maintenance ledger.
Any actionable finding still requires current ownership, hold and acceptance
checks. A separate worker refusal still follows the original read-back path.

The next scheduled checkpoint compares fresh scanner history. It can renew the
wait or clear it when the history contains a matching full observation. Uploading
an archive alone neither completes an Office review nor resolves an outbox item.
The existing supersession rule can resolve an earlier outbox item when a later
review completes, including a review that records a wait. Earlier packets,
blocked results and ownership observations remain in their original runs.

The Office keeps each private source comparison file at or below 32 MiB.
Smaller comparisons keep their single version 1 JSON file and digest. For a
larger comparison, the same path holds a version 2 index bound to the run.
Read its sibling parts in order without separators to recover the original
JSON. The Office checks each private file, its position, length and SHA-256,
then the complete byte count, digest, run identity and issue count. A missing
or changed part blocks use of the whole comparison. A comparison larger than
128 MiB stops before publication. No passage is shortened to fit.

A baseline update requires the complete registered scope, both verified digests,
unchanged passages, matching links and an eligible observation with no gaps.
A document-wide entry has an empty fragment and its registered IDs. An empty
list omits that entry. Even if the meaning seems unchanged, a changed passage
cannot advance the baseline. Use a contract change only when warranted by
the comparison. Otherwise leave the issue unchanged and explain why.

A rejected comparison records the failed condition in the source-handoff
blocker with the issue number, cited and saved evidence IDs and a fingerprint
of the evaluated comparison. An unreadable packet has no verified comparison.
A failed part reports its ordinal. These errors omit passage text and paths.
All actionable findings still pass verification before assignment or board writes.

The PM reads the private comparison and cites its exact evidence ID and affected
scope for each trusted open scanner issue. The next scheduler claim verifies
the saved packet before admitting any new write. It checks issue authorship by
login and numeric ID, issue number, marker, URL and current body binding. It
also checks the accepted baseline and the historical scan's contract inventory
against the producer target and rechecks scan history before each new write. The original readback
path for an already-dispatched Effect uses its original operation, target and
expected state, including for saved assessments from before the comparison
packet was introduced.

The restricted native reader for Accessibility PM `source-review` ships closed.
An in-process qualification fixture supplies the original run, its verified
comparison, repository guidance, and a complete local inventory of registered
scope, duplicates, ownership, holds, closing pull requests and board state.
The selected Codex launch denies the physical protected directory, disables
approval escalation, and uses the supplied evidence for the PM assessment.
A selected launch with missing inputs or a conflicting argument stops before
dispatch. The ordinary reader remains the default. Ownership and source
acceptance continue to be checked before existing issue and board Effects.

Run `OFFICE_SYNTHETIC_CODEX_DIAGNOSTIC=1 pnpm exec tsx scripts/qualify-source-review.ts`
on macOS to exercise the selected shell policy with installed npm Codex 0.171.0
and a credential-free scripted loopback provider. The diagnostic writes its
receipt outside the checkout. Opening the route requires separate proof of
complete current production inputs, live model behavior, tool surfaces and the
production executable and configuration. Retention and activation require
their own decisions.

A closed issue is settled. A pull request into the configured target owns an
issue only when GitHub reports its exact closing reference. A same-repository
stacked pull request can also qualify by its closing directive.

For eligible contract changes and verified no-impact decisions that require a
baseline edit, the Office verifies Backlog placement and records the source
release in the maintenance run. Automatic triage checks that release before
adding the selected assignee and moving the issue to Ready. Historical pickup
projects use their saved assignment and Ready-card Effects and read back the
issue, assignee and lane. The existing delivery process owns independent review,
current-head checks, merge and board closeout.

### Informational dependency dashboards

Authenticated GitHub issue inventory carries the dashboard disposition into assignment,
linked PR discovery, optional planning and delivery intake. Pin Courier’s account and
the verified repository/issue node bindings identify its informational dashboards
even after edits. The verified dashboards are Accessibility Standards #8,
CMS Field Vocabulary #150, Brain #355, Module Catalog #23,
and UI Design Brain #107.
A new bot issue with the Renovate dashboard introduction and
machine controls waits for an operator to verify its identity. Ordinary dependency
PRs and source reviews keep their existing ownership and qualification.

## Employee initiative

**Settings → Project settings → Employee initiative** controls the selected project. New projects start off. In **Investigate and propose**, employees may examine project evidence, meet at the Review Table and recommend changes or goals. The project owner still decides which goals become official. No ticket or provider action follows a trial recommendation.

**Project mode** shows the current setting. **Delivery trial** shows days observed and proposals assessed. Expand the remaining requirements to see what still prevents limited delivery. **Experience** previews verified history for this project. **Office-wide activity** shows today's usage next to the daily limits. Pausing activity or changing those limits affects all projects.

The scheduler offers ordinary work first. When the Office is quiet, one employee takes a read-only assignment in the role's existing lane. Each turn has a fresh session and a bounded packet of project evidence. A contribution cannot select its author or write to a provider. The scheduler rotates projects and initiators, reserving the first daily investigation for exploration. The Office-wide defaults are three investigations, two meetings and sixteen model attempts per Eastern day. A failed or interrupted attempt still spends its reservation. The third consecutive failure stops that project’s investigations for owner resolution. A stopped service releases stale claims through existing recovery. The next turn reads the saved conversation.

An initiator can invite up to three peers. Each prepares independently before discussion. Up to two peers respond to one another, with objections heard first. The initiator summarizes the decision and follow-up. A technical employee outside the meeting independently checks a proposal. Morgan evaluates overlap and Avery evaluates priority. Their review packets omit peer votes. An unresolved objection, a missing independent assessor or owner participation keeps the recommendation out of automatic delivery. Joe can contribute, end a meeting or decline a proposal at the Review Table. A change during a turn invalidates its response. Every speaker receives relevant project suggestions from Harper as context. The Office compares the proposed change with the current project inventory after each turn and again when Joe responds. An exact match links to the existing suggestion. A possible match calls for comparison.

On a GitHub project, **Accept and send to Harper** atomically saves the owner decision and a project hypothesis in **Lessons → Suggested changes**. This action removes any employee delivery grant from that proposal. **File issue** is the separate owner approval for Harper’s ordinary publication, assignment and pickup checks. No owner note or transcript goes into the issue. An accepted proposal cannot enter automatic delivery later.

**Limited delivery** requires at least 14 days in the project trial, three distinct independently assessed proposals, an eligible accepted example, a harness-managed GitHub project, resolved errors and an explicit project grant. The grant covers future investigations only. Returning to proposal mode revokes the grant. Turning initiative off also ends that trial. An Office-wide pause prevents new turns and stops new authorized delivery while preserving the settings. Provider read-back of an action already sent must still finish.

At most one active recommendation per project may enter the existing improvement intake. An unchanged project, proposal, grant and source revision must support the improvement. Publication uses the existing Effects and provider read-back. The harness reads the remote branch before issuing a new ticket and checks the fetched base again before creating a candidate. If authority ends during a draft card move, a bound recovery may still verify the original Effect under its saved identity. An unrelated pending write or human hold blocks this recovery. Small documentation changes, added tests and narrow single-module fixes need a full technical review and independent validation. A bug also needs a reproducible assertion that fails against the original module and passes against the candidate with identical new tests. Unsupported test environments stop the candidate. Changes outside the approved paths, existing test edits, policy changes and new product capabilities do not qualify. Declining a delivery stops new authorized work and leaves prior receipts intact. A closed ticket alone cannot count as a verified outcome.

See [professional memory](knowledge-loop.md#professional-memory) for the records shown in the graph.
