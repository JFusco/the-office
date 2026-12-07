---
pr: 'https://github.com/jfusco/the-office/pull/97'
topics: []
plans: []
draft: github-reconciliation
---

# PR #97: fix: recognize external Codex and Claude work across projects

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix: correlate external sessions across delivery projects
- Merge remote-tracking branch 'origin/main' into fix/cross-session-delivery-awareness
- fix: include Claude session decisions and cache provider context
- fix: retain active context across duplicate client identities

## Files

- `README.md`
- `docs/session-awareness.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/recovery/retire-external-delivery.ts`
- `server/delivery/recovery/settled-external-repair.ts`
- `server/workers/claude-session-context.ts`
- `server/workers/claude-session-scope.ts`
- `server/workers/codex-session-context.ts`
- `server/workers/session-bridge.ts`
- `server/workers/session-context-file.ts`
- `server/workers/session-scope.ts`
- `server/workers/worker-runtime.ts`
- `tests/unit/delivery/recovery/settled-external-repair.test.ts`
- `tests/unit/workers/claude-session-context.test.ts`
- `tests/unit/workers/claude-session-scope.test.ts`
- `tests/unit/workers/codex-session-context.test.ts`
