---
pr: 'https://github.com/jfusco/the-office/pull/243'
topics: []
plans: []
draft: github-reconciliation
---

# PR #243: feat(office): explicit Jira/Azure blocks for cec and per-project TWG profile (phase 2d)

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(office): accept explicit Jira/Azure blocks for cec and pass its TWG profile
- Merge remote-tracking branch 'origin/main' into work/explicit-bindings
- Merge remote-tracking branch 'origin/main' into work/explicit-bindings
- fix(office): never trust a raw bindingBlocks key and report a missing health contract as required
- docs(readme): name each explicit cec identity key and the legacy field it must equal

## Files

- `README.md`
- `server/cec/issue-publication.ts`
- `server/cec/parking/jira-transport.ts`
- `server/cec/readable-jira-comment.ts`
- `server/cec/transition-readback.ts`
- `server/cec/twg-connection.ts`
- `server/features/handoff/jira-evidence.ts`
- `server/features/handoff/ticket-evidence.ts`
- `server/office/local-config.ts`
- `server/office/project-binding-blocks.ts`
- `server/office/project-bindings-config.ts`
- `server/office/projects.ts`
- `server/scheduling/assignment-poll.ts`
- `server/time/jira-time.ts`
- `tests/unit/office/project-binding-blocks.test.ts`
- `tests/unit/office/project-policy-config.test.ts`
- `tests/unit/time/jira-time-profile.test.ts`
