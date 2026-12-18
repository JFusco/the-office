---
pr: 'https://github.com/jfusco/the-office/pull/2165'
issue: 'https://github.com/jfusco/the-office/issues/2159'
issues: ['https://github.com/jfusco/the-office/issues/2159']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2165: fix(delivery): preserve a final base update

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): preserve a final base update
- docs(delivery): separate wiki recovery guidance
- fix(delivery): bind checks to the resumed writer
- test(delivery): return the session inventory
- fix(delivery): recheck wiki evidence at dispatch and adoption
- fix(delivery): keep board guards during dispatch

## Files

- `docs/office-process.md`
- `server/delivery/harness/stage-instructions.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/publication/marker-adoption.ts`
- `server/delivery/recovery/stale-base-update.ts`
- `server/delivery/recovery/wiki-base/admission.ts`
- `server/delivery/recovery/wiki-base/checks.ts`
- `server/delivery/recovery/wiki-base/decision.ts`
- `server/delivery/recovery/wiki-base/merge.ts`
- `server/delivery/recovery/wiki-base/verify.ts`
- `server/office/http/commands.ts`
- `server/scheduling/inventory-startup-wait.ts`
- `server/scheduling/requests.ts`
- `server/workers/quota/routing.ts`
- `src/contracts/work.ts`
- `src/shared.ts`
- `tests/unit/delivery/recovery/wiki-base/admission.test.ts`
- `tests/unit/delivery/recovery/wiki-base/checks.test.ts`
- `tests/unit/delivery/recovery/wiki-base/dispatch.test.ts`
