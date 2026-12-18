---
pr: 'https://github.com/jfusco/the-office/pull/2161'
issue: 'https://github.com/jfusco/the-office/issues/2158'
issues: ['https://github.com/jfusco/the-office/issues/2158']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2161: fix(delivery): verify a missed card move

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): verify a missed card move

## Files

- `docs/office-process.md`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/readiness/automation-effects.ts`
- `server/delivery/readiness/github-readiness.ts`
- `server/delivery/recovery/board-preflight-result.ts`
- `server/delivery/recovery/board-preflight-resume.ts`
- `server/delivery/recovery/board-preflight.ts`
- `server/delivery/recovery/missed-board-history.ts`
- `server/delivery/recovery/missed-board-preflight.ts`
- `server/delivery/recovery/missed-board-settlement.ts`
- `server/delivery/stopped-card/schedule.ts`
- `server/office/http/commands.ts`
- `server/scheduling/missed-board-request.ts`
- `src/contracts/base-board-preflight.ts`
- `src/contracts/work.ts`
- `tests/unit/delivery/readiness/missed-board-merge.test.ts`
- `tests/unit/delivery/recovery/missed-board-preflight.test.ts`
- `tests/unit/delivery/support/later-board-preflight.ts`
- `tests/unit/delivery/support/missed-board.ts`
