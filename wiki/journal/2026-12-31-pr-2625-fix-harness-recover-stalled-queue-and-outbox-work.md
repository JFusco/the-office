---
pr: 'https://github.com/jfusco/the-office/pull/2625'
issue: 'https://github.com/jfusco/the-office/issues/2624'
issues: ['https://github.com/jfusco/the-office/issues/2624']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2625: fix(harness): recover stalled queue and outbox work

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(harness): recover stalled queue and outbox work
- fix(recovery): recheck board and archive evidence
- fix(recovery): preserve human stops and verify receipts

## Files

- `server/conversations/outbox.ts`
- `server/delivery/intake/dependency-bots/owner-landing.ts`
- `server/delivery/readiness/automation-conflict.ts`
- `server/delivery/readiness/automation-merge.ts`
- `server/delivery/readiness/major-upgrades/assignment.ts`
- `server/delivery/readiness/major-upgrades/base-refusal.ts`
- `server/delivery/readiness/major-upgrades/validation-recheck.ts`
- `server/delivery/readiness/publisher-target.ts`
- `server/delivery/repairs/bot-redo/stale-publisher.ts`
- `server/delivery/stopped-card/automation-return.ts`
- `server/delivery/stopped-card/lane-receipt.ts`
- `server/delivery/stopped-card/observe-human-move.ts`
- `server/maintenance/completed-checkpoints.ts`
- `server/maintenance/handoff-retry.ts`
- `server/maintenance/historical-follow-up.ts`
- `server/maintenance/maintenance.ts`
- `server/maintenance/superseded.ts`
- `server/scheduling/completion-readback.ts`
- `server/scheduling/coordination-tick.ts`
- `server/scheduling/delivery-progress.ts`
