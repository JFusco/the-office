---
pr: 'https://github.com/jfusco/the-office/pull/525'
issue: 'https://github.com/jfusco/the-office/issues/514'
issues: ['https://github.com/jfusco/the-office/issues/514']
topics: []
plans: []
draft: github-reconciliation
---

# PR #525: fix(release): recover a missing store or failed backup

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(release): recover a missing store or failed backup
- Merge remote-tracking branch 'origin/main' into codex/514-missing-store-backup

## Files

- `docs/office-process.md`
- `docs/overseer.md`
- `server/release/admission-snapshot.ts`
- `server/release/backup-stores.ts`
- `server/release/deploy-facts.ts`
- `server/release/deploy.ts`
- `server/release/rollback.ts`
- `server/release/snapshot-stores.ts`
- `server/release/store-fingerprint.ts`
- `tests/unit/release/admission-snapshot.test.ts`
- `tests/unit/release/backup-stores.test.ts`
- `tests/unit/release/deploy.test.ts`
- `tests/unit/release/rollback.test.ts`
- `tests/unit/release/snapshot-stores.test.ts`
- `tests/unit/release/store-fingerprint.test.ts`
