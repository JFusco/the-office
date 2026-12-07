---
title: A parked review resumes from the pickup lane
date: 2026-12-07
topics: [delivery-and-recovery]
plans: [2026-12-07-four-follow-ups-from-6-7-december-2026-61a29dc9c3.md]
issue: 'https://github.com/jfusco/the-office/issues/1398'
issues:
  [
    'https://github.com/jfusco/the-office/issues/1398',
    'https://github.com/jfusco/the-office/issues/1401',
  ]
---

A hands-off candidate review that parked for a decision told the person to move the card back to
Ready, and that move did not work. The review start names its board move for the stage and head. Its
first start had moved the card to In review under that name, and the Effect was verified. The resumed
start computed the same name, found the card in Ready and refused: the card had left In review after
its own verified move. The job stopped, and the card went back to Block.

A technical-review park already avoided this. Its resume records the park return on the job, and the
review start adds that to the name of its move. An ordinary review park recorded nothing.

The resume now records the return for an ordinary park at `review` too, keyed to the park's own time.
No field was added and the review start is unchanged. Each park return grants one move. After it, a
card taken out of In review is refused as before. A move lost in flight is read back under the same
Effect after a restart and is never sent again. The Office's own return of a release wait goes
through the same resume and is covered by the same change.

One behaviour changed on purpose. On a project whose pickup lane is Backlog, an ordinary review park
return is now moved from Backlog to In review once, as a technical-review park return already was.

The same plan looked at three other leftovers and changed nothing for them.

- A failed hand-off for a follow-up that never records needing input stays with Morgan. No such
  investigation has ever existed, and closing one wrongly would hide an open stop.
- A feature that blocks again with the same detail gets no second hand-off. The text key is the
  documented rule and a brake on repeated paid diagnoses.
- Only a stopped candidate review reruns from a card move. A stopped PR review has no board path;
  that belongs with the decision about what a stop does next.

Left open: the same refusal looks reachable at `lead-pr`, for a linked pull request delivery or a
second park return at the same head. That is read from source, not reproduced. Covering it needs the
binding to carry its stage, because `review` and `lead-pr` share a head.

Evidence: `tests/unit/delivery/parking/parking.test.ts` and
`tests/unit/delivery/parking/release-unpark.test.ts`; the two reproductions failed on the unchanged
source with the refusal above.

Issue: [JFusco/the-office#1398](https://github.com/JFusco/the-office/issues/1398).
