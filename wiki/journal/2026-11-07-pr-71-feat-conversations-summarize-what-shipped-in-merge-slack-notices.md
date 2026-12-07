---
pr: 'https://github.com/jfusco/the-office/pull/71'
topics: []
plans: []
draft: github-reconciliation
---

# PR #71: feat(conversations): summarize what shipped in merge Slack notices

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(conversations): summarize what shipped in merge Slack notices
- Merge remote-tracking branch 'origin/main' into claude/merge-notice-summary
- chore(tooling): refresh Graphify code map for merge notice summaries

## Files

- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/conversations/merge-summary.ts`
- `server/conversations/notifications.ts`
- `server/conversations/observe-github-merges.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/scheduling/assignment-poll.ts`
- `tests/unit/conversations/merge-summary.test.ts`
