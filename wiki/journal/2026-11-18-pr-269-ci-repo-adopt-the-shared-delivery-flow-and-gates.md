---
pr: 'https://github.com/jfusco/the-office/pull/269'
issue: 'https://github.com/jfusco/the-office/issues/268'
issues: ['https://github.com/jfusco/the-office/issues/268']
topics: []
plans: []
draft: github-reconciliation
---

# PR #269: ci(repo): adopt the shared delivery flow and gates

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- ci(repo): adopt the shared delivery flow and gates
- ci(repo): gate prompt markdown and test merges

## Files

- `.github/pull_request_template.md`
- `.github/workflows/commitlint.yml`
- `.github/workflows/quality.yml`
- `.husky/commit-msg`
- `.husky/pre-push`
- `AGENTS.md`
- `commitlint.config.cjs`
- `package.json`
- `pnpm-lock.yaml`
- `scripts/validate_pr_body.cjs`
- `tests/unit/tooling/validate-pr-body.test.ts`
