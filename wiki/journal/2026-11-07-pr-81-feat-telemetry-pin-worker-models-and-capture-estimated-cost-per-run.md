---
pr: 'https://github.com/jfusco/the-office/pull/81'
topics: []
plans: []
draft: github-reconciliation
---

# PR #81: feat(telemetry): pin worker models and capture estimated cost per run

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(telemetry): pin worker models and capture estimated cost per run
- fix(telemetry): async rollout capture, validated terminal accounting, recovery reconcile

## Files

- `AGENTS.md`
- `server/features/helper-telemetry.ts`
- `server/office/local-config.ts`
- `server/scheduling/offices.ts`
- `server/store/owned-artifact.ts`
- `server/store/run-evidence.ts`
- `server/store/store.ts`
- `server/telemetry/claude-backfill.ts`
- `server/telemetry/codex-rollout-file.ts`
- `server/telemetry/codex-rollout.ts`
- `server/telemetry/helper-usage.ts`
- `server/telemetry/model-routes.ts`
- `server/telemetry/price-table.ts`
- `server/telemetry/run-accounting.ts`
- `server/telemetry/run-cost.ts`
- `server/telemetry/run-usage.ts`
- `server/workers/codex.ts`
- `server/workers/worker-runtime.ts`
- `src/contracts/telemetry.ts`
- `src/shared.ts`
