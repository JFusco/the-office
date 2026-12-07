---
pr: 'https://github.com/jfusco/the-office/pull/522'
issue: 'https://github.com/jfusco/the-office/issues/500'
issues: ['https://github.com/jfusco/the-office/issues/500']
topics: []
plans: []
draft: github-reconciliation
---

# PR #522: feat(repair): resume review-pr and review-candidate

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- feat(repair): resume review-pr and review-candidate
- Merge remote-tracking branch 'origin/main' into codex/500-review-routes
- Merge remote-tracking branch 'origin/main' into codex/500-review-routes

## Files

- `docs/office-process.md`
- `docs/overseer.md`
- `server/incidents/repair/dispatch-resume.ts`
- `server/incidents/repair/dispatch-transition-resume.ts`
- `server/incidents/repair/resume-arrivals.ts`
- `server/incidents/repair/resume-routes.ts`
- `server/scheduling/operator-commands.ts`
- `server/scheduling/review-transitions.ts`
- `src/contracts/incidents.ts`
- `tests/unit/incidents/repair/assess-resumes.test.ts`
- `tests/unit/incidents/repair/dispatch-transition-resume.test.ts`
- `tests/unit/incidents/repair/repair-wait-fixture.ts`
- `tests/unit/incidents/repair/resume-arrivals.test.ts`
- `tests/unit/incidents/repair/resume-fixture.ts`
- `tests/unit/incidents/repair/resume-routes.test.ts`
- `tests/unit/incidents/repair/settle-incidents.test.ts`
- `tests/unit/incidents/repair/transition-resume-passes.test.ts`
- `tests/unit/scheduling/review-transitions.test.ts`
