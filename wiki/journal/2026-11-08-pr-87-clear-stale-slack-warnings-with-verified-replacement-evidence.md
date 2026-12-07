---
pr: 'https://github.com/jfusco/the-office/pull/87'
topics: []
plans: []
draft: github-reconciliation
---

# PR #87: Clear stale Slack warnings with verified replacement evidence

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- Close stale Slack warnings against verified replacements

## Files

- `docs/it-investigations.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/conversations/conversations.ts`
- `server/conversations/outbox.ts`
- `server/conversations/slack.ts`
- `server/conversations/slack/finish-superseded-readback.ts`
- `server/conversations/slack/project-deliveries.ts`
- `server/conversations/slack/settle-replacement.ts`
- `server/conversations/slack/supersede-delivery.ts`
- `server/conversations/slack/supersession-proof.ts`
- `server/conversations/team-conversation-pump.ts`
- `server/it/investigations/candidates.ts`
- `server/it/investigations/ledger.ts`
- `server/office/http/commands.ts`
- `server/office/slack-health.ts`
- `server/scheduling/offices.ts`
