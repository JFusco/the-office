---
pr: 'https://github.com/jfusco/the-office/pull/311'
issue: 'https://github.com/jfusco/the-office/issues/309'
issues: ['https://github.com/jfusco/the-office/issues/309']
topics: []
plans: []
draft: github-reconciliation
---

# PR #311: fix(delivery): act again on a saved conflict review

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): act again on a saved conflict review

## Files

- `docs/office-process.md`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/dispatch-lead-assessment.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/recovery/redispatch-assessment.ts`
- `server/delivery/recovery/undispatched-assessment.ts`
- `server/scheduling/assignment-poll.ts`
- `src/shared.ts`
- `tests/unit/delivery/recovery/undispatched-assessment.test.ts`
