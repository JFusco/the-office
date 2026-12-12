---
pr: 'https://github.com/jfusco/the-office/pull/1747'
issue: 'https://github.com/jfusco/the-office/issues/1707'
issues: ['https://github.com/jfusco/the-office/issues/1707']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1747: feat(github): require the app for repair writes

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(github): require the app for repair writes

## Files

- `docs/office-process.md`
- `server/github/identity/app-only.ts`
- `server/github/identity/identity-runtime.ts`
- `server/github/identity/installation-token.ts`
- `server/github/identity/write-boundary.ts`
- `server/overlord/repair-action.ts`
- `server/overlord/repair-activation.ts`
- `server/overlord/repair-publisher.ts`
- `tests/unit/github/identity/app-only.test.ts`
- `tests/unit/github/identity/support/route-fixture.ts`
- `tests/unit/github/identity/write-boundary-claim.test.ts`
- `tests/unit/overlord/publisher-fixture.ts`
- `tests/unit/overlord/repair-action.test.ts`
- `tests/unit/overlord/repair-activation.test.ts`
- `tests/unit/overlord/repair-publisher.test.ts`
