---
status: "partial"
executed: true
evidence: ["server/delivery/publication/compare-patch-history.ts and tests/unit/delivery/publication/compare-patch-history.test.ts (section 4, PR A: the two bot login forms; PR B and D5 are not delivered)", "https://github.com/JFusco/the-office/issues/1686"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/614#issuecomment-7657427268"
topics: ["delivery-and-recovery"]
digest: "93be0a30d25035a3b6c977202116989e49074dfa5e92ef97a1ad6561e8eca513"
---

# Plan: finish issue 614 with a qualified, App-written repeat refresh

Baseline: `main` at `cfa26498`, 2026-12-12. Planning only: no code, configuration, issue or comment was changed.
Reviewed: plan review run `4bfeb7a1` (11 findings, all accepted and rechecked) and two independent reads.

How to read the evidence in this plan:

- **Source** claims cite `file:line` on the baseline commit.
- **Checked on 2026-12-12** marks what the planner read or ran that day: the focused suites, GitHub's API and the
  live Office's read-only API. The reviewers could not repeat those checks.
- **Unverified** marks everything else.

## 1. Where issue 614 stands

PR 821 delivered the five acceptance boxes in the issue body. A settled metadata handoff moves into history, each
job and exact head gets one handoff, and CI cannot consume a second publication slot
(`server/delivery/publication/metadata-context.ts:17-52`, `:103-110`;
`server/delivery/repairs/ci-publication.ts:76-85`; `docs/office-process.md:1533-1535`). Checked on 2026-12-12:
the focused suites for admission, flow, ownership, patch comparison, patch observation, write inventory and route
activation pass on the unmodified baseline (7 files, 152 tests).

What the issue still tracks is the two acceptance cases added in its comments and kept by the 2026-12-06
decision. The open one in code terms: after a head move, the live description was last written by an Office
PATCH.

- `ownDescription` orders the Office's writes of a description and accepts only a create with recorded content,
  never edited since. A PATCH as the latest write is refused
  (`server/delivery/publication/own-description.ts:20-41`, `:52-83`).
- A stable refusal becomes the human-edit park and card return
  (`server/delivery/publication/metadata-admission.ts:149-168`;
  `server/delivery/pipeline/dispatch-lead-assessment.ts:15-21`), or a stop carrying the same instruction where
  the project has no card route (`server/delivery/parking/park-unadmitted-metadata.ts:32-41`).
- A second guard rejects a fresh refresh whose proof is a PATCH
  (`server/delivery/publication/publish-metadata.ts:46-49`).
- Tests pin all of it (`tests/unit/delivery/publication/metadata-flow.test.ts:415-440`, `:461-549`, `:757-793`;
  `tests/unit/delivery/publication/observe-metadata-patch.test.ts:178`).

The decisions of 2026-11-26 and 2026-12-06 stand. Issue 614 depends on issue 629. No edit made under the shared
login ever certifies automatically, including an old one after the App is installed. Operator attestation stays
a separate manual authorization. No stopped job is resumed in anticipation of a fix.

Issue 629 so far: the identity foundation (PR 703), comment qualification and its command (PRs 752, 761, 771),
and prospective PATCH observations (PR 1111). Trials are comment-only and every PATCH observation is recorded as
unproved (`server/github/identity/app-trial/trial-packet.ts:13-17`, `:42-48`;
`src/contracts/pr-metadata.ts:106-118`). Nothing has merged for a `pr-edit` trial, D3, D4 or D5. Checked on
2026-12-12: the live service reports the App configured with no repository bound, so every route sends as the
operator.

## 2. The stop of 2026-12-12 is a different problem

The job stopped with "Unadmitted reserved PR metadata finding requires reconciliation; no source or CI repair".

**It is not the case issue 614 waits on.** That case ends in the `human-edit` decision, which parks or stops
with its own instruction to edit the pull request (`metadata-admission.ts:167`). The reported message is thrown only when the decision is something else, or the
harness does not deliver the job (`dispatch-lead-assessment.ts:15-21`).

**It is a same-head problem.** Checked on 2026-12-12 through GitHub's API: the head was pushed at 13:17:34Z, the
description was rewritten for that head at 13:17:37Z saying hosted Quality was pending, Quality passed at
13:31Z, and the head never moved again. The stale-description route needs an earlier, ancestral head and refuses
a description written for the current one (`server/delivery/publication/stale-own-description.ts:48-54`). An App
identity and D5 would not have admitted it.

**Why the claim went stale.** The pull request template asks for pending wording while hosted Quality is the
gate and an update once it is green (`.github/pull_request_template.md:30`). The body validator accepts the
pending wording without knowing the state of CI (`scripts/validate_pr_body.cjs:16`, `:72-77`). So the text can be
valid for lint and false for a reviewer a few minutes later.

**Which refusal it was is not established.** The message drops the admission's reason
(`dispatch-lead-assessment.ts:17-18`). Candidates are the job's delivery mode, a returned resolution, changed
human inputs, review drift or an unsettled earlier handoff (`metadata-admission.ts:45-56`, `:90-100`,
`:146-162`). A saved assessment can also be dispatched again with no decision, but only an adopted,
checkout-free, conflict-only one on a pull request that still conflicts
(`server/delivery/recovery/undispatched-assessment.ts:26-34`, `redispatch-assessment.ts:27-29`). A handoff
already bound to the current head would normally go to `acceptMetadataReview` and fail with a different message
(`server/delivery/pipeline/accept-stage-result.ts:313-331`;
`server/delivery/publication/metadata-review.ts:18-38`). The three seconds between the push and the description
update do not settle the delivery mode: a draft worker is told to push and then update the description
(`server/delivery/pipeline/stage-prompts.ts:23`), and harness publication can push and then publish metadata in
one call (`server/delivery/publication/publish-pr.ts:89-106`). Unverified: the job record, which the service no
longer serves.

Recommendation: record it as its own small issue. Keep the reason in the stop message and mark a redispatched
assessment as such. Leave the one-handoff-per-head bound alone.

## 3. The minimum of issue 629 that issue 614 needs (question 1)

| Work | Scope needed |
| --- | --- |
| D2 | Qualify and explicitly promote `pr-edit` on one eligible project. Its single mutation is `rest-update-pull`, with Pull requests write (`server/github/identity/write-operations.ts:34-36`, `:53-61`). |
| D4 | Only the workers that can update a pull request on that project: the draft worker's description update on a job the harness does not deliver, including a legacy-recovery job on a hands-off project, and the preparation worker's retarget of a stacked or closed pull request (`stage-prompts.ts:23-24`; `server/delivery/harness/scope.ts:18-27`; `server/delivery/publication/prepare-stage.ts:14-29`). |
| D5 | Accept a qualifying earlier delivery or CI metadata PATCH as proof, at admission and at publication, under the standard the owner approves. |
| Not needed | The `pr-create` route (a verified create already has its own content evidence, `own-description.ts:23-31`, `:78-83`), D3, the rest of D4, and the comment, issue, push, merge and board routes including G2. |

Four gaps stand between today and an automatic refresh. All are source findings.

1. **The merged comparison cannot succeed live.** It requires the edit's editor login to equal the writer's
   login (`server/delivery/publication/compare-patch-history.ts:28-32`). The writer's login is the configured bot
   login, which must end in `[bot]` (`server/github/identity/app-config.ts:113-114`). The editor login is kept as
   GraphQL returns it (`server/delivery/publication/description-history.ts:50-57`). Checked on 2026-12-12:
   GraphQL reports the Office App's bot, as the author of its one comment, with the bare login, type `Bot` and a
   numeric id; a public pull request whose description a bot edited shows the same three fields on the edit's
   editor. The fixture uses the suffixed login for the editor (`observe-metadata-patch.test.ts:50`). A genuine App
   edit that adds one entry to an existing history would be labelled `different-editor`. Another Office reader
   already handles the bare form (`server/delivery/intake/dependency-bots/relink-pin-courier.ts:16`).
2. **The first edit of a description is not one new history entry.** The fixture models GitHub adding the
   original text as its own entry beside the first edit (`tests/unit/delivery/support/fake-github.ts:29-35`),
   and the comparison counts every added entry before it looks at the editor (`compare-patch-history.ts:19-27`),
   so a first PATCH after an unedited create reads as `multiple-new-edits` whoever made it. That is exactly the first refresh in issue 614's sequence.
   Unverified: how GitHub represents it for an App edit.
3. **No `pr-edit` write can qualify.** Promotion needs a verified, designated trial with actor evidence for each
   mutation, and no applicable unchecked publisher (`server/github/identity/route-activation.ts:78-90`,
   `:97-119`). The harness wrapper can carry qualification (`server/delivery/harness/effect.ts:79-85`,
   `:106-110`), but only the proof-comment adapter supplies it (`server/delivery/closeout/proof-comment.ts:78`),
   a delivery PATCH under a trial grant settles without it (`observe-metadata-patch.test.ts:512-538`), and the
   trial command, its saved-writer check and its packets are comment-only
   (`server/github/identity/app-trial/trial-admission.ts:27-30`, `app-trial/saved-trial.ts:25`).
4. **The write inventory omits the worker publishers in the D4 row above** (`server/github/identity/write-inventory.ts:86-104`,
   `:125-129`). As coded, the gate would let `pr-edit` be promoted with those workers still able to send it. A
   row scoped `non-hands-off` misses both paths on a hands-off project; a row scoped `all` blocks promotion on
   every project.

## 4. PR A: observation compatibility only (question 4)

**Yes, one small pull request can ship now.** It does not depend on any owner decision about certification, and
PR B's qualification needs it. It grants no ownership and changes no park.

- `server/delivery/publication/compare-patch-history.ts:28-32`: require a `Bot` editor with a node id, a
  non-empty login and a positive numeric id equal to the writer's; only then compare the pinned writer login
  with `restLogin({ __typename: editor.type, login: editor.login })`
  (`server/github/pr-observation-shape.ts:30-34`), which adds `[bot]` to a bare bot login exactly once. The
  saved editor keeps its type under `type`, not `__typename`, and `restLogin` throws on a missing login, so the
  identity checks come first and a malformed editor stays a refusal. The labels, the saved snapshots and the
  revision digest are unchanged. The first-edit refusal of gap 2 also stays until PR B.
- `tests/unit/delivery/publication/compare-patch-history.test.ts`: both login forms accepted; missing,
  mismatched, malformed and non-Bot identities refused; the existing ambiguous-history, deletion, no-op,
  title-only and target-drift refusals kept.
- `tests/unit/delivery/publication/observe-metadata-patch.test.ts:50`, `:106-119`, `:168-202`: a bare GraphQL
  editor with a suffixed writer, for both publishers. Add the FIND-007 race properly, on a description that
  already has an edit history: inside the faked PATCH,
  after the Effect is `dispatching` with its baseline saved, a person sets the selected text, so the Office
  request changes nothing. Assert exactly one dispatched PATCH, verified content, a first read made by the
  dispatch, the label `different-editor`, unproved authorship and no qualification. A two-edit variant yields
  `multiple-new-edits`. Keep the existing same-App, lost-response, restart and late-observer cases (`:200-257`,
  `:436-477`).
- `tests/unit/delivery/publication/metadata-flow.test.ts:415-549`, `:757-793`: for both publishers, through a
  restart and a descendant head, `ownDescription` still declines and the job still parks, for the human race and
  for a genuine App observation.
- `docs/office-process.md:1494-1510`: the two login forms; the ownership boundary unchanged.

What could break: a permissive normalization could match a different actor. The numeric id is checked first and
no ownership, qualification, configuration, recovery or dispatch decision reads the new result. `authorship`
stays `unproved`. Saved observations are not rewritten.

## 5. PR B: qualify `pr-edit` and close the worker gap (issue 629; its own plan review)

Prefer one approved scratch pull request to a delivery PATCH as the trial: a delivery's Effect id and change
digest exist only after its assessment (`publish-metadata.ts:30-38`), and the configuration that must name them
is read at start-up.

**Trial and qualification**

- A distinct description-edit packet in `server/github/identity/app-trial/trial-packet.ts:13-17`, `:42-92`,
  beside the two comment packets, whose shapes and digests do not change. It binds the project, repository,
  installation, App and bot ids, the pull request's number, native ids, head and base, the approved current
  title, body and revision, and the changed body.
- A small `server/github/identity/app-trial/trial-pr-edit.ts`, reached through `app-trial/trial-command.ts:19-25`
  and the existing command route (`server/office/http/commands.ts:61`). Update `trial-admission.ts:17-33`,
  `saved-trial.ts:16-38`, `trial-target.ts:15-28` and `trial-result.ts:6-16`, `:37-45` for the packet's route,
  work identity, pinned writer and receipt.
- `check` validates and writes nothing. `run` rechecks the open pull request and its exact pre-state, takes only
  the designated trial credential and sends one body-only PATCH through Effects. An attempted id is read back
  under its saved writer and never resent.
- Qualification uses the patch observation: the actual edit id, the checked numeric bot id and the normalized
  login (`src/contracts/write-identity.ts:46-55`). A matching body alone, a pull request's author, or a read
  made only by reconciliation does not qualify. The trial Effect is never proof for D5.
- Settle gap 2: treat the creation entry as such only for an empty, never-edited baseline that becomes
  `includesCreatedEdit`, with exactly one original entry dated at creation and one later Bot edit. Verify the
  shape on the approved first-edit trial before relying on it. If it cannot be told apart defensibly, keep the
  refusal.

**Worker gate (gap 4, owner decision 6)**

- Record both worker paths in the inventory.
- One project-level check shared by worker admission and the promotion gate. Recommended for this rollout: stop
  the affected fallback before a model runs when the project's `pr-edit` route is requested, active or held.
  Call sites only at `server/delivery/pipeline/github-delivery.ts:369-370`,
  `server/delivery/harness/run-harness-stage.ts:11-19` and `prepare-stage.ts:19-29`.
- Drain any such worker already running before activation; refuse promotion when coverage is uncertain.

**Reads under the scoped token**

- After promotion every `pr-edit` adapter on the project sends as the App, under a token carrying Pull requests
  write and Metadata read only (`write-operations.ts:35`, `:58-61`;
  `server/github/identity/write-boundary.ts:54-59`, `:143-190`). Before promotion, exercise each adapter's reads
  with that token: the pull request, its closing references and its edit history for delivery and CI metadata
  (`publish-metadata.ts:77-115`; `ci-publication.ts:41-62`), the linked issue for delivery
  (`server/delivery/publication/metadata-provider.ts:30-39`), and the dependency-bot body and link checks
  (`server/delivery/intake/dependabot/link-pr.ts:18-35`; `relink-pin-courier.ts:31-36`, `:62-81`;
  `server/delivery/repairs/bot-redo/pin-courier-rebase.ts:22-25`). A missing permission stops promotion.
- An attested write made by the App compares the editor login the same literal way
  (`server/delivery/publication/attested-description-history.ts:21-32`; `publish-metadata.ts:97-111`). Fix it
  with the same checked normalization, passing the pinned writer's numeric id as well as its login, which is
  all that function receives today. This gives no ownership of the earlier operator edit.
- The trial command reports a receipt and a qualification only (`trial-result.ts:37-45`), and ordinary
  preflight reads run outside the write's credential scope (`write-boundary.ts:148-176`). So PR B adds one
  explicit read-only check of these reads under the App-scoped token, with a reported outcome for each.
- `docs/office-process.md:2508-2625` in the same delivery.

## 6. D5: automatic ownership of an App edit (only after owner decision 1)

One pure predicate in a new `server/delivery/publication/app-edit-attribution.ts`, with its mirrored test. The
latest Office write of a description, when it is a PATCH, is proof only when all of these hold:

1. **The Effect.** Verified, authorized for Office delivery, `github-pr-metadata` or `ci-pr-metadata`, with its
   project, repository, pull request, branch, head, selected title and body, and receipt agreeing with each
   other, read from each publisher's own payload shape (`publish-metadata.ts:33-41`; `ci-publication.ts:40-45`,
   `:71-85`). The two shapes differ in what can be cross-checked. A delivery payload holds the text it replaced.
   A CI payload does not, and its `base` is a commit where the observation's is a branch name
   (`server/delivery/repairs/ci-admission.ts:35`). D5's own plan must therefore either bind the replaced
   content into new CI Effects, or name the observation fields it trusts for CI (the replaced-content digest,
   the body-changed flag, the base) and refuse older CI evidence that lacks them.
2. **The writer.** The pinned App with its numeric ids, the `pr-edit` route and an activation grant, and that
   activation is still the route's current one (`server/github/identity/write-identity.ts:48-90`;
   `route-activation.ts:36-74`). A write with no observation never qualifies: that covers operator writes,
   records from before observations, and an `original-recovery` publication, which is not instrumented
   (`publish-metadata.ts:70-76`). A trial write never qualifies. A refresh that follows a recovered park is an
   ordinary `lead-pr` handoff (`server/delivery/parking/recover-metadata-park.ts:53-54`), and a CI metadata
   PATCH can come from a job the harness does not deliver (`server/delivery/repairs/ci-guard.ts:35-40`); both
   are instrumented, so D5's plan decides and tests each explicitly.
3. **The observation.** Version 1, its target and digests matching the Effect, a changed body, the request
   invoked and returned, and a complete first read made by the dispatch with matched content. That first read's
   response is the read that follows the PATCH; the PATCH's own answer is not kept
   (`server/delivery/publication/observe-metadata-patch.ts:61-117`), so the evidence is "the Office's reads on
   either side of its one request", not "the request's own receipt". A read made only by reconciliation after a
   lost response does not certify.
4. **One new edit, by the bot.** Both saved snapshots' revisions recomputed from their own edits; the comparison
   recomputed and equal to the saved App-edit label, under the first-edit rule PR B qualifies.
5. **Nothing since, read live.** The live title, body and whole revision equal the saved post-write history, and
   the live latest edit's editor is read explicitly (node id, `Bot`, numeric id, normalized login), because the
   revision digest leaves editors out (`description-history.ts:23-36`, `:40-59`).

Where it is used:

- `stale-own-description.ts:39-54` and `metadata-admission.ts:114-117`, `:149-165`: read the history with editor
  evidence for an automatic PATCH attribution. A stable shortfall is the human-edit park; drift makes the
  decision ineligible.
- `publish-metadata.ts:46-64` and `server/delivery/publication/description-continuity.ts:16-21`: replace the
  blanket refusal with a fresh re-resolution before dispatch. The latest write must still be the bound Effect,
  with the same head, content, post-write revision and live editor. An Effect already dispatched is only read
  back.
- `server/delivery/parking/recover-metadata-park.ts:46`, `:71-99`: the same continuity check. Recovery keeps its
  existing limits: only a saved conflict-advisory park is rechecked, and a published park needs the operator's
  exact-head request (`docs/office-process.md:1610-1623`).
- Comments at `description-history.ts:6-10`, `own-description.ts:43-50` and `src/contracts/pr-metadata.ts:106-110`;
  `docs/office-process.md:1492-1535`, `:1610-1623`. The saved `authorship: 'unproved'` value and the revision
  digest keep their meaning: the policy reads the evidence and does not rewrite it.
- No `TicketJob` field, resume route or Effect operation is added
  (`server/delivery/publication/stale-description-proof.ts:10-20` already admits both operations).

Tests: both genuine publishers through a restart to a descendant head, for the first edit after a create and for
an established history, ending in one body-only PATCH, no park and a fresh Lead verification. Negative: the
human identical-text race; every shared-login case; a changed or missing live editor under an unchanged
revision; a later edit or restore; a substituted proof; a newer write; a stale activation; trial and operator
grants; incomplete history; reconciliation-only evidence; CI evidence without the fields item 1 requires. A
recovered park and a CI write from a job the harness does not deliver each get their own case. One case is stated by name as a known limit: another
holder of the App credential setting the identical text inside the dispatch window is indistinguishable from the
Office's own edit (`observe-metadata-patch.test.ts:200-202`). That is why custody is a precondition (section 7,
step 4).

What could break: a false attribution would authorize a body-only overwrite. GitHub's update has no condition on
the previous body and its edit record carries no request identifier, so a person's edit after the last read can
still race the write, as it can today (`docs/office-process.md:1525-1527`).

## 7. Who acts, and where (questions 2 and 3)

**Trial project: cms-field-vocabulary, with brain as the fallback.** Both are hands-off by source default
(`server/office/project-policy.ts:27-41`); accessibility-standards has a documented hands-off registration
(`docs/office-process.md:3850-3855`). The App was reported installed on those three on 2026-11-26; its
installation on ui-design-brain is unknown, so that project is not a candidate. Unverified today: the current
installation, its grants, and each project's effective local policy.

| Step | What | Who |
| --- | --- | --- |
| 0 | The decisions in section 11 | Owner |
| 1 | PR A now; PR B after its own plan review; D5 only after decision 1. Each with its affected suites, then `pnpm build` and `pnpm test` before merge | Harness team |
| 2 | Build and deploy the release holding A and B while `/api/health` reports the service idle (`docs/deployment.md:72-77`; `AGENTS.md`, Verification). A restart alone deploys nothing. Once the trial has confirmed the history shape and decision 1 is made, deploy and verify the release holding D5 the same way, before the live acceptance | Owner, or an interactive session under the standing grant |
| 3 | Confirm the project's effective hands-off policy, the repository and installation ids, the bot's numeric id, and Pull requests write on that repository. Pick an open scratch pull request no Office job owns, with a never-edited description | Owner's Codex coordinator; an administrator if a grant must change |
| 4 | Custody: list every holder of the App's key and every process that can mint an installation token, and state whether the workflows' `BOT_TOKEN` is this App (`docs/office-process.md:2625` keeps it outside the rollout; its identity is unverified). Record a dated statement, with no secret in it, that only the Office service sends `pr-edit` writes for this repository | Coordinator and owner |
| 5 | Approve the exact packet. Add the project's repository binding, the bot id and the `pr-edit` entry in `qualify` mode to the local Office configuration (`app-config.ts:9-36`, `:79-96`), then restart while idle. Configuration is read at start-up (`server/office/config.ts:8`; `server/office/local-config.ts:58`, `:92`) | Owner approves; coordinator applies |
| 6 | `pnpm office app-trial check`, then `run`. Read back the actor, the history shape of a first edit, the content and the scoped reads. Stop on anything ambiguous. A changed-body trial says nothing about an identical-body PATCH | Coordinator |
| 7 | Approve promotion on the qualifying Effect, the scoped reads, the worker exclusion and the custody statement. Replace the entry with `office-app` and its proof ids; restart while idle. The activation commits when the first ordinary write on the route is selected (`write-identity.ts:54-68`; `write-boundary.ts:87-94`) | Owner approves; coordinator applies; harness team reads the result |
| 8 | Undoing it. Before the activation has committed, withdraw the `office-app` entry and restart; a revocation entry is refused on a route that was never activated (`write-identity.ts:55-62`). After it has committed, use the `operator` entry naming the activation it revokes, which commits when the next write is selected, and read the saved transition back (`write-identity.ts:63-72`; `docs/office-process.md:2582-2605`). Suspend publication on any loss of custody | Owner and coordinator |

Needs a person, without exception: the decisions, the deploy, the installation and custody checks, every edit of
the local configuration and every restart, the trial run, and promotion.

## 8. Live acceptance

1. An ordinary job on the trial project whose description the promoted App changed by PATCH, with its writer,
   activation and complete observation on record, and whose independent review of that publication then
   passed. A repeat handoff is admitted only after that (`metadata-context.ts:38-54`).
2. After a descendant head and a new eligible stale finding: the second binding names the first Effect; a second
   verified body-only App PATCH with the title unchanged; two bot edits in GitHub's history; no attestation; no
   Block move; and a fresh independent Lead verification on the new head (`metadata-review.ts:18-38`). A scratch
   trial or a fixture does not meet this.
3. The issue's first acceptance case names one job. Checked on 2026-12-12: that job's pull request was merged by
   hand and the job retired without taking the human-edit route. The owner chooses its replacement. Recommended:
   the first live job with an earlier shared-login PATCH that parks, is edited by a person, returns by its card
   and is reviewed afresh. No retired or stopped job is revived to produce evidence.

## 9. The tracker (question 5)

Recommendation: keep issue 614 open and retitle it, for example "Automatically refresh an App-written PR
description after a head move". Tick its five body boxes with a link to PR 821. Track PR A, PR B and D5 as
issues under issue 629.

- Closing it as delivered by PR 821 would be true of the body and untrue of the issue. The 2026-12-06 decision
  keeps two acceptance cases on it, neither has live evidence, and the 2026-12-07 comment records that it stays
  open and waits on issue 629.
- Closing loses the home of those cases and of the no-blind-resume rule unless a successor copies all three word
  for word. Retitling keeps them without a duplicate.
- Leaving the title as it is has a cost already paid once: the stop in section 2 was attributed to this issue.

## 10. Assumptions

- **Load-bearing.** The owner accepts the editor-identity standard with its custody condition (decision 1).
- **Load-bearing, partly checked.** GitHub records a bot's description edit with type `Bot`, a numeric id and
  the bare login (checked on a public pull request, 2026-12-12). Unverified: that an installation-token PATCH by
  the Office App is recorded the same way, how a first edit appears in its history, and that an identical-body
  PATCH records no edit. Only the live trial settles the first two.
- **Load-bearing, unverified.** Only the Office service sends `pr-edit` writes with the App credential on the
  trial repository. Source isolates model workers (`server/github/identity/child-credentials.ts:2-4`;
  `server/github/identity/write-credential-scope.ts:21-23`); it says nothing about other holders of the key.
- **Unverified.** The App's current installation and grants, the trial project's effective policy, and the
  refusal behind the 2026-12-12 stop.

## 11. Decisions for the owner

1. Is an edit by the pinned App bot, bounded by the Office's own reads around one dispatch, enough to call a
   description the Office's own, given a recorded statement that only the Office service can send `pr-edit`
   writes there? Recommended: yes, valid only while the same activation is current. If proof of the request
   itself is required, the park stays, because GitHub records no request identifier.
2. Start PR A now? Recommended: yes. It grants no authority and unblocks the trial work.
3. cms-field-vocabulary first, brain as the fallback? Recommended: yes, subject to step 3's checks and separate
   approval of the packet and of promotion.
4. Keep issue 614 open and retitled, and replace its retired first acceptance case as in section 8?
   Recommended: yes.
5. Track the same-head pending-CI wording and the lost stop reason as their own issue? Recommended: yes, with no
   change to metadata admission.
6. For the promotion gate: stop the affected worker fallbacks on the promoted project, or move their pull
   request edits into checked harness Effects? Recommended: the narrow stop for this rollout, settled in PR B's
   plan review.
