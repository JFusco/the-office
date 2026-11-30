---
pr: 'https://github.com/jfusco/the-office/pull/823'
issue: 'https://github.com/jfusco/the-office/issues/819'
issues: ['https://github.com/jfusco/the-office/issues/819']
topics: []
plans: []
draft: github-reconciliation
---

# PR #823: fix(knowledge): record accepted lesson citations

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(knowledge): record accepted lesson citations
- fix(knowledge): preserve recovered citations
- fix(knowledge): keep citation fixtures portable

## Files

- `docs/office-process.md`
- `server/cec/attempt-knowledge.ts`
- `server/cec/ticket-stage-runner.ts`
- `server/cec/unrecorded-result.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/prompts/discovery.ts`
- `server/knowledge/learning-events.ts`
- `server/knowledge/lesson-selection.ts`
- `server/knowledge/lookup/instructions.ts`
- `server/knowledge/outcomes/accepted.ts`
- `server/knowledge/outcomes/checkpoint-result.ts`
- `server/knowledge/outcomes/worker-citations.ts`
- `server/knowledge/outcomes/worker-result.ts`
- `server/store/store.ts`
- `server/workers/agents.ts`
- `server/workers/structured-output.ts`
- `server/workers/worker-runtime.ts`
- `src/contracts/knowledge-outcomes.ts`
- `src/knowledge/AssignmentKnowledge.tsx`
