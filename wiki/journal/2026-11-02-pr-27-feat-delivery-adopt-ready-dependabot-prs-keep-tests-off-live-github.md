---
pr: 'https://github.com/jfusco/the-office/pull/27'
topics: []
plans: []
draft: github-reconciliation
---

# PR #27: feat(delivery): adopt Ready Dependabot PRs; keep tests off live GitHub

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(delivery): adopt Ready Dependabot PRs; keep tests off live GitHub

## Files

- `server/conversations/outbox.ts`
- `server/delivery/candidate/interrupted-removal.ts`
- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/harness/effect.ts`
- `server/delivery/harness/read-retry.ts`
- `server/delivery/intake/admission.ts`
- `server/delivery/intake/dependabot/adopt.ts`
- `server/delivery/intake/dependabot/link-pr.ts`
- `server/delivery/intake/dependabot/qualify.ts`
- `server/delivery/intake/dependabot/review-guidance.ts`
- `server/delivery/intake/dependabot/tracking-issue.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/scheduling/assignment-poll.ts`
- `server/workers/process.ts`
- `src/shared.ts`
- `tests/unit/delivery/candidate/interrupted-removal.test.ts`
- `tests/unit/delivery/candidate/remove-candidate.test.ts`
- `tests/unit/delivery/intake/dependabot/adopt.test.ts`
- `tests/unit/delivery/intake/poll.test.ts`
- `tests/unit/delivery/support/fake-github.ts`
