---
pr: 'https://github.com/jfusco/the-office/pull/2139'
issue: 'https://github.com/jfusco/the-office/issues/2122'
issues: ['https://github.com/jfusco/the-office/issues/2122']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2139: fix(delivery): recover linked drafts safely

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): recover linked drafts safely

## Files

- `docs/office-process.md`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/pipeline/accept-stage-result.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/publication/link-draft-issue.ts`
- `server/delivery/recovery/preparation/draft-handoff.ts`
- `server/delivery/recovery/preparation/read-draft-handoff.ts`
- `server/delivery/recovery/preparation/reconcile-draft-handoff.ts`
- `server/it/delivery-recoveries.ts`
- `server/it/recovery-attempt.ts`
- `server/it/recovery-ledger.ts`
- `server/scheduling/inventory-startup-wait.ts`
- `server/scheduling/requests.ts`
- `tests/unit/delivery/recovery/preparation/draft-handoff.test.ts`
