---
pr: 'https://github.com/jfusco/the-office/pull/70'
topics: []
plans: []
draft: github-reconciliation
---

# PR #70: fix(maintenance): show completed Brain runs and DM their outcome

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(maintenance): show completed Brain runs and DM their outcome
- Merge remote-tracking branch 'origin/main' into claude/maintenance-visibility
- chore(tooling): refresh Graphify code map for maintenance visibility

## Files

- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/conversations/notifications.ts`
- `server/conversations/outbox.ts`
- `server/conversations/slack.ts`
- `server/maintenance/brain/brain-maintenance.ts`
- `server/maintenance/brain/maintenance-notice-authorization.ts`
- `server/maintenance/brain/queue-maintenance-notice.ts`
- `server/maintenance/brain/send-maintenance-notice.ts`
- `server/scheduling/scheduled-work.ts`
- `server/store/interrupted-work-recovery.ts`
- `src/shared.ts`
- `src/work/Checkpoints.tsx`
- `src/work/TeamUpdates.tsx`
- `src/work/maintenance-update.ts`
- `tests/unit/maintenance/brain/maintenance-notice.test.ts`
- `tests/unit/ui/team-updates.test.ts`
