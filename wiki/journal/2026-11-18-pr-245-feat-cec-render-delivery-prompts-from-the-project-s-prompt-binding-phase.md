---
pr: 'https://github.com/jfusco/the-office/pull/245'
topics: []
plans: []
draft: github-reconciliation
---

# PR #245: feat(cec): render delivery prompts from the project's prompt binding (phase 3b)

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(cec): render delivery prompts from the project's prompt binding
- Merge remote-tracking branch 'origin/main' into work/project-prompts
- fix(cec): name configured statuses and target in the remaining prompt sentences
- fix(scheduling): give every bound Jira/Azure project its intake membership guidance

## Files

- `server/cec/prompts/cec-reads.ts`
- `server/cec/prompts/cec.ts`
- `server/conversations/prompts/conversations.ts`
- `server/conversations/prompts/slack.ts`
- `server/office/legacy-cec-prompt.ts`
- `server/office/project-binding-blocks.ts`
- `server/office/project-bindings-config.ts`
- `server/office/project-bindings.ts`
- `server/scheduling/coordination-pump.ts`
- `tests/fixtures/cec-prompts.golden.json`
- `tests/unit/cec/prompts/cec-prompts-golden.test.ts`
- `tests/unit/cec/prompts/configured-prompt.test.ts`
- `tests/unit/cec/prompts/render-cec-prompts.ts`
- `tests/unit/office/project-bindings.test.ts`
