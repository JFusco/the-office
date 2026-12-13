---
pr: 'https://github.com/jfusco/the-office/pull/1808'
issue: 'https://github.com/jfusco/the-office/issues/1801'
issues: ['https://github.com/jfusco/the-office/issues/1801']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1808: perf(delivery): read alert list at most every 15 min

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- perf(delivery): read alert list at most every 15 min

## Files

- `docs/office-process.md`
- `server/delivery/intake/dependabot/alert-scan-interval.ts`
- `server/delivery/intake/dependabot/track-alerts.ts`
- `tests/unit/delivery/intake/dependabot/alert-scan-interval.test.ts`
- `tests/unit/delivery/intake/dependabot/track-alerts.test.ts`
