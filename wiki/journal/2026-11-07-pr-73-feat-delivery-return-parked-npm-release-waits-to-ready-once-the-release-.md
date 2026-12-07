---
pr: 'https://github.com/jfusco/the-office/pull/73'
topics: []
plans: []
draft: github-reconciliation
---

# PR #73: feat(delivery): return parked npm release waits to Ready once the release ships

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(delivery): return parked npm release waits to Ready once the release ships

## Files

- `server/delivery/harness/resolution-guidance.ts`
- `server/delivery/parking/park.ts`
- `server/delivery/parking/release-unpark.ts`
- `server/delivery/parking/release-version.ts`
- `server/scheduling/assignment-poll.ts`
- `server/workers/agents.ts`
- `server/workers/release-wait-schema.ts`
- `src/shared.ts`
- `tests/unit/delivery/parking/release-unpark.test.ts`
- `tests/unit/delivery/parking/release-version.test.ts`
- `tests/unit/workers/release-wait-schema.test.ts`
