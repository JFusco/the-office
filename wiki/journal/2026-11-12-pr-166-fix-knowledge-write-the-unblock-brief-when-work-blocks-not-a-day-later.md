---
pr: 'https://github.com/jfusco/the-office/pull/166'
topics: []
plans: []
draft: github-reconciliation
---

# PR #166: fix(knowledge): write the unblock brief when work blocks, not a day later

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(knowledge): write the unblock brief when work blocks, not a day later
- test(knowledge): a blocked retrospective runs at the daily limit uncounted

## Files

- `docs/knowledge-loop.md`
- `server/knowledge/accept-retrospective.ts`
- `server/knowledge/blocking-trigger.ts`
- `server/knowledge/record-trigger.ts`
- `server/knowledge/retrospective-facts.ts`
- `server/knowledge/run-retrospective.ts`
- `server/knowledge/scheduled-retrospectives.ts`
- `src/contracts/knowledge.ts`
- `tests/unit/knowledge/blocked-briefs.test.ts`
