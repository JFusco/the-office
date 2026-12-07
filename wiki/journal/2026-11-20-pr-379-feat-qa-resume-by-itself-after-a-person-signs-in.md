---
pr: 'https://github.com/jfusco/the-office/pull/379'
issue: 'https://github.com/jfusco/the-office/issues/378'
issues: ['https://github.com/jfusco/the-office/issues/378']
topics: []
plans: []
draft: github-reconciliation
---

# PR #379: feat(qa): resume by itself after a person signs in

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(qa): resume by itself after a person signs in
- fix(qa): bound the sign-in watcher after review

## Files

- `docs/office-process.md`
- `server/cec/qa/resume-after-sign-in.ts`
- `server/delivery/parking/release-unpark.ts`
- `server/delivery/parking/return-to-pickup.ts`
- `server/delivery/parking/sign-in-unpark.ts`
- `server/qa/assignment.ts`
- `server/qa/browser-pages.ts`
- `server/qa/sign-in-observed.ts`
- `server/qa/sign-in-wait.ts`
- `server/scheduling/assignment-poll.ts`
- `server/scheduling/provider-observation.ts`
- `src/shared.ts`
- `tests/fixtures/cec-prompts.golden.json`
- `tests/unit/cec/qa/resume-after-sign-in.test.ts`
- `tests/unit/delivery/parking/return-to-pickup.test.ts`
- `tests/unit/delivery/parking/sign-in-unpark.test.ts`
- `tests/unit/qa/browser-pages.test.ts`
- `tests/unit/qa/sign-in-observed.test.ts`
- `tests/unit/qa/sign-in-wait.test.ts`
