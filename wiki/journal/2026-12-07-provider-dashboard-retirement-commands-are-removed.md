---
title: The provider-dashboard retirement commands are removed
date: 2026-12-07
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1426'
issues: ['https://github.com/jfusco/the-office/issues/1426']
---

Two operator commands inspected and then cancelled a stopped automatic pickup of a
dependency-dashboard issue. Intake blocks those issues before pickup now, and the commands ran
twice. They are the fourth of the six families step 7 removes. Unlike the earlier three, the
folder also held two helpers that live code uses, so the change is a move followed by a
deletion: 8 files deleted, 2 moved, 12 edited and one test added.

## Why it could go

- Two jobs carry the retirement record and both are cancelled. The two stored retirement
  requests are completed. No project has an unfinished job of that kind (read-only check,
  2026-12-07).
- The family issued no Effect of its own. Every provider call was a read, and its one Effects
  interaction was the read-back of a board write that other code had made.
- The intake policy that identifies a dashboard issue lives elsewhere and stays.

## What moved

- The list of every Effect that names a job is now `server/delivery/harness/subject-effects.ts`.
  Quota recovery, covered-alert closeout, owner completion and retained-candidate inspection use
  it.
- The read-back of an original board status write is now
  `server/delivery/board/original-status-readback.ts`. Quota recovery uses it.

The move is its own commit and changes only import paths.

## What was removed

- `inspect-provider-dashboard` and `retire-provider-dashboard`, and the request case that ran the
  retirement.
- The five modules that existed only for them, the dashboard-only Effects check, the contract
  and the tests.
- `dashboardRetirement` on a job and on a request. The job-field pin fell from 108 to 107.
- The deployment-fence callback on a coordinator. Only this family read it; the Office-wide
  fence itself is unchanged.
- The runbook in `docs/office-process.md`.

## Decisions

Two other models read each open point against the code. They agreed on six of seven.

- **Where the Effects helper lives.** One model preferred `recovery/`. It went to `harness/`,
  beside the Effects wrapper: `recovery/` is the folder this plan is emptying.
- **No start-up retirement.** The record is a receipt written in the same transaction that
  cancels the job. The start-up list acts only on unfinished jobs, so it could never match.
- **No historical reader.** The family wrote no marker on any Effect. The board writes it read
  back still have their readers.
- **The board read-back keeps a direct test.** Its only coverage sat in the family's test. Three
  cases moved to a focused test: it settles on a native match without sending again, and refuses
  on a moved revision or a missing mutation. Each case fails when its guard is broken.
- **The fence callback goes in the same change**, as the earlier deletions did with hooks that
  lost their only user.

The implementation review found nothing to repair.

## What an operator loses

The Office can no longer cancel a stopped, unpublished automatic pickup of a bound dashboard
issue. Ordinary intake, review admission, linked pickup and the pump block such an issue before
pickup, and delivery authority blocks an existing bound job. The feature handoff path enqueues
without that check. A job created that way would stay blocked with no Office cancel. Intake was
not changed here.

## Files

- `server/delivery/harness/subject-effects.ts`, `server/delivery/board/original-status-readback.ts`
- `server/delivery/attempts/quota/effects.ts`, `server/delivery/closeout/covered-alert/effects.ts`
- `server/delivery/recovery/owner-completion/settled-writes.ts`
- `server/delivery/recovery/retained-candidate/effects.ts`
- `server/office/http/commands.ts`
- `server/scheduling/requests.ts`, `coordination.ts`, `offices.ts`
- `src/shared.ts`, `src/contracts/work.ts`
- `tests/unit/delivery/board/original-status-readback.test.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `docs/office-process.md`
