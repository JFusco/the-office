---
pr: 'https://github.com/jfusco/the-office/pull/328'
issue: 'https://github.com/jfusco/the-office/issues/324'
issues:
  [
    'https://github.com/jfusco/the-office/issues/324',
    'https://github.com/jfusco/the-office/issues/326',
  ]
topics: []
plans: []
draft: github-reconciliation
---

# PR #328: fix(delivery): keep conflict repairs on harness delivery

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): keep conflict repairs on harness delivery
- fix(delivery): keep an adopted conflict step legacy

## Files

- `docs/office-process.md`
- `server/delivery/harness/scope.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/stage-prompts.ts`
- `server/delivery/repairs/refresh-conflicted.ts`
- `tests/unit/delivery/harness/scope.test.ts`
- `tests/unit/delivery/recovery/preparation/preparation-readback.test.ts`
- `tests/unit/delivery/repairs/refresh-conflicted.test.ts`
