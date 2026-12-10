---
pr: 'https://github.com/jfusco/the-office/pull/1548'
issue: 'https://github.com/jfusco/the-office/issues/1538'
issues: ['https://github.com/jfusco/the-office/issues/1538']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1548: refactor(delivery): remove pinned writer routes

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(delivery): remove pinned writer routes

## Files

- `docs/office-process.md`
- `office-config.example.json`
- `server/delivery/attempts/bound-result.ts`
- `server/delivery/attempts/quota/reconcile.ts`
- `server/delivery/attempts/writer-recovery-view.ts`
- `server/delivery/publication/pr-body.ts`
- `server/delivery/publication/quota-proposal.ts`
- `server/delivery/recovery/implementation/continuation-evidence.ts`
- `server/office/local-config.ts`
- `server/workers/bound-writer-proof.ts`
- `server/workers/bound-writer.ts`
- `server/workers/failed-codex-turn.ts`
- `server/workers/quota/routing.ts`
- `server/workers/worker-runtime.ts`
- `server/workers/writer-route-config.ts`
- `tests/unit/delivery/attempts/bound-result.test.ts`
- `tests/unit/delivery/publication/quota-proposal.test.ts`
- `tests/unit/office/delivery-concurrency-config.test.ts`
- `tests/unit/tooling/ticket-identity-pins.json`
- `tests/unit/workers/bound-writer/accessibility.test.ts`
