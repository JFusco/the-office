---
pr: 'https://github.com/jfusco/the-office/pull/1840'
issue: 'https://github.com/jfusco/the-office/issues/1832'
issues: ['https://github.com/jfusco/the-office/issues/1832']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1840: feat(overlord): verify repair reviews and CI

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(overlord): verify repair reviews and CI

## Files

- `.github/workflows/quality.yml`
- `docs/office-process.md`
- `docs/overlord-repair.md`
- `scripts/ci/reuse-quality.mjs`
- `server/overlord/authorize-repair.ts`
- `server/overlord/branch-checklist.ts`
- `server/overlord/branch-quality.ts`
- `server/overlord/follow-action.ts`
- `server/overlord/follow-inspect.ts`
- `server/overlord/follow-operations.ts`
- `server/overlord/follow-policy.ts`
- `server/overlord/follow-wake.ts`
- `server/overlord/follow-worker.ts`
- `server/overlord/repair-pair.ts`
- `server/overlord/repair-session-sandbox.ts`
- `server/overlord/repair-session.ts`
- `server/telemetry/repair-routes.ts`
- `server/workers/quota/repair-selection.ts`
- `tests/unit/overlord/branch-quality-fixture.ts`
- `tests/unit/overlord/branch-quality.test.ts`
