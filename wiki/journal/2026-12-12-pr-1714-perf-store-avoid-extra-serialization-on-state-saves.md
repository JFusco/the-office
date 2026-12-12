---
pr: 'https://github.com/jfusco/the-office/pull/1714'
issue: 'https://github.com/jfusco/the-office/issues/1699'
issues: ['https://github.com/jfusco/the-office/issues/1699']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1714: perf(store): avoid extra serialization on state saves

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- perf(store): avoid extra serialization on state saves

## Files

- `docs/state-save-profile.md`
- `server/store/redact-entries.ts`
- `server/store/state-parts.ts`
- `tests/unit/store/redact-entries.test.ts`
- `tests/unit/store/state-parts-entry-redaction.test.ts`
- `tests/unit/store/store-save-timings.test.ts`
