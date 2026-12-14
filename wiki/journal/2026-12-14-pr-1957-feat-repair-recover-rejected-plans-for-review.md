---
pr: 'https://github.com/jfusco/the-office/pull/1957'
issue: 'https://github.com/jfusco/the-office/issues/1956'
issues: ['https://github.com/jfusco/the-office/issues/1956']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1957: feat(repair): recover rejected plans for review

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(repair): recover rejected plans for review
- fix(repair): recheck competing work before restart

## Files

- `docs/office-process.md`
- `docs/overlord.md`
- `server/delivery/harness/delivery-authority.ts`
- `server/delivery/pipeline/plan-competition.ts`
- `server/delivery/pipeline/plan-handoff.ts`
- `server/incidents/action-fact.ts`
- `server/incidents/action-planning.ts`
- `server/overlord/advance-recovery.ts`
- `server/overlord/check-incidents.ts`
- `server/overlord/incident-action.ts`
- `server/overlord/planning-recovery.ts`
- `server/overlord/recovery-cases.ts`
- `server/overlord/recovery-journal.ts`
- `server/overlord/recovery-route.ts`
- `server/overlord/restart-planning.ts`
- `src/shared.ts`
- `tests/unit/delivery/pipeline/plan-competition.test.ts`
- `tests/unit/overlord/restart-planning.test.ts`
