---
pr: 'https://github.com/jfusco/the-office/pull/505'
issue: 'https://github.com/jfusco/the-office/issues/502'
issues: ['https://github.com/jfusco/the-office/issues/502']
topics: []
plans: []
draft: github-reconciliation
---

# PR #505: fix(delivery): settle an owner merge of a stopped PR

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): settle an owner merge of a stopped PR
- fix(delivery): tighten owner-merge settlement
- fix(delivery): settle harness-validated, unstacked jobs
- Merge remote-tracking branch 'origin/main' into codex/502-owner-merged-stopped

## Files

- `docs/office-process.md`
- `server/delivery/board/lane-effect.ts`
- `server/delivery/board/move-lane.ts`
- `server/delivery/candidate/remove-candidate.ts`
- `server/delivery/closeout/closeout.ts`
- `server/delivery/pipeline/merged-by-owner.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/pipeline/owner-merged-stopped.ts`
- `server/delivery/recovery/retire-external-delivery.ts`
- `tests/unit/delivery/board/lane-effect.test.ts`
- `tests/unit/delivery/closeout/closeout.test.ts`
- `tests/unit/delivery/pipeline/merged-by-owner.test.ts`
- `tests/unit/delivery/pipeline/owner-merged-stopped.test.ts`
