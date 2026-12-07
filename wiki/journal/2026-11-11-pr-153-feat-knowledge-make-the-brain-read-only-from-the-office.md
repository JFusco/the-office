---
pr: 'https://github.com/jfusco/the-office/pull/153'
topics: []
plans: []
draft: github-reconciliation
---

# PR #153: feat(knowledge): make the Brain read-only from the Office

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(knowledge): make the Brain read-only from the Office
- feat(knowledge): clear Brain-bound sources at startup
- merge: bring main into the Brain read-only branch
- fix(knowledge): open the registry gate at startup and drop stale capture assertions

## Files

- `server/knowledge/activity.ts`
- `server/knowledge/activity/captures.ts`
- `server/knowledge/activity/intake-status.ts`
- `server/knowledge/activity/page.ts`
- `server/knowledge/artifacts/upload.ts`
- `server/knowledge/brain/capture-identity.ts`
- `server/knowledge/brain/capture-receipt.ts`
- `server/knowledge/brain/reader.ts`
- `server/knowledge/digests/intake-authorship.ts`
- `server/knowledge/knowledge-snapshot.ts`
- `server/knowledge/lookup/summary-scope.ts`
- `server/knowledge/map/committed-map.ts`
- `server/knowledge/map/projection.ts`
- `server/knowledge/map/publications.ts`
- `server/knowledge/outcomes/projection.ts`
- `server/knowledge/routes.ts`
- `server/knowledge/slack-intake/capture-effect.ts`
- `server/knowledge/slack-intake/contracts.ts`
- `server/knowledge/slack-intake/observations.ts`
- `server/knowledge/slack-intake/operational-status.ts`
