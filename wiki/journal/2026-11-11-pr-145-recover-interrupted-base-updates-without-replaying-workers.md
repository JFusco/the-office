---
pr: 'https://github.com/jfusco/the-office/pull/145'
topics: []
plans: []
draft: github-reconciliation
---

# PR #145: Recover interrupted base updates without replaying workers

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- Preserve stopped base-update recovery preparation
- Integrate current Office claims and holds delivery
- Preserve reviewed recovery source for handoff follow-up
- Keep settled handoff recovery bound to owned completion evidence
- Regenerate pinned maps for stopped-delivery recovery

## Files

- `graphify-out/.graphify_analysis.json`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/delivery/harness/delivery-authority.ts`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/harness/validate-stage.ts`
- `server/delivery/intake/dependency-bots/pin-courier.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/approach.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/readiness/github-readiness.ts`
- `server/delivery/recovery/stopped-base-audit-completion.ts`
- `server/delivery/recovery/stopped-base-audit-native.ts`
- `server/delivery/recovery/stopped-base-audit.ts`
- `server/delivery/recovery/stopped-base-checkout.ts`
- `server/delivery/recovery/stopped-base-claim.ts`
- `server/delivery/recovery/stopped-base-context.ts`
