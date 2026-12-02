---
pr: 'https://github.com/jfusco/the-office/pull/1022'
issue: 'https://github.com/jfusco/the-office/issues/1021'
issues: ['https://github.com/jfusco/the-office/issues/1021']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1022: perf(test): speed up unit test feedback

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- perf(test): speed up unit test feedback
- Merge branch 'main' into codex/1021-unit-test-feedback
- test(startup): reserve an exclusive worker

## Files

- `.github/workflows/quality.yml`
- `.github/workflows/unit-feedback.yml`
- `README.md`
- `package.json`
- `scripts/ci/unit-test-scope.mjs`
- `tests/unit/tooling/unit-test-scope.test.ts`
- `vitest.config.ts`
