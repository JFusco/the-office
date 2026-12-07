---
pr: 'https://github.com/jfusco/the-office/pull/282'
issue: 'https://github.com/jfusco/the-office/issues/279'
issues: ['https://github.com/jfusco/the-office/issues/279']
topics: []
plans: []
draft: github-reconciliation
---

# PR #282: fix(cec): route a moved draft-PR head to repair

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): route a moved draft-PR head to repair

## Files

- `docs/office-process.md`
- `server/cec/confirm-moved-head.ts`
- `server/cec/draft-pr-moved-head.ts`
- `server/cec/moved-head-note.ts`
- `server/cec/pilot-delivery.ts`
- `server/cec/prompts/cec.ts`
- `server/cec/resume-moved-head.ts`
- `server/cec/ticket-stage-runner.ts`
- `src/shared.ts`
- `tests/unit/cec/confirm-moved-head.test.ts`
- `tests/unit/cec/draft-pr-moved-head.test.ts`
- `tests/unit/cec/moved-head-fixtures.ts`
- `tests/unit/cec/moved-head-note.test.ts`
- `tests/unit/cec/resume-moved-head.test.ts`
