---
pr: 'https://github.com/jfusco/the-office/pull/1771'
issue: 'https://github.com/jfusco/the-office/issues/1709'
issues: ['https://github.com/jfusco/the-office/issues/1709']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1771: fix(knowledge): prevent repeated recommendations

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(knowledge): prevent repeated recommendations

## Files

- `docs/office-process.md`
- `server/github/issue-publication.ts`
- `server/jira-azure/issue-publication.ts`
- `server/knowledge/accept-retrospective.ts`
- `server/knowledge/admit-improvement.ts`
- `server/knowledge/file-lesson-issue.ts`
- `server/knowledge/improvement-coverage.ts`
- `server/knowledge/instruction-coverage.ts`
- `server/knowledge/lesson-commands.ts`
- `server/knowledge/propose-improvements.ts`
- `server/knowledge/recommendation-match.ts`
- `server/office/http/commands.ts`
- `server/scheduling/requests.ts`
- `src/contracts/knowledge.ts`
- `src/contracts/work.ts`
- `src/conversations/OutboxLessonDecision.tsx`
- `src/knowledge/LessonReviewActions.tsx`
- `src/knowledge/LessonsPanel.tsx`
- `tests/browser/fixture-server.ts`
- `tests/browser/knowledge.spec.ts`
