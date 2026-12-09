---
status: "partial"
executed: true
evidence: ["server/telemetry/cost-readback.ts and tests/unit/telemetry/cost-publication.test.ts (item 1, the cost resend)", "server/maintenance/brain/stopped-native-run.ts and tests/unit/maintenance/brain/stopped-native-run.test.ts (item 2, the stopped Brain run)", "tests/unit/tooling/ticket-identity-pins.json and the removed server/delivery/recovery/cache-disposition/ (step 7a)", "server/delivery/recovery/retire-legacy-recovery.ts, tests/unit/store/effects.test.ts and the removed server/delivery/recovery/fresh-target/ (step 7b)", "server/delivery/recovery/superseded-base/disposition.ts, server/workers/bound-writer-proof.ts and the removed server/delivery/recovery/attributed-writer/ (step 7c)", "server/delivery/harness/subject-effects.ts, server/delivery/board/original-status-readback.ts, tests/unit/delivery/board/original-status-readback.test.ts and the removed server/delivery/recovery/dashboard/ (step 7d)", "server/store/migrations.ts, server/it/recovery-ledger.ts, server/delivery/recovery/implementation/implementation-recovery.ts and the removed server/delivery/recovery/implementation/candidate-adoption.ts (step 7e)", "server/delivery/recovery/implementation/delivery-ownership.ts and server/scheduling/scheduled-work.ts (step 7f, the unused ownership reader only)", "server/scheduling/assignment-poll.ts, server/scheduling/held-poll.ts and the removed server/delivery/recovery/parked-card-refusal.ts (step 9a)", "server/delivery/recovery/retire-legacy-recovery.ts, server/incidents/repair/route-head.ts, server/scheduling/requests.ts and the removed server/delivery/recovery/stopped-base-*.ts (step 9b)", "server/delivery/harness/retired-stage-claim.ts, server/delivery/stopped-card/lane-receipt.ts and server/delivery/closeout/covered-alert/bounded-output.ts, inspection-env.ts, commit-probe.ts (step 9c, helper moves)", "server/delivery/recovery/retire-legacy-recovery.ts and the removed server/delivery/recovery/stale-draft/, unsent-draft/, published-target/, superseded-base/ and retained-candidate/ (step 9c, removal; the rest of step 7f is not delivered)"]
source_tool: "claude"
source: "claude-plan:79803357-ec24-4dbf-9ed5-9c80e517bb47"
topics: ["office-ui-and-telemetry", "delivery-and-recovery"]
digest: "e6ae742cc71c1b7e3332d81fe7b473368a76c8a21c1445a1f9c80924903a3027"
---

# Office harness simplification: the six remaining items

Plan only. No code, issue, PR or memory write until each item gets its own go-ahead.

## Context

The earlier plan (D1–D7) shipped steps 1, 2, 3, 5 and W1, W2 (narrowed), W4, W5. Six items
remain: step 4, W3, W6, step 8, step 7, step 9. The brief's files, lines and counts dated from
Dec 5–7, so I re-read everything against `origin/main` `9f46be28` (a read-only export, not the
shared checkout) and against live state (read-only GETs, 2026-12-07).

**What live state says, and it changes the plan:**

- No unfinished job exists in any GitHub project. No `repairWaits` anywhere.
- Every job a hard-coded identity names is `cancelled`. No unfinished job carries any step 7
  or step 9 field. The deletion precondition holds today.
- 718 board updates, 0 unverified. 0 open `ticket:` / `ticket-job:` outbox items (the only open
  items are three lesson digests).
- The only stuck records are **two cost entries `uncertain`** in one project (since 2026-11-30
  and 2026-12-04), re-read every five minutes with no way out but an operator decision.
- Only `the-office` is runtime-only, and it is not hands-off.

So three of the six items have no live subject. The plan below says so per item.

## Verdicts and order

| # | Item | Verdict | Confidence |
|---|---|---|---|
| 1 | Step 8, cost half | **Do.** Only item with live stuck records | High |
| 2 | Step 4 | **Do**, as cheap insurance; cannot be proven live today | Medium-high |
| 3 | Step 7 | **Do**, six PRs in the order below | High on four, medium on two |
| 4 | Step 9a, `parked-card-refusal.ts` | **Do**; a finished migration | High |
| 5 | Step 9b, `stopped-base-*` | **Your call**: it is live for one project, not dead. I recommend deleting | Medium |
| 6 | Step 9c, publication wave | **Your call**: seven operator commands go with it. I recommend deleting, last | Medium |
| – | W3 | **Drop** as a standalone item; fold into W7 if W7 ever happens | High |
| – | W6 | **Drop for now**; nothing to hide, nothing to measure | High |
| – | Step 8, lane half | **Drop** | High |
| – | Step 9, `board-preflight*` / `board-block-*` | **Drop**: they stay | High |
| – | Step 9, widen `finishedJobsRequest` | **Drop**; its premise no longer holds | Medium-high |
| – | Step 9, `savedPrerequisiteHandoff` | **Drop**; live generic code sets it | Medium-high |

An independent read of steps 8 and 9 (a separate agent, given the code and not my conclusions)
reached the same verdicts on the lane half, the cost fix and the deletion order, and corrected
me on two points that are folded in below: `stopped-base-*` is reachable for future jobs, and
the cost resend must record the abandoned value.

**Order, challenged.** Your order was step 4, W3, W6, step 8, step 7, step 9. Mine: cost first
(the one live defect), step 4 second (independent, tiny), then deletion. Step 7 before step 9
is forced by imports, not preference: `fresh-target/` imports four step 9 families and
`superseded-base/` imports `attributed-writer/`, so the step 9 publication wave cannot compile
away until step 7's families are gone. W3 and W6 leave the queue rather than move within it.

Full PR sequence, each with its own go-ahead: cost resend → Brain prompt → 7a → 7b → 7c → 7d
→ 7e → 7f → 9a → 9b → 9c (helper moves, then the deletion). 9a and 9b are independent of
step 7 and can go any time.

---

## 1. Step 8, cost half: a cost write that did not land may be sent once more

1. **Problem.** `readBackCost` (`server/telemetry/cost-readback.ts`) leaves an entry
   `uncertain` whenever the board does not show the attempted value ("an old value does not
   prove the write failed … never resent"). Root cause: the cost field is an absolute value,
   like board hours, but it was given the general never-resend rule instead of the hours rule.
   Two entries have sat `uncertain` for 3 and 7 days.
2. **Files.** `server/telemetry/cost-readback.ts`; its unit test under
   `tests/unit/telemetry/`; `AGENTS.md` (Effects rule, the sentence naming
   `cost-ledger.ts`); `docs/office-process.md` (the cost rule beside the hours exception).
3. **Assumptions.** (a, load-bearing) the cost Effect records the value before the write:
   verified, `cost-ledger.ts:56` sets `expectedState: { previous: current }`. (b) A new attempt
   gets a new Effect id: verified, the id ends `:a<attempt>` (`cost-ledger.ts:22`); both live
   entries are at `a0`. (c) The second-miss guard needs no new field: the previous attempt's
   Effect carries `notLandedAt`.
4. **What could break.** A write that lands late after the resend: both set an absolute total
   for the same revision, so the later read settles it. A person editing the field between the
   two writes would be overwritten once; hours already accept this.
5. **Smallest fix.** In `readBackCost`, when the board reads the intent's recorded previous
   value, call the existing `settleNotLanded` (`server/delivery/harness/resend-not-landed.ts`:
   10-minute settle, `Effects.notLanded`, one resend per base) with base
   `cost:<project>:<key>`. When it returns true, apply the transition Joe's `abandon` already
   applies (`reconcile-cost.ts:28-30`): record `baseline.abandonedUsd = intendedUsd` so a late
   landing is recognised as the Office's own write instead of an outside edit
   (`cost-ledger.ts:41-44`), and return the entry to `pending` with `attempt + 1`. Any other
   board value, and a second miss, stay `uncertain` as today. No new field. `abandon` and
   `accept-board` are untouched.
   - This is one resend per ticket, stricter than hours (one per miss). Deliberate: a
     per-revision allowance is unbounded, since a new revision can be minted between misses.
   - `telemetry/` imports nothing from `delivery/` today. If a boundary check objects, move the
     23-line helper to `server/store/` in the same PR; it depends only on the store.

Verify: unit cases (landed, not landed once, not landed twice, a third value, late landing
after the resend); after deploy the two live entries read `posted`, or `uncertain` with the
reason.

## 2. Step 4: release a stuck Brain nightly run (D4)

1. **Problem.** When another author's native run is left active, the prompt tells the worker
   not to act for the original author and to return `blocked`
   (`server/maintenance/brain/brain-maintenance.ts`, the IDENTITY OVERRIDE and RESULT
   sentences), so every later night stops until someone releases it by hand. No run is stuck
   today (the gate shows none active); six of the earlier failed nights were this.
2. **Files.** `server/maintenance/brain/brain-maintenance.ts` (prompt text only),
   `server/maintenance/unverified-prior-runs.ts` (`unverifiedPriorRunNote`), their tests. No
   Brain repository change.
3. **Assumptions.** (load-bearing) Brain's own `failed --run-id` command releases a run and
   imposes its one-hour backoff, so the releasing night returns `skipped: backoff`, which the
   existing check at `brain-maintenance.ts:89` already accepts. Read from the Brain scripts
   earlier this session; re-read before the PR.
4. **What could break.** Releasing a run that is still working. The sentence must require that
   the run's author session is not live and that it published nothing observable.
5. **Smallest fix.** Two prompt sentences: an active run by another author that stopped without
   publishing is released with Brain's `failed` command before the next claim; a live or
   published run stays `blocked` as today. No harness logic.

Cannot be verified live until a run sticks; verification is the prompt test plus the next
occurrence.

## 3. Step 7: delete the one-ticket routes (D7)

**Shared across the six PRs**

- Pattern is commit `083247d9`: delete the family and its tests, unhook call sites, remove the
  field and its contract type, add the field name to `REMOVED_FIELDS`
  (`recovery/retire-legacy-recovery.ts`), lower the pins in
  `tests/unit/tooling/ticket-identity-pins.json`, trim the runbook in `docs/office-process.md`.
- **Decision for you:** the old plan said "types stay in `src/shared.ts`". `083247d9` removed
  them and reads old records through `REMOVED_FIELDS`. I recommend following the commit; it is
  the only way `ticketJobFields` (110) falls.
- Each PR is compiler-led: a branch keyed on a removed field cannot be reached once nothing
  sets the field. Every PR re-runs the live check (no unfinished job carries the field) first.
- Close #1156 as moot; its `1156-fresh-target-validation` worktree still exists and is yours
  to remove.

| PR | Removes | Outside call sites | Must move, not delete | Confidence |
|---|---|---|---|---|
| 7a | `recovery/cache-disposition/` (8 files; its command always throws) | `office/http/commands.ts`, `scheduling/delivery-team-queue.ts`, `conversations/current-outbox.ts` + `outbox.ts`, `src/work/pm-queue.ts` | nothing; leave `workflow-audit/` alone (live repair code imports its `transport.ts` and `zip-inventory.ts`) | High |
| 7b | `recovery/fresh-target/` (11 files) | about 20 files: `publication/publish-pr.ts`, `draft-stage.ts`, `record-push.ts`, `conditional-push.ts`, `read-command.ts`, `pipeline/github-delivery.ts`, `scheduling/scheduled-work.ts`, `coordination-pump.ts`, `stopped-card/*`, `workers/bound-writer*.ts`, `store/effects.ts` | nothing found so far | Medium: widest PR; `verify.ts` and every call site get a full read first |
| 7c | `recovery/attributed-writer/` (6 files) | `scheduling/requests.ts`, `scheduled-work.ts`, `inventory-startup-wait.ts`, `harness/delivery-eligibility.ts`, `delivery-subject.ts`, `superseded-base/disposition.ts` | nothing | High, after 7b |
| 7d | dashboard commands (`inspect-` / `retire-provider-dashboard`) and their request case | `commands.ts`, `requests.ts` | `dashboard/subject-effects.ts` (6 importers) and `dashboard/board-readback.ts` move first; `intake/dependency-bots/dashboard-identity.ts` is intake policy and stays | High |
| 7e | saved-candidate adoption: `implementation/candidate-adoption.ts`, `candidate-child-context.ts`, `saved-candidate-admission.ts`, the start-up branch in `store/migrations.ts`, the `adopt-candidate` request | `requests.ts`, `it/delivery-recoveries.ts`, `it/recovery-ledger.ts` | the `candidateRecovery` field stays (read widely, inside `legacyRecovery()`) | Medium: two IT readers not yet read in full |
| 7f | the identity check in `publication/pr-body.ts`; the four rows in `workers/writer-route-config.ts` | `workers/bound-writer.ts`, `bound-writer-proof.ts`, `failed-codex-turn.ts`, `attempts/bound-result.ts`, `attempts/quota/reconcile.ts`, `attempts/writer-recovery-view.ts`, `workers/quota/routing.ts`, `office/local-config.ts` | the bound-writer mechanism stays: quota routes run through it (`bound-writer.ts:48`). Only the pinned-route branches, `permittedWriterRoute` and `originalWriterStage` go | Medium |

Corrections to the old plan, from reading the code:

- It said `fresh-target/push.ts` and `verify.ts` are shared helpers to move. They are not:
  every export of the family dereferences `job.freshTarget`. The whole folder goes.
- `saved-candidate-admission.ts` is as bound as the adoption itself (one parent head, three
  child keys, one issue number), so it leaves with 7e. The generic `reconcile-scope-repair`
  action it also queues stays.
- 7a's command imports `workflow-audit/`, whose `audit-stopped-workflow` runbook is equally
  one-ticket. I left it out: it is not in your list and half the folder is live.

**7f needs one fact from you.** With no approved row, `assertWriterRoutes` rejects any route
in the local office config and the service will not start. I must not read `.local/`, so
either you confirm `delivery.writerRoutes` is absent, or the PR keeps accepting the key and
ignores it for one release. I recommend the second; it cannot break start-up.

**What could break (all six).** A shared helper deleted with its folder (the table lists the
ones I found; the compiler finds the rest). A historical record that no longer parses (covered
by the `083247d9` pattern and its test). The team queue losing the `cacheInvestigationEnded`
flag in 7a (only the deleted route sets it).

## 4. Step 9, re-scoped

### 9a. `parked-card-refusal.ts`: delete now, independent of step 8

1. **Problem.** It requeues, once, jobs that stopped before commit `6baab8a8` taught
   `move-lane.ts` to move a card the harness parked itself. Since that commit the refusal it
   matches is only raised for a card a person put in Block, which this module declines anyway.
   It is a finished migration polled on every assignment and held poll.
2. **Files.** `server/delivery/recovery/parked-card-refusal.ts`, its test,
   `scheduling/assignment-poll.ts`, `scheduling/held-poll.ts`, `src/shared.ts`
   (`parkedCardRequeuedAt`).
3. **Assumptions.** No blocked `update-base` job carries that refusal text (true today).
4. **What could break.** Nothing live. `parkedCardRequeuedAt` must **not** join
   `REMOVED_FIELDS`: that list cancels unfinished jobs, and this field is a harmless marker.
5. **Smallest fix.** Delete the module and two call sites; drop the field from the type.

### 9b. `stopped-base-*` (17 files, 1,061 lines) and `it/stopped-base-update-recovery.ts`

**This is a capability decision, not dead-code removal.** The route is pinned to a project,
not to a job, so the "no live job carries the field" check does not cover it: a future job
there can enter it.

1. **Problem.** Three files hard-code one project id; the route runs only there, for a job that
   adopted an existing PR and has exactly one interrupted `update-base` run that writer restart
   did not take. It has run once. Every other hands-off project handles the same stop with
   writer restart and then the Block lane.
2. **Files.** the 17 files and 19 tests; call sites in `scheduling/requests.ts`,
   `scheduled-work.ts`, `incidents/repair/route-head.ts`, `it/delivery-recoveries.ts`,
   `it/recovery-ledger.ts`, `harness/delivery-authority.ts`, `pipeline/approach.ts`,
   `accept-stage-result.ts`, `github-delivery.ts`, `readiness/github-readiness.ts`,
   `repairs/read-initial-checkout.ts`; about 20 one-line `job.stoppedBaseUpdate` vetoes;
   `src/contracts/stopped-base-update.ts`; the process-doc runbook.
3. **Assumptions.** (load-bearing) `route-head.ts` is the closed inventory of resume routes
   pinned by the ratchet test; removing the `stoppedBaseUpdate` lease lowers a pin, which
   AGENTS.md allows.
4. **What could break.** That project loses an automatic audit for a dead base-update writer
   and gets what every other project gets. `stoppedBaseUpdate` joins `REMOVED_FIELDS`; the one
   job carrying it is `completed`, so nothing is cancelled.
5. **Smallest fix.** Delete; no replacement.

### 9c. Publication wave: `stale-draft/`, `unsent-draft/`, `published-target/`, `superseded-base/`, with `retained-candidate/`

**Also a capability decision.** These folders hold no hard-coded identity. Deleting them
removes seven commands you can run today. Their fields sit on one cancelled job each, so they
have been used for one ticket, which did not finish through them.

1. **Problem.** Five folders (about 2,800 lines) entered only through operator commands
   (`refresh-stale-draft`, `resume-unsent-draft`, `continue-published-draft`,
   `integrate-published-target`, `record-published-target-advance`,
   `inspect-superseded-base`, `inspect-retained-candidate`). They import each other in a
   cycle, and the healthy publication path (`publish-pr.ts`, `draft-stage.ts`,
   `github-delivery.ts`) branches on their fields.
2. **Files.** the five folders; `office/http/commands.ts`; `scheduling/offices.ts`,
   `coordination-pump.ts`, `scheduled-work.ts`; `publication/*`; `workers/bound-writer*.ts`;
   about 45 one-line field vetoes; four contract files.
3. **Assumptions.** (load-bearing) nothing but those commands sets `staleDraftRefresh`,
   `unsentDraftRecovery` or `publishedTargets` (verified by grep for assignments: three
   admit/resume/accept files, all inside the folders).
4. **What could break.** Shared helpers that live code imports and that must move to a home
   named for what they do before anything is deleted:
   `published-target/retired-claim.ts` (17 importers, incl. quota, covered-alert, Dependabot
   admission), `assertDraftLane` and `draftLaneReceipt` from `unsent-draft/facts.ts` (they
   read `job.stoppedCard`; technical review uses them), `superseded-base/checkout.ts` and
   `bounded-output.ts` (covered-alert). Not moves, despite the brief: `read-final-move.ts`
   only re-exports `board/read-status-effect.ts`; `stale-draft/evidence.ts` and
   `published-target/refs.ts` do nothing without their fields. `retained-candidate/` is not
   in your list but cannot be left standing: it imports three of the four.
5. **Smallest fix.** Two PRs: first move the shared helpers (pure moves, no behaviour), then
   delete the five folders and their seven commands together, since the import cycle does not
   allow one folder at a time. Needs 7b and 7c merged. Operator commands are removed, none
   added.

**This PR is the one I would not start without a second full read.** I read the helpers and
the admission points; I have not read every line of the five folders.

### 9d. `savedPrerequisiteHandoff` in `legacyRecovery()`: leave it

It is set by live, generic code (`recovery/implementation/saved-prerequisite-handoff.ts`) and
read by technical review and scope repair. Taking it out of `legacyRecovery()` changes which
jobs the harness delivers. That is a behaviour change with no live subject and no evidence it
blocks anything. Drop unless you have a case.

### Dropped from step 9: widening `finishedJobsRequest`

The stopped requests still unsettled are keyless `poll` / `refresh` interruptions and Brain
checkpoint requests. `finishedJobsRequest` is keyed on a ticket's jobs and cannot cover either;
the ticket-keyed ones are already covered by it or by `closedTicketRequest`. The raw readers I
checked veto only on `queued` / `working` requests, so a stale `blocked` request does not hold
anything.

## 5. Step 8, lane half, and `board-preflight*` / `board-block-*`

**Drop both.** The old plan justified this with "2 misses in 431 writes". Both were recovered
by the existing code and nothing is unverified today (0 of 718).

Why the sketch does not hold:

- "Close the unverified update as superseded; the next move is the resend" assumed a generic
  next-step ladder that shipped narrowed. Nothing would requeue the stopped job.
- The `notLanded` hook cannot simply be declared on the lane Effect:
  `ProjectProgress.reconcile` throws before `moveCardOnce` is reached; the pre-write lane is
  recorded nowhere; "still at the old lane" cannot exclude "landed, then a person moved it
  back", and `move-lane.ts:80` skips the human-lane check for an unread earlier write; a
  second attempt breaks readers that expect one (`board/read-status-effect.ts`).
- The legacy path (`move-lane.ts:83-100`) has no Effect at all.

Why the recoveries stay: `draft-retry.ts` board mode and `board-preflight*` (through
`it/board-preflight-recovery.ts`) are the only things that wake a job after an uncertain lane
write; `attempts/base-preflight-*` retries a transient read before any write, a different
case. `board-block-*` is reachable only through a recovered preflight, so it goes or stays
with it. Deleting them without a replacement turns each rare miss into a manual rescue.

If lane misses ever become frequent, the sound predicate already exists
(`stopped-card/attested-card-readback.ts`: settle window, Status revision older than the
dispatch, no project events since). That is a design of its own, not this plan.

## Dropped items

**W3 (per-job gating, delete the repair-wait freeze).** Per-job gating changes nothing: the
only runtime-only project is not hands-off, so `harnessDelivers` is already false for its jobs.
Deleting the freeze at the two call sites removes no module (`repairFreeze` has about 20 other
callers) and no `repairWaits` exist. It only matters once `the-office` goes hands-off, which is
W7, which you deferred.

**W6 (outbox cut).** Zero open ticket items, so the measured effect is 0 → 0. If it returns:
the safe cut is in `servedOutbox`, limited to `watching` `ticket-job:` notes whose job has a
`delivery:<job id>` row in the PM queue; those are never reply targets. An `open` item must
not be hidden: it is the only reply target the UI offers. Separate finding: the process doc
says replies are "validated against the outbox as served"; the code validates against the
project's own projection (`conversations/conversations.ts`). Doc fix, one line, your call.

## Verification (every PR)

Type-check and the touched unit suites; `pnpm run verify:ci` or hosted Quality; a read-only
review agent; the ratchet test with lowered pins; process-doc and wiki journal in the same
delivery; deploy only when `/api/health` reports `busy: false`. Deletion PRs add one check:
re-run the live query that no unfinished job carries the removed field.

## Not verified

- The two live cost intents' stored values (the snapshot shows ledger entries, not Effects).
- Whether the local office config lists `writerRoutes`.
- Whether an import-boundary check forbids `telemetry/` importing from `delivery/harness/`.
- Whether `superseded-base/disposition.ts` still makes sense between 7c and 9c once the
  attributed episode is gone; 7c may have to stub or remove that one function.
- Test files per PR (listed for step 9 families, not for every call site).
- Three dashboard files (`board-observation.ts`, `observation.ts`, `worker-evidence.ts`).
- Whether the store validates job shape on load; I rely on `083247d9` having removed typed
  fields without a migration.
- Every line of the five 9c folders.
- Brain's `failed` flag spelling (read earlier, not re-read today).
