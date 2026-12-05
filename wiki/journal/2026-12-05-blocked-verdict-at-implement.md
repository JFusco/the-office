---
title: Blocked verdict at implement
date: 2026-12-05
topics: [delivery-and-recovery]
plans: [2026-12-05-keep-a-developer-s-blocked-verdict-at-implement-c98e01aed4.md]
issue: 'https://github.com/jfusco/the-office/issues/1336'
issues: ['https://github.com/jfusco/the-office/issues/1336']
---

A developer that returned `blocked` at implement lost its reason. Acceptance recorded the
result's approach before it decided what a blocked result meant. The job-wide worker
check counted the run that had just returned `blocked` as an unresolved failure, and a
first approach with no review or with developer checks counted as a reduction, so the
approach guard rejected the result. The job stopped with the guard's message.

A blocked implement now records no approach, and the guard does not run on it
(`server/delivery/pipeline/approach-applies.ts`). A hands-off project parks a blocked
implement that asks for a decision through the ordinary park, with the worker's reason
in the decision comment. Any other project stops the job on the worker's own blocker.

The rule stops at implement. A blocked result at another stage still records its
approach: a blocked repair diagnosis at review revises the approach on purpose, and an
independent review caught that a rule for every stage would have dropped that revision.

One blocked implement keeps the guard: one that names structured prerequisites, on a
hands-off project, for a job the refusal park takes. That park starts from the guard's
rejection and is the only route that saves a blocked worker's prerequisites on the job.
Skipping the guard for every blocked implement would have left that route unreachable
with its tests; retiring it is separate work.

When the refusal park takes a result and then declines it, the job still stops with the
guard's message. A record saved before this change is not rewritten.

Issue: [JFusco/the-office#1336](https://github.com/JFusco/the-office/issues/1336).
