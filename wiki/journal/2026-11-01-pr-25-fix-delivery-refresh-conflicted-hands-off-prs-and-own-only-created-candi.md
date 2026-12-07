---
pr: 'https://github.com/jfusco/the-office/pull/25'
topics: []
plans: []
draft: github-reconciliation
---

# PR #25: fix(delivery): refresh conflicted hands-off PRs and own only created candidates

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): refresh conflicted hands-off PRs and own only created candidates

## Files

- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/harness/stage-instructions.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/recovery/preparation/post-conflict-preparation.ts`
- `server/delivery/repairs/refresh-conflicted.ts`
- `tests/unit/delivery/candidate/remove-candidate.test.ts`
- `tests/unit/delivery/pipeline/observe-prs.test.ts`
- `tests/unit/delivery/repairs/refresh-conflicted.test.ts`
- `tests/unit/delivery/support/fake-github.ts`
