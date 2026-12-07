---
pr: 'https://github.com/jfusco/the-office/pull/31'
topics: []
plans: []
draft: github-reconciliation
---

# PR #31: fix(delivery): reconcile native Brain work and adopt pin-courier PRs

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): reconcile native work and adopt pin-courier PRs
- fix(intake): hand owned tracking issues to review

## Files

- `server/conversations/observe-github-merges.ts`
- `server/conversations/outbox.ts`
- `server/delivery/intake/admission.ts`
- `server/delivery/intake/dependabot/adopt.ts`
- `server/delivery/intake/dependabot/link-pr.ts`
- `server/delivery/intake/dependabot/qualify.ts`
- `server/delivery/intake/dependabot/review-guidance.ts`
- `server/delivery/intake/dependabot/tracking-issue.ts`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/intake/dependency-bots/pin-courier.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/recovery/retire-unstarted-delivery.ts`
- `server/maintenance/brain/brain-maintenance.ts`
- `server/scheduling/assignment-poll.ts`
- `src/shared.ts`
- `tests/unit/conversations/observe-github-merges.test.ts`
- `tests/unit/delivery/intake/dependency-bots/pin-courier.test.ts`
- `tests/unit/delivery/recovery/retire-unstarted-delivery.test.ts`
