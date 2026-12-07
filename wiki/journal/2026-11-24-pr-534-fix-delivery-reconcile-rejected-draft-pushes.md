---
pr: 'https://github.com/jfusco/the-office/pull/534'
issue: 'https://github.com/jfusco/the-office/issues/529'
issues: ['https://github.com/jfusco/the-office/issues/529']
topics: []
plans: []
draft: github-reconciliation
---

# PR #534: fix(delivery): reconcile rejected draft pushes

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): reconcile rejected draft pushes
- fix(delivery): bind retirement to verified push

## Files

- `docs/office-process.md`
- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/parking/retire-backlogged.ts`
- `server/delivery/publication/pre-push-boundary.ts`
- `server/delivery/publication/rejected-draft-push.ts`
- `server/delivery/publication/settled-push-boundary.ts`
- `server/store/effects.ts`
- `tests/unit/delivery/publication/record-push.test.ts`
