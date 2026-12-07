---
pr: 'https://github.com/jfusco/the-office/pull/314'
issue: 'https://github.com/jfusco/the-office/issues/312'
issues: ['https://github.com/jfusco/the-office/issues/312']
topics: []
plans: []
draft: github-reconciliation
---

# PR #314: fix(delivery): keep a review's advisory out of QA

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): keep a review's advisory out of QA

## Files

- `docs/office-process.md`
- `server/delivery/findings/review-advisories.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/recovery/reaccept-qa-result.ts`
- `server/delivery/recovery/refused-qa-result.ts`
- `server/qa/report-evidence.ts`
- `server/scheduling/assignment-poll.ts`
- `src/shared.ts`
- `tests/unit/delivery/findings/review-advisories.test.ts`
- `tests/unit/delivery/recovery/reaccept-qa-result.test.ts`
- `tests/unit/delivery/recovery/refused-qa-result.test.ts`
- `tests/unit/delivery/support/refused-qa.ts`
- `tests/unit/qa/report-evidence.test.ts`
