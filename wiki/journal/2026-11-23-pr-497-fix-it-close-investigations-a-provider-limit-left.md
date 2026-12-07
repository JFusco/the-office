---
pr: 'https://github.com/jfusco/the-office/pull/497'
issue: 'https://github.com/jfusco/the-office/issues/496'
issues: ['https://github.com/jfusco/the-office/issues/496']
topics: []
plans: []
draft: github-reconciliation
---

# PR #497: fix(it): close investigations a provider limit left

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(it): close investigations a provider limit left
- test(it): save the investigation under its ledger id
- docs(it): name the provider-limit closure
- fix(it): queue no lesson for a provider recovery
- Merge remote-tracking branch 'origin/main' into codex/496-limit-investigations

## Files

- `docs/office-process.md`
- `server/it/investigations/ledger.ts`
- `server/it/investigations/provider-limit-resolution.ts`
- `server/knowledge/blocker-followups.ts`
- `server/knowledge/drop-pending-lessons.ts`
- `tests/unit/it/investigations/provider-limit-resolution.test.ts`
- `tests/unit/knowledge/drop-pending-lessons.test.ts`
