---
pr: 'https://github.com/jfusco/the-office/pull/1547'
issue: 'https://github.com/jfusco/the-office/issues/1501'
issues: ['https://github.com/jfusco/the-office/issues/1501']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1547: fix(delivery): name unresolved recovered findings

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): name unresolved recovered findings
- fix(delivery): name retained IDs at every stop

## Files

- `docs/office-process.md`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/delivery-task.ts`
- `server/delivery/pipeline/prompts/recovered-findings.ts`
- `server/delivery/recovery/implementation/implementation-recovery.ts`
- `server/delivery/recovery/implementation/recovered-finding-gaps.ts`
- `tests/unit/delivery/pipeline/prompts/recovered-findings.test.ts`
- `tests/unit/delivery/recovery/implementation/recovered-finding-gaps.test.ts`
