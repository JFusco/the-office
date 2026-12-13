---
pr: 'https://github.com/jfusco/the-office/pull/1818'
issue: 'https://github.com/jfusco/the-office/issues/1816'
issues: ['https://github.com/jfusco/the-office/issues/1816']
topics: []
plans: []
draft: github-reconciliation
---

# PR #1818: feat(overlord): reconcile proven blocked work

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(overlord): reconcile proven blocked work
- fix(overlord): keep recovery receipts on recheck

## Files

- `docs/office-process.md`
- `docs/overlord.md`
- `server/conversations/outbox.ts`
- `server/conversations/recover-read-only.ts`
- `server/incidents/action-maintenance.ts`
- `server/index.ts`
- `server/maintenance/accessibility-sources.ts`
- `server/maintenance/brain/checkpoint-completion.ts`
- `server/maintenance/completed-checkpoints.ts`
- `server/maintenance/follow-up-alerts.ts`
- `server/maintenance/recover-native.ts`
- `server/maintenance/recover-source-scan.ts`
- `server/maintenance/source-comparison-packet.ts`
- `server/maintenance/source-recheck-coverage.ts`
- `server/maintenance/source-recheck.ts`
- `server/maintenance/source-review-evidence.ts`
- `server/maintenance/unverified-prior-runs.ts`
- `server/overlord/advance-recovery.ts`
- `server/overlord/check-incidents.ts`
- `server/overlord/command.ts`
