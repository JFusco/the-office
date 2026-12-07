---
pr: 'https://github.com/jfusco/the-office/pull/19'
topics: []
plans: []
draft: github-reconciliation
---

# PR #19: feat(brain): run Brain hands-off and let its daily capture supersede

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(brain): run Brain hands-off and let its daily capture supersede

## Files

- `server/delivery/harness/scope.ts`
- `server/delivery/publication/publish-pr.ts`
- `server/maintenance/brain/brain-maintenance.ts`
- `server/maintenance/checkpoint-retry.ts`
- `server/maintenance/superseded.ts`
- `server/maintenance/unverified-prior-runs.ts`
- `server/workers/worker-runtime.ts`
- `tests/fixtures/legacy-route.ts`
- `tests/unit/delivery/findings/advisory.test.ts`
- `tests/unit/delivery/harness/straggler-scope.test.ts`
- `tests/unit/delivery/intake/admission.test.ts`
- `tests/unit/delivery/pipeline/github-delivery.test.ts`
- `tests/unit/delivery/readiness/merge-resume-advisory.test.ts`
- `tests/unit/delivery/readiness/team-review.test.ts`
- `tests/unit/delivery/repairs/delivery-repairs.test.ts`
- `tests/unit/maintenance/superseded.test.ts`
- `tests/unit/maintenance/unverified-prior-runs.test.ts`
- `tests/unit/scheduling/coordination.test.ts`
