---
pr: 'https://github.com/jfusco/the-office/pull/2046'
issue: 'https://github.com/jfusco/the-office/issues/2035'
issues: ['https://github.com/jfusco/the-office/issues/2035']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2046: fix(delivery): verify corrected PR metadata

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): verify corrected PR metadata

## Files

- `docs/office-process.md`
- `server/delivery/pipeline/stage-prompts.ts`
- `server/delivery/publication/corrected-metadata.ts`
- `server/delivery/publication/metadata-context.ts`
- `server/delivery/publication/metadata-review.ts`
- `server/delivery/publication/prepare-stage.ts`
- `server/delivery/publication/publish-metadata.ts`
- `server/office/http/commands.ts`
- `src/contracts/pr-metadata.ts`
- `tests/unit/delivery/publication/corrected-metadata.test.ts`
