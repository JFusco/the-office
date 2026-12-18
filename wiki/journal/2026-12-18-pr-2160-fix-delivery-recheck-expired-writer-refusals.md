---
pr: 'https://github.com/jfusco/the-office/pull/2160'
issue: 'https://github.com/jfusco/the-office/issues/2157'
issues: ['https://github.com/jfusco/the-office/issues/2157']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2160: fix(delivery): recheck expired writer refusals

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): recheck expired writer refusals

## Files

- `docs/office-process.md`
- `server/delivery/attempts/quota/expired-refusal.ts`
- `server/delivery/attempts/quota/operator-restart.ts`
- `server/delivery/attempts/quota/original.ts`
- `server/delivery/attempts/quota/unreplayable.ts`
- `server/office/http/commands.ts`
- `server/workers/quota/refusal.ts`
- `src/contracts/writer-restart.ts`
- `tests/unit/delivery/attempts/quota/expired-refusal.test.ts`
- `tests/unit/delivery/attempts/quota/expired-writer.ts`
- `tests/unit/delivery/attempts/quota/operator-restart.test.ts`
