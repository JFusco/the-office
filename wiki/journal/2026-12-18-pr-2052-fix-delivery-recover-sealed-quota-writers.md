---
pr: 'https://github.com/jfusco/the-office/pull/2052'
issue: 'https://github.com/jfusco/the-office/issues/2036'
issues: ['https://github.com/jfusco/the-office/issues/2036']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2052: fix(delivery): recover sealed quota writers

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): recover sealed quota writers
- test(delivery): type the isolated coordinator fixture
- fix(delivery): retain both conflict recovery proofs

## Files

- `docs/office-process.md`
- `server/delivery/attempts/quota/recover-completed.ts`
- `server/delivery/pipeline/technical-review/writer-handoff.ts`
- `server/delivery/recovery/stale-base-update.ts`
- `server/scheduling/inventory-startup-wait.ts`
- `server/scheduling/requests.ts`
- `server/workers/quota/writer-proof.ts`
- `tests/unit/delivery/attempts/quota/recover-completed.test.ts`
- `tests/unit/delivery/recovery/stale-base-update.test.ts`
- `tests/unit/scheduling/inventory-startup-wait.test.ts`
- `tests/unit/workers/quota/writer-evidence-fixture.ts`
