---
pr: 'https://github.com/jfusco/the-office/pull/337'
issue: 'https://github.com/jfusco/the-office/issues/336'
issues: ['https://github.com/jfusco/the-office/issues/336']
topics: []
plans: []
draft: github-reconciliation
---

# PR #337: feat(store): archive history out of live state

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(store): archive history out of live state
- fix(store): make the history archive safe to retry

## Files

- `README.md`
- `server/cec/azure.ts`
- `server/it/it-report.ts`
- `server/it/report-retention.ts`
- `server/store/history-archive.ts`
- `server/time/ci-history-retention.ts`
- `tests/unit/it/report-retention.test.ts`
- `tests/unit/store/history-archive.test.ts`
- `tests/unit/time/ci-history-retention.test.ts`
