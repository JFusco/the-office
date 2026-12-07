---
status: "implemented"
executed: true
evidence: ["server/delivery/parking/resume.ts and tests/unit/delivery/parking/parking.test.ts", "https://github.com/JFusco/the-office/issues/1398"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1398"
topics: ["delivery-and-recovery"]
digest: "61a29dc9c3a6228af0dc12135aa8441a44fbcbdf07d13e18dcda06df5632285b"
---

# Four follow-ups from 6–7 December 2026

## Context

Four items were found while shipping PRs #1381, #1385 and #1393 and never filed. This plan
dispositions each one. Outcome: **one small fix (item 4) and three "do nothing"**, each with the
evidence and the fix that would apply if you decide otherwise.

What was read: `docs/office-process.md` in full, the cited modules and their callers and tests, the
prior plan's D5 row and step 6, and the live Office over loopback (GET only).

- Source: `origin/main` at `015aa8a8`. Remote main is 8 commits ahead (`9f46be28`): dependency,
  graph and wiki changes only, nothing under `server/`, `src/`, `tests/` or `docs/`. The service
  runs `015aa8a8`, verified.
- Live state, all six projects: no stopped (blocked or interrupted, unparked) job; three parked jobs,
  none at `review`; no blocked feature; no open investigation of a Harper hand-off.
- Not done: nothing was executed. Item 4 is confirmed by reading and by an existing test of the same
  refusal, not by a reproduction. The first implementation step is a failing test.

## Summary

| # | Item | Verdict | Action | Confidence |
|---|---|---|---|---|
| 1 | Failed hand-offs for follow-ups that never record needs-input | Real limit, zero instances ever | Do nothing | Facts high; call medium-high |
| 2 | No new hand-off when a feature re-blocks with the same detail | Real, by design, never occurred | Do nothing | Facts high; call high |
| 3 | Only a stopped candidate review reruns from a card move | Real, deliberate | Do nothing here | Facts high; call medium |
| 4 | Parked review resumed from the pickup lane | **Confirmed defect** for ordinary parks | Fix | Defect high; fix high |

---

## Item 1. Failed hand-offs for follow-ups that never record needs-input

**Problem.** `movedOnHandoffResolution` (`server/it/investigations/moved-on-handoff-resolution.ts:15-27`)
closes an investigation of a failed Harper hand-off only when the follow-up's last history row at the
run's end is `needs-input` (line 25) and a later row is not (line 26). Verified. Harper admits
hand-offs for three kinds while they are `unresolved`: a parked ticket
(`server/knowledge/blocker-followups.ts:156`), a stopped maintenance run (`:162`) and a failed message
(`:145-148`). For those, line 25 never passes, so the investigation stays blocked with Morgan.
`docs/office-process.md:2217-2220` states this limit.

One correction to the earlier reading that there is no clean "moved on" signal: two of the three kinds
have one in the follow-up's own history. A ticket goes `unresolved` to `unknown` when unparked
(`:154`; asserted in `tests/unit/knowledge/blocker-followups.test.ts:81`). A maintenance run goes to
`superseded` or `unknown` (`:161`). A failed message is the unclean one: it reads `unknown` whenever
it is not currently failed, including while a read-back is queued, and can fail again.

**Files.** `server/it/investigations/moved-on-handoff-resolution.ts`, its test, one paragraph of
`docs/office-process.md`. Only if a fix is wanted.

**Assumptions.** The live tally is representative: across all six projects, every investigation of a
failed Harper hand-off was about an `investigation` or a `recovery` follow-up (hundreds and eight).
None was ever about a ticket, maintenance or message follow-up, against more than 40 hand-offs sent
for those kinds. `finishedSubjectResolution` already closes the parked-ticket case once the ticket
completes or all its deliveries finish (`finished-subject-resolution.ts:30-35`).

**What could break (if fixed).** The failure mode of a fix is worse than the limit: an investigation
closed while its stop is open again is invisible, and a lingering blocked investigation is visible.
The message kind is where that would happen.

**Smallest fix (not recommended now).** Compare against the disposition the kind is handed off in:
`unresolved` for ticket and maintenance, `needs-input` otherwise; leave messages out. About five lines,
two test cases, one doc sentence.

**Recommendation: do nothing.** No instance has ever existed, the limit is documented, and the fix
trades a visible leftover for a possible hidden one. Revisit on the first real instance, ticket and
maintenance only.

---

## Item 2. No new hand-off when a feature re-blocks with the same detail

**Problem.** Verified, with a correction: the key is not `bindings(item)` (that returns hand-off ids).
It is `item.handoffMaterialKey`, compared at `server/knowledge/blocker-followups.ts:56`. For every
follow-up that is not a recovery, the key is a digest of the requested action text only
(`server/knowledge/handoff-admission.ts:182,192-193`). It is written at admission
(`blocker-followups.ts:63`) and never cleared. A feature that blocks with detail X, moves on, and
blocks again with X computes the same key and returns at line 56, whatever became of the first
hand-off. Only recoveries key on an episode (`handoff-admission.ts:171-179,194`). Orchestration,
ticket, message and investigation follow-ups behave like features. No test covers a repeat episode
outside recoveries.

This is the documented rule, not a hidden one: "Once it closes, another is sent only if what is due
changed … For anything else it is the requested action" (`docs/office-process.md:2324,2340`).

**Files.** None.

**Assumptions.** The blocked feature still reaches a person through its own record and questions; the
hand-off is one extra read-only diagnosis. Live: no feature follow-up exists or has existed in any
project store, and no feature is blocked.

**What could break (if fixed).** The text key is a brake on paid runs. Several feature stops use fixed
wording (`server/features/recovery.ts:23`, `server/features/workflow.ts:81`), so an episode-aware key
would send Morgan one paid diagnosis per interruption and recovery of the same feature, for example
across service restarts. Changing the key's form would also re-send once for every open follow-up at
deploy unless migrated.

**Smallest fix (not recommended).** Key needs-input kinds on their episode as recoveries are, with a
reader that accepts the old key for an episode already handed off.

**Recommendation: do nothing.** It is by design, already stated in the process doc, has never
occurred, and the fix removes a cost brake.

---

## Item 3. Only a stopped candidate review reruns from a card move

**Problem.** Verified. `requeueReturned` (`server/delivery/parking/requeue-returned.ts:14-34`) acts only
on a stopped, unparked job at `review` whose card was placed in In review after the stop. For every
other stopped stage a move from Block to the pickup lane is ignored: `observeHumanMoves` only sets
`humanMoved`, and no rule requeues. D5 ("moving a card from Block back to the pickup lane requeues the
job") is met for parks (`resume.ts`, hands-off) and for a stopped candidate review, by In review
rather than the pickup lane. The two exclusions still hold in source:

- **PR review.** `requeuePRReview` (`server/scheduling/review-transitions.ts:31-52`) requeues a job
  whose saved CI repair is in `apply` or `publish`; the stage then force-pushes, patches the PR or
  reruns jobs (`server/delivery/repairs/ci-publication.ts:92-96`). An unchanged PR with a saved
  passing review goes straight on to the guarded merge with no model run
  (`server/delivery/pipeline/github-delivery.ts:315-322`).
- **Implement.** A rerun in place keeps the blocked step, and the approach guard rejects the new
  result whenever it selects reduced review or validation (`server/delivery/pipeline/approach.ts:152-157`).
  Nuance: not every rerun is refused, only a reducing one. Backlog then Ready starts a fresh job
  (`tests/unit/delivery/parking/retire-backlogged.test.ts:37`).

The one stage with no board path at all is a stopped PR review: it has a pull request, so Backlog
retirement keeps it (`retire-backlogged.ts:94-105`). Its ways forward are the automatic retries, a
repair resume and the operator's `review-pr`.

**Files.** None now. If extended: `server/delivery/parking/requeue-returned.ts`, its test,
`docs/office-process.md:634-643`.

**Assumptions.** The rest of D5 (an automatic next step before Block, per stage) is step 6 of the
larger plan and is decided there. Live: no stopped job in any project.

**What could break (if extended).** A card move would start a PR review that can end in a merge with
no new model review, where the saved review is reused. That is the job's authorized continuation, but
it is a larger consequence of a lane change than a candidate review has.

**Smallest fix (your call, not recommended as a stand-alone).** `requeueReturned` also takes a stopped
`lead-pr` job whose latest CI repair is absent or `done`, through `requeuePRReview`, same lane, same
"placed after the stop" rule. About six lines plus tests and the doc sentence.

**Recommendation: do nothing here.** Both exclusions are sound and on record in the process doc. The
PR-review gap is real but belongs with step 6's decision about what a stop does next; a one-off lane
rule now would be decided twice.

---

## Item 4. A parked review resumed from the pickup lane stops again

**Problem.** Confirmed for an ordinary park; ruled out for a technical-review park.

1. The first review start finds the card in In progress and moves it to In review under the lane
   operation `review:<head>:in-review`; that Effect is verified
   (`server/delivery/board/project-progress.ts:53,63-65`).
2. The review returns a decision. `park()` records `parked.stage = 'review'`, comments "Move the card
   back to Ready to resume from the same stage" and moves the card to Block
   (`server/delivery/parking/park.ts:54,68,79`).
3. The person moves the card to Ready. `resumeParked` requeues the job at `review`
   (`server/delivery/parking/resume.ts:30-33`) and records nothing about the return.
4. The review start computes the same operation id, reads its Effect as `verified`
   (`server/delivery/board/lane-effect.ts:33-36`), sees the card outside In review and throws:
   "Issue card left In review after this operation's verified move"
   (`project-progress.ts:55-56`).
5. The job is now stopped, unparked and `unclassified`. Where its admission is proven, the
   stopped-card handler takes the card from Ready back to Block with a stop comment
   (`server/delivery/stopped-card/eligible.ts:10-17`, `move.ts:28-31`). The only way out is a second
   move, to In review, which `requeueReturned` accepts. The park comment does not say so.

**Root cause.** The review start's operation identity is its stage and head only. The binding that
makes a park return a new operation, `job.technicalReviewResume`, is set for technical-review parks
alone (`resume.ts:29`; read at `project-progress.ts:51,58`; used nowhere else). That path was fixed
once already and has a test (`tests/unit/delivery/pipeline/technical-review/run-review.test.ts:301-308`).
#1385 met the same refusal and chose In review as its lane to avoid it.

**Reach.** Hands-off projects only (`accept-stage-result.ts:214`). A review that does not take the
technical-review path (`github-delivery.ts:399`, `writer-handoff.ts:16-21`): a re-review after a
repair, a job with a pull request or feature binding, a stale-draft refresh or a stopped base update.
It refuses when that review's own start wrote the In review move, which is the normal case because
implement leaves the card in In progress; a start that found the card already in In review wrote
nothing and resumes cleanly the first time, then refuses on a second park return at the same head.
The Office's own return of a release wait goes through the same `resumeParked`
(`server/delivery/parking/release-unpark.ts:34`), so a review parked on a release is affected too
(inferred). No live job is in this state.

**Files.**

- `server/delivery/parking/resume.ts`: record the return for an ordinary park at `review`.
- `src/shared.ts:258`: a doc comment on the existing field. No new `TicketJob` member.
- `tests/unit/delivery/parking/parking.test.ts`, `tests/unit/delivery/parking/release-unpark.test.ts`:
  the reproduction and the fix.
- `docs/office-process.md`: one sentence at 1633-1635 (a resumed candidate review moves the card from
  the pickup lane to In review as one Effect keyed to that park return; `lead-pr` keeps its stage and
  head identity) and one clause at 636-640 (a parked review resumes from the pickup lane).
- `wiki/`: journal entry, archived plan, graph rebuild (per `wiki/MECHANICS.md`).

**Assumptions.**

- Load-bearing: `technicalReviewResume` has no reader besides `reviewStarted`. Verified by grep over
  `server/`, `src/`, `tests/`, `scripts/`.
- Load-bearing: the park's own time (`parked.at`) is unique per park and is copied at resume, so the
  operation id is stable across a restart during the move and distinct for a later park. It already
  identifies a park in an Effect id (`server/delivery/parking/resume-provider-review.ts:34`).
- An independent design read, given the code and not this fix, arrived at the same change.

**Found beside it, not in this fix: `lead-pr`.** The same refusal is reachable at `lead-pr` by
inference, not by test, in two cases: a linked-PR delivery, which starts at `prepare-pr`
(`github-delivery.ts:147`) so the `lead-pr` start writes the first move itself; and any delivery on a
second park return at the same head, which is the ordinary sequence for a metadata park, since a title
or body edit leaves the head unchanged. The first return in the plain harness flow works, because the
draft stage already put the card in In review (`draft-stage.ts:138`); that is what
`metadata-flow.test.ts` exercises. Covering it needs the binding to carry its stage, since `review`
and `lead-pr` share a head, and a change at `project-progress.ts:51`. That is a wider change with its
own reproduction, so it is reported here and left out. Say so if you want it filed as its own issue.

**What could break.**

- The refusal at line 55 is unchanged for every start that does not answer a park return.
- A stale binding on a later start at the same head behaves as the technical one does today: the card
  is expected in In review, and a card elsewhere is refused as now.
- **Behaviour change to accept:** on a project whose pickup lane is Backlog, an ordinary review park
  return is now moved from Backlog to In review once, as a technical one already is (line 58). Today
  it is refused. Every live GitHub project's pickup lane is Ready.
- Each park return grants one write. After it, a card taken out of In review is refused under the new
  id exactly as now.
- A job resumed by the current release and not yet started at deploy has no binding and stops as it
  does today; it recovers by the card going to In review. A rollback computes the same id from the
  same saved field; parks resumed after a rollback have the defect again.
- Effects are unchanged: one dispatch under a new id, read back, never resent.

**Smallest fix.** One statement, `server/delivery/parking/resume.ts:29`:

```ts
// before
if (technical) job.technicalReviewResume = { attempt: technical.attempt, head: technical.head, pickup: pickupStatus };
// after: a review start answers this park return once
if (technical || parked.stage === 'review')
    job.technicalReviewResume = { attempt: technical?.attempt ?? parked.at, head: job.head, pickup: pickupStatus };
```

Line 28 already guarantees `technical.head === job.head`. Nothing changes in `project-progress.ts`
or `github-delivery.ts`. Rejected: relaxing the refusal for the pickup lane (removes the protection),
deriving the return from step history (an operator requeue would satisfy it too), and having the
resume write the move itself (a second mover).

**Tests** (existing `fakeGitHub` and `claimedDelivery` fixtures, which already answer the board
queries a review start makes). In `tests/unit/delivery/parking/parking.test.ts`:

1. Red on current main: review start moves the card to In review; `park()`; card to Ready;
   `resumeParked`; the review start moves the card to In review once, under the park's own id, and the
   original Effect is untouched.
2. A second park at the same head gets its own move.
3. After the resumed move, a card taken out of In review is not moved again.
4. A resumed move lost in flight is read back under the same id after a restart, with one mutation.
5. An ordinary park at another stage records no binding.
6. A Backlog pickup return is moved from Backlog once (pins the change above).

In `tests/unit/delivery/parking/release-unpark.test.ts`:

7. A review parked on a release resumes through the Office's own return (red on current main).

The existing refusal case (`tests/unit/delivery/board/project-progress.test.ts:32`) and the technical
resume case (`run-review.test.ts:302`) stay green unchanged.

Out of scope and noted only: the park comment hard-codes "Ready" whatever the configured pickup lane
(`park.ts:68`).

---

## Delivery (item 4 only, after approval)

Per the Git delivery flow in `AGENTS.md`, in an isolated worktree from current `origin/main` because
other sessions share the checkout:

1. Issue via `github-issue-creator`: labels `bug`, `area:delivery`; read it back.
2. Branch `codex/<issue>-parked-review-return`.
3. Write tests 1 and 7, see them fail; apply the fix; add tests 2 to 6; the doc lines; wiki journal
   and plan archive (`node scripts/wiki/archive-plan.cjs … --status implemented`);
   `node scripts/wiki/build-graph.cjs` and `node scripts/wiki/check.cjs`.
4. Commit `fix(delivery): resume a parked review from pickup`, push, PR from the template,
   `pnpm run lint:pr`.
5. Review on record, CI green, merge, clean up the branch and worktree.

No deploy is part of this plan: nothing live is exposed, so the fix rides the next release.

## Verification

- `pnpm exec vitest run tests/unit/delivery/parking tests/unit/delivery/board tests/unit/delivery/pipeline/technical-review tests/unit/tooling/ticket-identity-ratchet.test.ts`
- Type-check, then `pnpm run verify:ci` locally if the machine is free, otherwise hosted CI as the
  full gate (stated in the PR). One gate at a time.
- A read-only review agent on the diff, given the code and not this plan's conclusion.
- After the next deploy: `GET /api/health` shows the release holds the commit. There is no live job
  to observe; the unit reproduction is the evidence.

## Not in this plan

- Items 1 to 3: no code, no issue. Say so if you want any of the three fixes above; each would be
  its own issue and PR.
- `lead-pr` under item 4 (reported above, not filed), and W3, W6 and steps 4, 7, 8, 9 of the larger
  plan.
