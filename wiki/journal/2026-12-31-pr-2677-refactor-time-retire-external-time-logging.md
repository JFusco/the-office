---
pr: 'https://github.com/jfusco/the-office/pull/2677'
issue: 'https://github.com/jfusco/the-office/issues/2676'
issues: ['https://github.com/jfusco/the-office/issues/2676']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2677: refactor(time): retire external time logging

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(time): retire external time logging
- docs(time): retire obsolete hours guidance
- test(conversations): cover retired hours replies

## Files

- `AGENTS.md`
- `server/conversations/outbox.ts`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/harness/scheduled-reconciliation.ts`
- `server/delivery/intake/dependency-bots/settlement-hold.ts`
- `server/github/identity/write-inventory.ts`
- `server/incidents/action-facts.ts`
- `server/incidents/action-hours.ts`
- `server/incidents/sources/outbox-items.ts`
- `server/knowledge/run-retrospective.ts`
- `server/leadership/cto-collector.ts`
- `server/leadership/fact-bounds.ts`
- `server/office/http/commands.ts`
- `server/office/readiness.ts`
- `server/operations/stale-records.ts`
- `server/scheduling/coordination-tick.ts`
- `server/scheduling/coordination.ts`
- `server/scheduling/operations-slot.ts`
- `server/scheduling/requests.ts`
- `server/scheduling/scheduled-work.ts`
