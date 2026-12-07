---
pr: 'https://github.com/jfusco/the-office/pull/169'
topics: []
plans: []
draft: github-reconciliation
---

# PR #169: refactor(knowledge): remove the source-scoping layer

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(knowledge): remove the source-scoping layer
- test(knowledge): drop source-scoping tests and adapt the rest
- docs(knowledge): the Office has no sources
- refactor(knowledge): review repairs for the source removal
- test(knowledge): cover snapshot lookups, outcomes and approved-text prompts

## Files

- `docs/knowledge-loop.md`
- `server/features/questions/command-visibility.ts`
- `server/features/questions/pending-questions.ts`
- `server/features/routes.ts`
- `server/knowledge/accept-retrospective.ts`
- `server/knowledge/activity.ts`
- `server/knowledge/artifacts/retained-scope.ts`
- `server/knowledge/assignment-view.ts`
- `server/knowledge/context.ts`
- `server/knowledge/curate-lesson.ts`
- `server/knowledge/events/source-bindings.ts`
- `server/knowledge/events/visibility.ts`
- `server/knowledge/knowledge-outbox.ts`
- `server/knowledge/knowledge-snapshot.ts`
- `server/knowledge/leadership-context.ts`
- `server/knowledge/learning-events.ts`
- `server/knowledge/lesson-commands.ts`
- `server/knowledge/lesson-exits.ts`
- `server/knowledge/lesson-exposure.ts`
- `server/knowledge/lesson-for-project.ts`
