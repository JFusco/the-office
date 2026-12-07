---
pr: 'https://github.com/jfusco/the-office/pull/137'
topics: []
plans: []
draft: github-reconciliation
---

# PR #137: fix: recover PR metadata through the delivery harness

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): preserve guarded existing PR metadata recovery
- Merge remote-tracking branch 'origin/main' into fix/existing-pr-metadata
- fix: retain reviewed metadata recovery repairs pending source routing closeout
- Merge remote-tracking branch 'origin/main' into fix/existing-pr-metadata
- fix: route verified metadata reviews through source repair
- Merge remote-tracking branch 'origin/main' into fix/existing-pr-metadata
- chore: refresh code map for metadata recovery

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/harness/run-harness-stage.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/stage-prompts.ts`
- `server/delivery/publication/draft-stage.ts`
- `server/delivery/publication/metadata-admission.ts`
- `server/delivery/publication/metadata-assessment.ts`
- `server/delivery/publication/metadata-claim.ts`
- `server/delivery/publication/metadata-context.ts`
- `server/delivery/publication/metadata-provider.ts`
- `server/delivery/publication/metadata-review.ts`
- `server/delivery/publication/metadata-workspace.ts`
- `server/delivery/publication/pr-body.ts`
- `server/delivery/publication/prepare-stage.ts`
