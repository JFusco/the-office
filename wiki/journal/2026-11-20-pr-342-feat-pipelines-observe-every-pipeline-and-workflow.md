---
pr: 'https://github.com/jfusco/the-office/pull/342'
issue: 'https://github.com/jfusco/the-office/issues/341'
issues: ['https://github.com/jfusco/the-office/issues/341']
topics: []
plans: []
draft: github-reconciliation
---

# PR #342: feat(pipelines): observe every pipeline and workflow

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(pipelines): observe every pipeline and workflow
- fix(ui): keep the build and run lists as they were

## Files

- `AGENTS.md`
- `server/github/github.ts`
- `server/pipelines/azure-pipelines.ts`
- `server/pipelines/github-workflows.ts`
- `server/pipelines/observe-pipelines.ts`
- `server/pipelines/pipeline-changes.ts`
- `server/scheduling/provider-observation.ts`
- `src/contracts/pipelines.ts`
- `src/office/Inspector.tsx`
- `src/shared.ts`
- `src/work/GitHubPanel.tsx`
- `src/work/PipelineList.tsx`
- `src/work/pipeline-view.ts`
- `tests/unit/pipelines/azure-pipelines.test.ts`
- `tests/unit/pipelines/github-workflows.test.ts`
- `tests/unit/pipelines/observe-pipelines.test.ts`
- `tests/unit/ui/work/pipeline-view.test.ts`
