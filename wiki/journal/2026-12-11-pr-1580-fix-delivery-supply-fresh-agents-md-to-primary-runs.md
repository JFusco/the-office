---
pr: 'https://github.com/jfusco/the-office/pull/1580'
issue: 'https://github.com/jfusco/the-office/issues/1568'
issues: ['https://github.com/jfusco/the-office/issues/1568']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1580: fix(delivery): supply fresh AGENTS.md to primary runs

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): supply fresh AGENTS.md to primary runs
- test(delivery): answer AGENTS.md reads in fixtures

## Files

- `server/delivery/candidate/create-candidate.ts`
- `server/delivery/pipeline/delivery-task.ts`
- `server/delivery/pipeline/fresh-instructions.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/stage-prompts.ts`
- `server/office/projects.ts`
- `server/workers/worker-runtime.ts`
- `tests/fixtures/ci-repair.ts`
- `tests/unit/delivery/pipeline/fresh-instructions.test.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
- `tests/unit/delivery/recovery/implementation/discovery-recovery.test.ts`
- `tests/unit/delivery/recovery/implementation/implementation-recovery.test.ts`
- `tests/unit/delivery/recovery/implementation/saved-prerequisite-fixture.ts`
- `tests/unit/delivery/recovery/implementation/saved-prerequisite-handoff.test.ts`
- `tests/unit/delivery/support/fake-github.ts`
- `tests/unit/delivery/support/instruction-reads.ts`
- `tests/unit/scheduling/coordination.test.ts`
