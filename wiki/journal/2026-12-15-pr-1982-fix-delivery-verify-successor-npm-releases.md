---
pr: 'https://github.com/jfusco/the-office/pull/1982'
issue: 'https://github.com/jfusco/the-office/issues/1979'
issues: ['https://github.com/jfusco/the-office/issues/1979']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1982: fix(delivery): verify successor npm releases

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): verify successor npm releases
- test(delivery): cover publisher recovery closeout
- chore(delivery): combine recovery field inventory
- chore(delivery): sync publisher recovery with main

## Files

- `docs/office-process.md`
- `package.json`
- `pnpm-lock.yaml`
- `server/delivery/closeout/closeout.ts`
- `server/delivery/closeout/successor-publication/github-proof.ts`
- `server/delivery/closeout/successor-publication/npm-proof.ts`
- `server/delivery/closeout/successor-publication/recover.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/repairs/queue-repairs.ts`
- `server/delivery/repairs/reconcile-ci-diagnosis.ts`
- `server/office/http/commands.ts`
- `src/contracts/publisher-recovery.ts`
- `src/shared.ts`
- `tests/unit/delivery/closeout/successor-publication/github-proof.test.ts`
- `tests/unit/delivery/closeout/successor-publication/npm-proof.test.ts`
- `tests/unit/delivery/closeout/successor-publication/recover.test.ts`
- `tests/unit/delivery/repairs/reconcile-ci-diagnosis.test.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
