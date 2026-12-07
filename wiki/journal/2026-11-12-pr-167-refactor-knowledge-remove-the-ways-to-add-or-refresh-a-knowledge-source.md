---
pr: 'https://github.com/jfusco/the-office/pull/167'
topics: []
plans: []
draft: github-reconciliation
---

# PR #167: refactor(knowledge): remove the ways to add or refresh a knowledge source

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- refactor(knowledge): remove the ways to add or refresh a knowledge source
- test(knowledge): drop the Sources screen from the browser specs
- docs(knowledge): source evidence no longer triggers a retrospective

## Files

- `docs/knowledge-loop.md`
- `server/knowledge/artifacts/upload.ts`
- `server/knowledge/routes.ts`
- `server/knowledge/sources/collect-public-source.ts`
- `server/knowledge/sources/commands.ts`
- `server/knowledge/sources/learning-events.ts`
- `server/knowledge/sources/private-file.ts`
- `server/knowledge/sources/projection.ts`
- `server/knowledge/sources/public-reader.ts`
- `server/knowledge/sources/public-source.ts`
- `server/knowledge/sources/recover-launches.ts`
- `server/knowledge/sources/schedule.ts`
- `server/office/http/commands.ts`
- `server/scheduling/offices.ts`
- `server/scheduling/scheduled-work.ts`
- `src/contracts/knowledge-sources.ts`
- `src/knowledge/BrainWorkspace.tsx`
- `src/knowledge/sources/AddPublicSource.tsx`
- `src/knowledge/sources/SourceCard.tsx`
- `src/knowledge/sources/Sources.tsx`
