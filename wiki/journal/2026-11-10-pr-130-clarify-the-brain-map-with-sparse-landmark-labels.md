---
pr: 'https://github.com/jfusco/the-office/pull/130'
topics: []
plans: []
draft: github-reconciliation
---

# PR #130: Clarify the Brain map with sparse landmark labels

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- Keep map landmark labels sparse and reveal record labels on interaction
- Refresh the canonical code map for sparse Brain labels
- Keep public evidence labels readable and technical identifiers intact
- Refresh the source map for evidence title formatting
- Preserve link-shaped inline code in map evidence titles
- Isolate inline code before formatting evidence captions
- Merge current Office delivery changes before regenerating the code map
- Regenerate the canonical map for integrated Office source

## Files

- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/knowledge/map/evidence-title.ts`
- `server/knowledge/map/projection.ts`
- `src/knowledge/map/MapView.tsx`
- `src/knowledge/map/constellation-runtime.ts`
- `src/knowledge/map/label-visibility.ts`
- `src/knowledge/map/node-visuals.ts`
- `tests/browser/brain-legibility.spec.ts`
- `tests/unit/knowledge/map/committed-map.test.ts`
- `tests/unit/knowledge/map/evidence-title.test.ts`
- `tests/unit/ui/knowledge/node-visuals.test.ts`
