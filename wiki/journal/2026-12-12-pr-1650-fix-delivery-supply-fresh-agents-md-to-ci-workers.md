---
pr: 'https://github.com/jfusco/the-office/pull/1650'
issue: 'https://github.com/jfusco/the-office/issues/1573'
issues: ['https://github.com/jfusco/the-office/issues/1573']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1650: fix(delivery): supply fresh AGENTS.md to CI workers

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): supply fresh AGENTS.md to CI workers
- Merge remote-tracking branch 'origin/main' into codex/1573-ci-fresh-instructions

## Files

- `server/delivery/repairs/ci-guard.ts`
- `server/delivery/repairs/ci-instructions.ts`
- `server/delivery/repairs/queue-repairs.ts`
- `server/delivery/repairs/reconcile-ci-diagnosis.ts`
- `server/delivery/repairs/run-ci-repair.ts`
- `tests/fixtures/ci-repair.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
- `tests/unit/delivery/repairs/ci-instructions.test.ts`
- `tests/unit/delivery/repairs/reconcile-ci-diagnosis.test.ts`
- `tests/unit/delivery/repairs/run-ci-repair.test.ts`
- `tests/unit/delivery/repairs/workflow-log/capture.test.ts`
- `tests/unit/delivery/repairs/workflow-log/fixture.ts`
