---
pr: 'https://github.com/jfusco/the-office/pull/253'
topics: []
plans: []
draft: github-reconciliation
---

# PR #253: feat(time): publish Jira worklogs through Effects with read-back-only recovery

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(time): publish Jira worklogs through Effects with read-back-only recovery
- Merge remote-tracking branch 'origin/main' into work/worklog-effects
- fix(time): reconcile a worklog update only against its frozen worklog id
- Merge remote-tracking branch 'origin/main' into work/worklog-effects

## Files

- `docs/office-process.md`
- `server/time/jira-attempts.ts`
- `server/time/jira-time.ts`
- `server/time/jira-worklog-effect.ts`
- `src/contracts/timing.ts`
- `tests/fixtures/fake-jira-worklogs.ts`
- `tests/fixtures/jira-time-before-effects.ts`
- `tests/unit/time/jira-worklog-effect.test.ts`
