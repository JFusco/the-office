---
pr: 'https://github.com/jfusco/the-office/pull/2098'
issue: 'https://github.com/jfusco/the-office/issues/2083'
issues: ['https://github.com/jfusco/the-office/issues/2083']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2098: feat(knowledge): retain verified PR corrections

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(knowledge): retain verified PR corrections
- chore(knowledge): integrate PR recovery changes
- docs(wiki): record autonomous PR recovery
- docs(wiki): move archive to companion PR

## Files

- `docs/office-process.md`
- `server/delivery/parking/resume.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/recovery/closeout/github-closeout.ts`
- `server/delivery/recovery/stage-reconciliation.ts`
- `server/knowledge/pr-correction.ts`
- `src/shared.ts`
- `tests/unit/delivery/publication/metadata-flow.test.ts`
- `tests/unit/knowledge/pr-correction.test.ts`
