---
pr: 'https://github.com/jfusco/the-office/pull/2580'
issue: 'https://github.com/jfusco/the-office/issues/2532'
issues: ['https://github.com/jfusco/the-office/issues/2532']
topics: []
plans: []
draft: github-reconciliation
---

# PR #2580: fix(delivery): release verified major upgrade holds

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(delivery): release verified major upgrade holds
- fix(delivery): check major order at linked pickup
- chore(delivery): integrate owner merge verification
- fix(delivery): preserve legacy parent dependencies
- fix(delivery): release verified major upgrade holds

## Files

- `server/conversations/reservation-outbox.ts`
- `server/delivery/harness/subject-effects.ts`
- `server/delivery/intake/admission-blocker.ts`
- `server/delivery/intake/dependabot/tracking-issue.ts`
- `server/delivery/intake/dependency-bots/adopt.ts`
- `server/delivery/intake/dependency-bots/major-disposition.ts`
- `server/delivery/intake/dependency-bots/major-lane.ts`
- `server/delivery/intake/dependency-bots/major-reservation.ts`
- `server/delivery/intake/dependency-bots/observe-reservations.ts`
- `server/delivery/intake/dependency-bots/owner-landing.ts`
- `server/delivery/intake/dependency-bots/settle-major.ts`
- `server/delivery/intake/dependency-bots/settlement-hold.ts`
- `server/delivery/intake/settle-card-adds.ts`
- `server/delivery/pipeline/github-delivery.ts`
- `server/delivery/pipeline/observe-prs.ts`
- `server/delivery/recovery/owner-completion/retirement-hold.ts`
- `server/delivery/recovery/owner-completion/settled-writes.ts`
- `server/delivery/recovery/retire-external-delivery.ts`
- `server/delivery/recovery/retire-unstarted-delivery.ts`
- `server/delivery/repairs/bot-redo/ledger.ts`
