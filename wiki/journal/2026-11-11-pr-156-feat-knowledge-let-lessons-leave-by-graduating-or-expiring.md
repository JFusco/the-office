---
pr: 'https://github.com/jfusco/the-office/pull/156'
topics: []
plans: []
draft: github-reconciliation
---

# PR #156: feat(knowledge): let lessons leave by graduating or expiring

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(knowledge): let lessons leave by graduating or expiring
- merge: bring main (lesson shape and curation) into lesson exits
- fix(knowledge): repairs from the lesson exits review
- fix(knowledge): offer only the two live lessons as repository issues

## Files

- `server/knowledge/accept-retrospective.ts`
- `server/knowledge/curate-lesson.ts`
- `server/knowledge/lesson-exits.ts`
- `server/knowledge/lesson-rewrites.ts`
- `server/knowledge/retrospective-prompt.ts`
- `server/knowledge/retrospective-result.ts`
- `server/scheduling/offices.ts`
- `server/scheduling/requests.ts`
- `src/contracts/knowledge.ts`
- `src/knowledge/LessonsPanel.tsx`
- `tests/unit/knowledge/lesson-exits.test.ts`
- `tests/unit/knowledge/run-retrospective.test.ts`
