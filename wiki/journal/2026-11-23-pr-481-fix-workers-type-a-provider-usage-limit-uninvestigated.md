---
pr: 'https://github.com/jfusco/the-office/pull/481'
issue: 'https://github.com/jfusco/the-office/issues/479'
issues: ['https://github.com/jfusco/the-office/issues/479']
topics: []
plans: []
draft: github-reconciliation
---

# PR #481: fix(workers): type a provider usage limit, uninvestigated

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): type a provider usage limit, uninvestigated
- fix(workers): keep the process module under its cap
- fix(workers): read a same-day reset; cover the runner

## Files

- `docs/office-process.md`
- `server/it/investigations/candidates.ts`
- `server/workers/exit-failure.ts`
- `server/workers/process.ts`
- `server/workers/provider-limit.ts`
- `server/workers/record-failure.ts`
- `src/contracts/work.ts`
- `tests/unit/it/investigations/candidates.test.ts`
- `tests/unit/workers/provider-limit.test.ts`
- `tests/unit/workers/record-failure.test.ts`
