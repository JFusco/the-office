---
pr: 'https://github.com/jfusco/the-office/pull/440'
issue: 'https://github.com/jfusco/the-office/issues/438'
issues: ['https://github.com/jfusco/the-office/issues/438']
topics: []
plans: []
draft: github-reconciliation
---

# PR #440: feat(scheduling): time each timer step on health

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(scheduling): time each timer step on health
- fix(scheduling): time every step and the loop

## Files

- `server/index.ts`
- `server/office/http/api-routes.ts`
- `server/office/http/context.ts`
- `server/office/loop-delay.ts`
- `server/office/service-ticks.ts`
- `server/scheduling/offices.ts`
- `server/scheduling/step-timings.ts`
- `tests/unit/office/loop-delay.test.ts`
- `tests/unit/office/runtime-startup.test.ts`
- `tests/unit/scheduling/fenced-offices.test.ts`
- `tests/unit/scheduling/step-timings.test.ts`
