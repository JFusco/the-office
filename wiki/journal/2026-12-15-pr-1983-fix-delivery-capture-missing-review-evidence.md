---
pr: 'https://github.com/jfusco/the-office/pull/1983'
issue: 'https://github.com/jfusco/the-office/issues/1981'
issues: ['https://github.com/jfusco/the-office/issues/1981']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1983: fix(delivery): capture missing review evidence

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): capture missing review evidence
- fix(delivery): retain directory repair evidence

## Files

- `docs/office-process.md`
- `server/delivery/pipeline/technical-review/artifacts.ts`
- `server/delivery/pipeline/technical-review/assignment.ts`
- `server/delivery/pipeline/technical-review/directory-evidence.ts`
- `server/delivery/pipeline/technical-review/frozen-handoff.ts`
- `server/delivery/pipeline/technical-review/issue-assignment.ts`
- `server/delivery/pipeline/technical-review/repair-evidence.ts`
- `server/delivery/pipeline/technical-review/run-review.ts`
- `server/delivery/pipeline/technical-review/writer-handoff.ts`
- `tests/unit/delivery/pipeline/directory-evidence.test.ts`
- `tests/unit/delivery/recovery/technical-review/reconcile.test.ts`
