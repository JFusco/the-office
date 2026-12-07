---
pr: 'https://github.com/jfusco/the-office/pull/174'
topics: []
plans: []
draft: github-reconciliation
---

# PR #174: fix(it): launch Codex workers without the notify hook and settle the investigations it caused

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(it): launch Codex workers without the notify hook and settle the investigations it caused
- fix(it): require helper-only exit and term snapshots and every delivery proven

## Files

- `server/it/investigations/ledger.ts`
- `server/it/investigations/notify-helper-survivor.ts`
- `server/it/investigations/retried-read.ts`
- `server/workers/codex-notify.ts`
- `server/workers/worker-runtime.ts`
- `tests/unit/it/investigations/notify-helper-survivor.test.ts`
- `tests/unit/it/investigations/retried-read.test.ts`
- `tests/unit/workers/codex-notify.test.ts`
