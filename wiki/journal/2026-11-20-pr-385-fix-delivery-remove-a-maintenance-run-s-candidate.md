---
pr: 'https://github.com/jfusco/the-office/pull/385'
issue: 'https://github.com/jfusco/the-office/issues/384'
issues: ['https://github.com/jfusco/the-office/issues/384']
topics: []
plans: []
draft: github-reconciliation
---

# PR #385: fix(delivery): remove a maintenance run's candidate

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): remove a maintenance run's candidate
- fix(delivery): tighten maintenance candidate rule

## Files

- `docs/office-process.md`
- `server/delivery/candidate/cleanup-status.ts`
- `server/delivery/candidate/maintenance-candidate.ts`
- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/candidate/retry-candidate-cleanup.ts`
- `src/shared.ts`
- `tests/unit/delivery/candidate/maintenance-candidate.test.ts`
- `tests/unit/delivery/candidate/remove-candidate.test.ts`
- `tests/unit/delivery/candidate/retry-candidate-cleanup.test.ts`
