---
pr: 'https://github.com/jfusco/the-office/pull/249'
topics: []
plans: []
draft: github-reconciliation
---

# PR #249: fix(cec): name each project in its delivery messages and health check

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): name each project in its delivery messages and health check
- fix(it): give each Jira/Azure project only its own Azure DevOps check
- Merge remote-tracking branch 'origin/main' into work/project-wording

## Files

- `server/cec/issue-publication.ts`
- `server/cec/mailbox.ts`
- `server/cec/preflight-pr-read.ts`
- `server/cec/prompts/cec-reads.ts`
- `server/cec/workflow.ts`
- `server/conversations/prompts/conversations.ts`
- `server/it/it-specialist.ts`
- `server/it/own-azure-check.ts`
- `server/office/service-health.ts`
- `tests/unit/cec/two-projects.test.ts`
- `tests/unit/it/own-azure-check.test.ts`
- `tests/unit/office/azure-health-probes.test.ts`
