---
title: The one-ticket workflow cache disposition route is removed
date: 2026-12-07
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1415'
issues: ['https://github.com/jfusco/the-office/issues/1415']
---

The cache disposition route applied one dated decision to one stopped job. Its command accepted
only that job, and its two readers ran for every job on every outbox and team queue projection.
It is the first of six families the simplification plan removes in step 7, under the rule that
server code names no single ticket.

## Why it could go

- No project store in the running Office held a saved disposition, and no team queue row carried
  its flag (read-only check, 2026-12-07).
- The command could not succeed on main. The approved decision listed two cache runs, while the
  command and its reader both required exactly one. The branch that hid an outbox item and a PM
  queue row was therefore unreachable.

## What was removed

- `server/delivery/recovery/cache-disposition/` (eight modules) and its tests.
- The `end-workflow-cache-investigation` action.
- The reader calls in the team queue and the outbox. The outbox's callback slot and its
  `suppressCacheFollowup` option existed only for this route, so the whole chain went.
- `workflowCacheDisposition` on the Office state, `cacheInvestigationEnded` on the team queue row
  and the contract file.
- The command's runbook in `docs/office-process.md`, and two pins in the ticket identity ratchet.

`server/delivery/recovery/workflow-audit/` stays: live repair code imports part of it.

## Saved data

The field was on the Office state, not on a job, so the start-up list that cancels a job carrying
a removed field does not apply and was not changed. State loads with a plain parse and no schema,
and saves every key it loaded. A store that still held the key would keep it, unread. No
migration was added.

## Decision recorded for the rest of step 7

Two other models read the open decisions for the remaining deletions. For removed job fields the
agreed rule is: delete the type with its readers, and decide per field whether it joins the
start-up cancel list. A field that only records a refused admission on an ordinary job must not
cancel that job, and a field nested under a step is not seen by that list at all.

## Files

- `server/office/http/commands.ts`
- `server/scheduling/delivery-team-queue.ts`
- `server/conversations/current-outbox.ts`
- `server/conversations/outbox.ts`
- `src/shared.ts`
- `src/work/pm-queue.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `docs/office-process.md`
