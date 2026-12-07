---
pr: 'https://github.com/jfusco/the-office/pull/256'
topics: []
plans: []
draft: github-reconciliation
---

# PR #256: fix(cec): tell every PM read-back what the resume does next and what is not its blocker

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- fix(cec): tell every PM read-back what the resume does next and what is not its blocker
- fix(cec): state the next step only on a plain resume and keep current holds blocking
- Merge remote-tracking branch 'origin/main' into work/readback-next-step

## Files

- `docs/office-process.md`
- `server/cec/prompts/cec-reads.ts`
- `server/cec/prompts/readback-guidance.ts`
- `server/cec/resume-step.ts`
- `tests/fixtures/cec-prompts.golden.json`
- `tests/unit/cec/prompts/readback-guidance.test.ts`
- `tests/unit/cec/resume-step.test.ts`
