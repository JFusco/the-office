---
pr: 'https://github.com/jfusco/the-office/pull/474'
issue: 'https://github.com/jfusco/the-office/issues/473'
issues: ['https://github.com/jfusco/the-office/issues/473']
topics: []
plans: []
draft: github-reconciliation
---

# PR #474: perf(store): redact only a large key's changed entries

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- perf(store): redact only a large key's changed entries
- fix(store): redact whole an object with its own toJSON

## Files

- `server/store/redact-entries.ts`
- `server/store/state-parts.ts`
- `tests/unit/store/redact-entries.test.ts`
- `tests/unit/store/state-parts-entry-redaction.test.ts`
