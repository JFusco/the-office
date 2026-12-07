---
pr: 'https://github.com/jfusco/the-office/pull/335'
issue: 'https://github.com/jfusco/the-office/issues/334'
issues: ['https://github.com/jfusco/the-office/issues/334']
topics: []
plans: []
draft: github-reconciliation
---

# PR #335: fix(cec): read the intake list in the harness

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): read the intake list in the harness
- fix(cec): keep pickup order and guard the list end

## Files

- `docs/office-process.md`
- `server/cec/intake-enumeration.ts`
- `server/cec/mailbox.ts`
- `server/cec/prompts/cec-reads.ts`
- `tests/fixtures/cec-prompts.golden.json`
- `tests/unit/cec/intake-enumeration.test.ts`
- `tests/unit/cec/mailbox-list-intake.test.ts`
