---
pr: 'https://github.com/jfusco/the-office/pull/1781'
issue: 'https://github.com/jfusco/the-office/issues/1760'
issues: ['https://github.com/jfusco/the-office/issues/1760']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1781: feat(release): stage approved backup rotation

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(release): stage approved backup rotation
- fix(release): include controller identity validation
- fix(release): recheck staged backups before removal

## Files

- `docs/backup-retention.md`
- `server/cli.ts`
- `server/release/retention/approved-targets.ts`
- `server/release/retention/preview.ts`
- `server/release/retention/remove-staged.ts`
- `server/release/retention/review.ts`
- `server/release/retention/rotate.ts`
- `server/release/retention/rotation-command.ts`
- `server/release/retention/rotation-lock.ts`
- `server/release/retention/rotation-receipt.ts`
- `tests/unit/release/retention/remove-staged.test.ts`
- `tests/unit/release/retention/rotate.test.ts`
- `tests/unit/release/retention/rotation-command.test.ts`
- `tests/unit/release/retention/rotation-lock.test.ts`
- `tests/unit/release/retention/rotation-receipt.test.ts`
