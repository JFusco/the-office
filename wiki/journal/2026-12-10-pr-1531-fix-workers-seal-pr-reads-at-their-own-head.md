---
pr: 'https://github.com/jfusco/the-office/pull/1531'
issue: 'https://github.com/jfusco/the-office/issues/1530'
issues: ['https://github.com/jfusco/the-office/issues/1530']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1531: fix(workers): seal pr reads at their own head

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(workers): seal pr reads at their own head

## Files

- `docs/office-process.md`
- `server/delivery/closeout/covered-alert/original-writer.ts`
- `server/workers/bound-checks.ts`
- `tests/unit/delivery/closeout/covered-alert/native-fixture.ts`
- `tests/unit/delivery/closeout/covered-alert/original-writer.test.ts`
- `tests/unit/workers/quota/sealed-evidence.test.ts`
- `tests/unit/workers/quota/writer-evidence-fixture.ts`
- `tests/unit/workers/quota/writer-proof.test.ts`
