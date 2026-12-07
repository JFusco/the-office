---
pr: 'https://github.com/jfusco/the-office/pull/244'
topics: []
plans: []
draft: github-reconciliation
---

# PR #244: feat(cec): Jira statuses and pickup default from the project's binding (phase 3a)

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(cec): read Jira intake, stage, read-back and Blocked statuses from the binding
- fix(intake): decide pickup deferral with the server-resolved default
- test(cec): status read-back follows the configured stage statuses

## Files

- `server/cec/issue-publication.ts`
- `server/cec/parking/blocked-transition.ts`
- `server/cec/parking/jira-issue.ts`
- `server/cec/parking/park-ticket.ts`
- `server/cec/parking/resume-parked.ts`
- `server/cec/ticket-stage-runner.ts`
- `server/cec/transition-readback.ts`
- `server/cec/workflow.ts`
- `server/conversations/outbox.ts`
- `server/conversations/team-conversation-pump.ts`
- `server/delivery/intake/default-pickup.ts`
- `server/features/handoff/intake-eligibility.ts`
- `server/it/delivery-recoveries.ts`
- `server/scheduling/coordination.ts`
- `server/scheduling/read-retries.ts`
- `server/scheduling/scheduled-work.ts`
- `server/workers/agents.ts`
- `src/work/pickup-state.ts`
- `tests/unit/cec/configured-statuses.test.ts`
- `tests/unit/cec/transition-readback.test.ts`
