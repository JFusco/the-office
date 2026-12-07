---
title: A parked pull request review resumes from the pickup lane
date: 2026-12-07
topics: [delivery-and-recovery]
issue: 'https://github.com/jfusco/the-office/issues/1401'
issues: ['https://github.com/jfusco/the-office/issues/1401']
---

The fix for a parked candidate review left the pull request review out. It had been read from
source and not reproduced, and it needed more than the one statement that fixed the candidate
review. A unit test then reproduced it in both shapes.

- A delivery admitted from a linked pull request starts at `prepare-pr`. Its `lead-pr` start writes
  the In review move itself, so the first park return was refused.
- In the ordinary flow the draft stage has already put the card in In review. The first return
  worked, because that resumed start wrote the move for the first time. The second return at the
  same head was refused.

The recorded park return now carries its stage, and the review start honours it only at that stage.
`review` and `lead-pr` share a head, so without the stage a return at one would have granted a move
at the other, including out of a Backlog pickup lane. A record saved before this change has no stage
and is read as a candidate review's. The stage sits inside the existing record, so no job field was
added.

One behaviour changed on purpose. On a project whose pickup lane is Backlog, a pull request review
park return is moved from Backlog to In review once, as a candidate review's already was.

A harness-worded metadata park at `lead-pr` that a person returns goes through the same resume and
the same review start, so it is covered too. Only the operator's attested recheck skips the review
start.

Evidence: `tests/unit/delivery/parking/parking.test.ts`; the pull request review cases failed on the
earlier source with "Issue card left In review after this operation's verified move".

Issue: [JFusco/the-office#1401](https://github.com/JFusco/the-office/issues/1401).
Follows [A parked review resumes from the pickup lane](./2026-12-07-parked-review-resumes-from-the-pickup-lane.md).
