---
pr: 'https://github.com/jfusco/the-office/pull/227'
topics: []
plans: []
draft: github-reconciliation
---

# PR #227: fix(it): close Ellis's follow-ups when their subject finishes, and keep informational ones with him

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(it): close Ellis's follow-ups when their subject finishes, and keep informational ones with him
- chore(graph): refresh the code map for Ellis's settled follow-ups
- Merge main into work/ellis-settled

## Files

- `docs/office-process.md`
- `graphify-out/graph.json`
- `server/cec/azure.ts`
- `server/it/delivery-recoveries.ts`
- `server/it/informational-recovery.ts`
- `server/it/investigations/finished-subject-resolution.ts`
- `server/it/investigations/ledger.ts`
- `server/it/investigations/readiness.ts`
- `server/it/investigations/retried-read.ts`
- `server/it/recovery-attempt.ts`
- `server/it/recovery-ledger.ts`
- `src/health/it-follow-up-view.ts`
- `tests/unit/it/investigations/finished-subject-resolution.test.ts`
- `tests/unit/it/it-specialist.test.ts`
- `tests/unit/ui/it-follow-up-view.test.ts`
