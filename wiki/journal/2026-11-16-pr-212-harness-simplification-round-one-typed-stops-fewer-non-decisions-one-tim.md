---
pr: 'https://github.com/jfusco/the-office/pull/212'
topics: []
plans: []
draft: github-reconciliation
---

# PR #212: Harness simplification, round one: typed stops, fewer non-decisions, one-time recovery removed

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- test(office): add a harness baseline and golden-path delivery tests
- chore(graph): refresh the code map for the harness baseline
- chore(graph): restore the pinned code map
- feat(office): record why a stage, ticket or request stopped
- chore(graph): refresh the code map for the baseline and stop reasons
- fix(office): stop asking Joe about bot adoptions that are still running
- chore(graph): refresh the code map for adoption status
- feat(office): deliver Harper's proposals as one weekly digest
- chore(graph): refresh the code map for the lesson digest
- refactor(delivery): remove the one-time #156, #165 and GH-91 recovery paths
- chore(graph): refresh the code map after removing one-time recovery paths
- fix(cec): do not block Jira/Azure work on an incomplete chat inventory

## Files

- `AGENTS.md`
- `docs/knowledge-loop.md`
- `docs/office-process.md`
- `docs/session-awareness.md`
- `graphify-out/.graphify_labels.json`
- `graphify-out/.graphify_labels.json.sig`
- `graphify-out/GRAPH_REPORT.md`
- `graphify-out/graph.html`
- `graphify-out/graph.json`
- `server/cec/candidate-branch-moved.ts`
- `server/cec/pilot-delivery.ts`
- `server/cec/prompts/cec-reads.ts`
- `server/cec/prompts/readback-guidance.ts`
- `server/cec/readback-schema.ts`
- `server/cec/ticket-stage-runner.ts`
- `server/cli.ts`
- `server/conversations/outbox.ts`
- `server/delivery/harness/delivery-authority.ts`
- `server/delivery/harness/delivery-subject.ts`
- `server/delivery/harness/guards.ts`
