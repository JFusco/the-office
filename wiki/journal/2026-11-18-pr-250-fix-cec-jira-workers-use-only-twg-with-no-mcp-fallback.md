---
pr: 'https://github.com/jfusco/the-office/pull/250'
topics: []
plans: []
draft: github-reconciliation
---

# PR #250: fix(cec): Jira workers use only TWG, with no MCP fallback

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): tell Jira workers to use only TWG, with no MCP fallback
- fix(conversations): name the project's TWG site and profile in the chat prompt
- Merge remote-tracking branch 'origin/main' into work/twg-only

## Files

- `server/cec/prompts/cec-reads.ts`
- `server/cec/prompts/cec.ts`
- `server/conversations/prompts/conversations.ts`
- `tests/fixtures/cec-prompts.golden.json`
- `tests/unit/cec/two-projects.test.ts`
