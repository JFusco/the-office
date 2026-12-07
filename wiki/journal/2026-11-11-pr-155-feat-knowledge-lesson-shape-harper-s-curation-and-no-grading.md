---
pr: 'https://github.com/jfusco/the-office/pull/155'
topics: []
plans: []
draft: github-reconciliation
---

# PR #155: feat(knowledge): lesson shape, Harper's curation, and no grading

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(knowledge): remove recurrence grading and the legacy inactive status
- feat(knowledge): give every lesson a situation, an action and a check
- feat(knowledge): let Harper curate lessons instead of only adding them
- merge: bring main (Brain read-only) into lesson shape and curation
- test(knowledge): drop the browser step for the removed legacy lesson section
- fix(knowledge): repairs from the lesson shape and curation review

## Files

- `server/knowledge/accept-retrospective.ts`
- `server/knowledge/activity.ts`
- `server/knowledge/blocker-followups.ts`
- `server/knowledge/chat-prompt.ts`
- `server/knowledge/curate-lesson.ts`
- `server/knowledge/delivery-metrics.ts`
- `server/knowledge/drop-lesson-grading.ts`
- `server/knowledge/file-lesson-issue.ts`
- `server/knowledge/knowledge-outbox.ts`
- `server/knowledge/knowledge-snapshot.ts`
- `server/knowledge/learning-maintenance.ts`
- `server/knowledge/learning-metrics.ts`
- `server/knowledge/lesson-commands.ts`
- `server/knowledge/lesson-rewrites.ts`
- `server/knowledge/lesson-selection.ts`
- `server/knowledge/office-lessons.ts`
- `server/knowledge/other-project-lessons.ts`
- `server/knowledge/promote-note-lesson.ts`
- `server/knowledge/retrieval.ts`
- `server/knowledge/retrospective-facts.ts`
