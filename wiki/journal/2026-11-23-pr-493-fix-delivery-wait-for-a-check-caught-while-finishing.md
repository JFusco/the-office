---
pr: 'https://github.com/jfusco/the-office/pull/493'
issue: 'https://github.com/jfusco/the-office/issues/492'
issues: ['https://github.com/jfusco/the-office/issues/492']
topics: []
plans: []
draft: github-reconciliation
---

# PR #493: fix(delivery): wait for a check caught while finishing

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): wait for a check caught while finishing
- fix(delivery): wait only when nothing else has failed
- fix(delivery): a finishing check is its own error
- fix(delivery): label a finishing read only at merge
- test(delivery): pin the merge-stage wait label
- Merge remote-tracking branch 'origin/main' into codex/492-check-still-running

## Files

- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/readiness/check-job-agreement.ts`
- `server/delivery/readiness/github-check-selection.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
- `tests/unit/delivery/readiness/check-job-agreement.test.ts`
- `tests/unit/delivery/readiness/github-check-selection.test.ts`
