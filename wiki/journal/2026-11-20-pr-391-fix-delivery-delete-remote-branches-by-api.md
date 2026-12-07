---
pr: 'https://github.com/jfusco/the-office/pull/391'
issue: 'https://github.com/jfusco/the-office/issues/390'
issues: ['https://github.com/jfusco/the-office/issues/390']
topics: []
plans: []
draft: github-reconciliation
---

# PR #391: fix(delivery): delete remote branches by API

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): delete remote branches by API
- fix(delivery): guard the branch name in the delete

## Files

- `AGENTS.md`
- `docs/office-process.md`
- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/harness/effect.ts`
- `server/delivery/harness/resend-not-landed.ts`
- `server/store/effects.ts`
- `src/contracts/work.ts`
- `tests/unit/delivery/candidate/remove-candidate.test.ts`
- `tests/unit/delivery/candidate/retry-candidate-cleanup.test.ts`
- `tests/unit/delivery/harness/effect.test.ts`
- `tests/unit/delivery/pipeline/golden-path.test.ts`
- `tests/unit/delivery/support/fake-github.ts`
