---
pr: 'https://github.com/jfusco/the-office/pull/135'
topics: []
plans: []
draft: github-reconciliation
---

# PR #135: Fix room overlay DOM cleanup when opening Brain

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- Keep room HTML overlays on a stable canvas target during cleanup
- Refresh the source map for stable room overlay cleanup
- Supply Canvas context in overlay unit fixtures
- Integrate current Office intake changes before final cleanup verification
- Regenerate the canonical map after cleanup branch integration

## Files

- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `src/scene/SceneOverlay.tsx`
- `tests/browser/brain-cleanup.spec.ts`
- `tests/unit/ui/scene-overlay.test.ts`
