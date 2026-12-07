---
pr: 'https://github.com/jfusco/the-office/pull/456'
issue: 'https://github.com/jfusco/the-office/issues/455'
issues: ['https://github.com/jfusco/the-office/issues/455']
topics: []
plans: []
draft: github-reconciliation
---

# PR #456: refactor(store): give the saved state one reader

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(store): give the saved state one reader
- refactor(store): split the saved-state test fixtures

## Files

- `server/store/read-saved-state.ts`
- `server/store/saved-state.ts`
- `server/store/state-parts.ts`
- `tests/unit/delivery/pipeline/approach.test.ts`
- `tests/unit/delivery/recovery/board-preflight.test.ts`
- `tests/unit/delivery/recovery/implementation/implementation-recovery.test.ts`
- `tests/unit/delivery/recovery/stopped-base-original.test.ts`
- `tests/unit/delivery/recovery/stopped-base-update.test.ts`
- `tests/unit/delivery/recovery/validation/validation-readback.test.ts`
- `tests/unit/features/commands.test.ts`
- `tests/unit/features/publication.test.ts`
- `tests/unit/features/reader-attempts.test.ts`
- `tests/unit/knowledge/unblock-brief.test.ts`
- `tests/unit/store/admission-journal.test.ts`
- `tests/unit/store/persistence.test.ts`
- `tests/unit/store/read-saved-state.test.ts`
- `tests/unit/store/restore-state.test.ts`
- `tests/unit/store/saved-fingerprint-fixture.test.ts`
- `tests/unit/store/saved-fingerprint-fixture.ts`
- `tests/unit/store/saved-state-fixture.test.ts`
