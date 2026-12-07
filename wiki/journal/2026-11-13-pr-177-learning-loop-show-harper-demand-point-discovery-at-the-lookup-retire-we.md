---
pr: 'https://github.com/jfusco/the-office/pull/177'
topics: []
plans: []
draft: github-reconciliation
---

# PR #177: Learning loop: show Harper demand, point discovery at the lookup, retire weekly research

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(delivery): point discovery at the knowledge lookup before official docs
- refactor(knowledge): retire weekly research and its isolated worker profile
- feat(knowledge): show Harper demand and lesson tier in retrospectives

## Files

- `docs/knowledge-loop.md`
- `docs/verification/harper-research-profile-native.json`
- `docs/verification/harper-research-profile.md`
- `server/delivery/pipeline/prompts/discovery.ts`
- `server/knowledge/accept-retrospective.ts`
- `server/knowledge/chat-prompt.ts`
- `server/knowledge/demand-facts.ts`
- `server/knowledge/lookup/missed-queries.ts`
- `server/knowledge/research-topics.ts`
- `server/knowledge/retrospective-facts.ts`
- `server/knowledge/retrospective-prompt.ts`
- `server/knowledge/run-retrospective.ts`
- `server/knowledge/weekly-research.ts`
- `server/knowledge/weekly-rollup.ts`
- `server/scheduling/offices.ts`
- `server/workers/codex.ts`
- `server/workers/research-profile.ts`
- `server/workers/worker-lanes.ts`
- `server/workers/worker-profiles.ts`
- `server/workers/worker-runtime.ts`
