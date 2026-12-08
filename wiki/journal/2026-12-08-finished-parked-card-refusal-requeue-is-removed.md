---
title: The finished parked-card refusal requeue is removed
date: 2026-12-08
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1437'
issues: ['https://github.com/jfusco/the-office/issues/1437']
---

When the harness learned to move a pull request card it had parked in Block itself, the same
change added a one-time requeue for `update-base` jobs that had already stopped on the old
refusal. That backlog is gone, and the requeue still ran on every assignment poll and held poll.
This is step 9a of the plan: 2 files deleted and 6 edited.

## Why it could go

- No project has an unfinished job, and the one stored job carrying the requeue's marker is
  completed (read-only check, 2026-12-08).
- A released pull request card whose last harness write was Block is now moved, not refused, so
  the stop the requeue was written for cannot recur.
- The module issued no Effect, board write or request. It only set a job back to queued.

## What was removed

- `server/delivery/recovery/parked-card-refusal.ts` and its test.
- Its call in the assignment poll and in the held poll. Both ignored the result.
- `parkedCardRequeuedAt` on a job. The job-field pin falls from 107 to 106.
- The sentence describing the requeue in the process doc and the README.

## What stays

The move itself: `server/delivery/board/harness-parked-card.ts` and the lane move that uses it are
unchanged. The marker was not added to the start-up retirement list. That list cancels unfinished
jobs carrying a listed field, and this one only recorded that a requeue had happened. A stored job
keeps the key; nothing reads it.

## Decisions

The plan said the module could no longer do anything. A read of the code before the change found
that only partly true, and two other models then read the open points against `main`.

- **Two narrow states could still queue a job once.** The requeue read the job's recorded board
  moves, not the live board. It passed when the pull request card was not among the job's recorded
  Block cards while another recorded card was, and when the card sat under a different Block
  option than the one the harness wrote. The rerun then read the live board and stopped on the same
  refusal.
- **One of those reruns could have succeeded, and that is given up.** If a person moved the card
  out of Block before the next poll, at most about a minute after the stop, the single rerun went
  through. The requeue fired once per job and never looked at the board, so this was timing and not
  a way to resume after a person's fix. Such a job now stays blocked and follows the ordinary
  stopped-card path, as a job stopped on the same refusal at any other stage already does.
- **Nothing replaces it.** No resume is added for this stop.

The implementation review found nothing to repair.

## Files

- `server/scheduling/assignment-poll.ts`, `held-poll.ts`
- `src/shared.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `docs/office-process.md`
- `README.md`
