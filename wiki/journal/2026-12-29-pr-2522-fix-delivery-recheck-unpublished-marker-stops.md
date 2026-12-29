---
pr: 'https://github.com/jfusco/the-office/pull/2522'
issue: 'https://github.com/jfusco/the-office/issues/2514'
issues: ['https://github.com/jfusco/the-office/issues/2514']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2522: fix(delivery): recheck unpublished marker stops

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): recheck unpublished marker stops

## Files

- `server/delivery/pipeline/approach.ts`
- `server/delivery/pipeline/technical-review/assignment.ts`
- `server/delivery/recovery/marker/original.ts`
- `server/delivery/recovery/marker/receipt.ts`
- `server/delivery/recovery/marker/recheck.ts`
- `server/office/http/commands.ts`
- `server/scheduling/requests.ts`
- `server/workers/worker-runtime.ts`
- `src/contracts/work.ts`
- `tests/unit/delivery/pipeline/technical-review/run-review.test.ts`
- `tests/unit/delivery/recovery/marker/recheck.test.ts`
- `wiki/guides/office-process.md`
