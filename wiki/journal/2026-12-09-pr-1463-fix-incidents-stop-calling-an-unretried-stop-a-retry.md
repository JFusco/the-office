---
pr: 'https://github.com/jfusco/the-office/pull/1463'
issue: 'https://github.com/jfusco/the-office/issues/1458'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1458',
    'https://github.com/jfusco/the-office/issues/1513',
  ]
topics: []
plans: []
draft: github-reconciliation
---

# PR #1463: fix(incidents): stop calling an unretried stop a retry

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(incidents): stop calling an unretried stop a retry

## Files

- `server/incidents/expected-block.ts`
- `server/incidents/sources/stopped-record.ts`
- `tests/unit/incidents/expected-block.test.ts`
- `tests/unit/incidents/sources/delivery-retry-wait.test.ts`
