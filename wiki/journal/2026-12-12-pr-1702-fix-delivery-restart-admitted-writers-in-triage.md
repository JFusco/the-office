---
pr: 'https://github.com/jfusco/the-office/pull/1702'
issue: 'https://github.com/jfusco/the-office/issues/1688'
issues: ['https://github.com/jfusco/the-office/issues/1688']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1702: fix(delivery): restart admitted writers in triage

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): restart admitted writers in triage

## Files

- `docs/office-process.md`
- `server/delivery/attempts/restart-stopped-writers.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/pipeline/owner-merged-stopped.ts`
- `server/delivery/recovery/retire-external-delivery.ts`
- `tests/unit/delivery/attempts/restart-stopped-writers.test.ts`
- `tests/unit/delivery/pipeline/owner-merged-stopped.test.ts`
- `tests/unit/delivery/recovery/completed-pr-review.test.ts`
- `tests/unit/incidents/repair/writer-release-passes.test.ts`
