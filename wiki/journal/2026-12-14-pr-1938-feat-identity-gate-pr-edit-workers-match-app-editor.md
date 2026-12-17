---
pr: 'https://github.com/jfusco/the-office/pull/1938'
issue: 'https://github.com/jfusco/the-office/issues/1937'
issues: ['https://github.com/jfusco/the-office/issues/1937']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1938: feat(identity): gate pr-edit workers, match App editor

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(identity): gate pr-edit workers, match App editor

## Files

- `docs/office-process.md`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/publication/attested-description-history.ts`
- `server/delivery/publication/bot-editor.ts`
- `server/delivery/publication/compare-patch-history.ts`
- `server/delivery/publication/publish-metadata.ts`
- `server/github/identity/route-activation.ts`
- `server/github/identity/worker-drain.ts`
- `server/github/identity/worker-gate.ts`
- `server/github/identity/write-inventory.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
- `tests/unit/delivery/publication/attested-description-history.test.ts`
- `tests/unit/delivery/publication/bot-editor.test.ts`
- `tests/unit/github/identity/worker-gate.test.ts`
- `tests/unit/github/identity/write-inventory.test.ts`
