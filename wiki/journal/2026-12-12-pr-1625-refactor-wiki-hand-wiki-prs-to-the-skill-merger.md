---
pr: 'https://github.com/jfusco/the-office/pull/1625'
issue: 'https://github.com/jfusco/the-office/issues/1619'
issues: ['https://github.com/jfusco/the-office/issues/1619']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1625: refactor(wiki): hand wiki PRs to the skill merger

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(wiki): hand wiki PRs to the skill merger

## Files

- `.github/workflows/wiki-sync-merge.yml`
- `AGENTS.md`
- `docs/office-process.md`
- `docs/wiki-sync-adoption.md`
- `scripts/ci/merge-wiki-sync.cjs`
- `scripts/ci/wiki-sync-pr.cjs`
- `scripts/wiki/graph/data/graph.json`
- `scripts/wiki/merge-wiki-sync.cjs`
- `scripts/wiki/pre-commit.cjs`
- `server/delivery/closeout/superseded-wiki-pr.ts`
- `server/delivery/closeout/wiki-containment.ts`
- `server/delivery/closeout/wiki-inventory-claim.ts`
- `server/delivery/intake/dependabot/qualify.ts`
- `server/delivery/intake/dependabot/tracking-issue.ts`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/intake/dependency-bots/auto-adopt.ts`
- `server/delivery/intake/dependency-bots/effective-auto-adopt.ts`
- `server/delivery/intake/dependency-bots/refusal-memo.ts`
- `server/delivery/intake/dependency-bots/wiki-sync.ts`
- `server/delivery/pipeline/github-delivery.ts`
