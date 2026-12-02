---
title: Assess a stopped base update after the target advances
topics: [delivery-and-recovery]
plans: [2026-12-02-office-975-inspect-a-stopped-completed-base-update-f79237bbeb.md]
issue: 'https://github.com/jfusco/the-office/issues/975'
issues: ['https://github.com/jfusco/the-office/issues/975']
---

# Assess a stopped base update after the target advances

[Office issue #975](https://github.com/JFusco/the-office/issues/975) adds the
`inspect-superseded-base` operator command. The assessment reads the original
completed worker, retained merge, historical checks and saved stop. It binds the
worktree origin to the configured GitHub repository and rereads both exact refs.
If a PR still shows an older base SHA, its conflict flag stays attached to that
snapshot. A locally missing object can still have provable provider ancestry.
An exhausted allowance and a changed owner remain separate facts.

The command reads through the raw executor and leaves quota holds, job history,
claims, attempts and Effects intact. The checks apply to the historical merge
and its integration parent. Earlier checks confer no current acceptance or repair
authority. Synthetic tests exercise both case shapes, the production HTTP runner
binding, and repeat reads across store reopen.
