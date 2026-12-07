---
pr: 'https://github.com/jfusco/the-office/pull/504'
issue: 'https://github.com/jfusco/the-office/issues/494'
issues: ['https://github.com/jfusco/the-office/issues/494']
topics: []
plans: []
draft: github-reconciliation
---

# PR #504: fix(release): refuse a step whose first read fails

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(release): refuse a step whose first read fails
- Merge remote-tracking branch 'origin/main' into codex/494-first-read-refusal

## Files

- `docs/office-process.md`
- `docs/overseer.md`
- `server/release/settle-mutation.ts`
- `tests/unit/release/deploy.test.ts`
- `tests/unit/release/settle-mutation.test.ts`
- `tests/unit/release/stop-service.test.ts`
