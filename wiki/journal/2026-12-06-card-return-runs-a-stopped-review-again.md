---
title: A card return runs a stopped review again
date: 2026-12-06
topics: [delivery-and-recovery]
plans: [2026-12-06-run-a-stopped-candidate-review-again-when-its-card-returns-to-in-review-d432dcd3fe.md]
issue: 'https://github.com/jfusco/the-office/issues/1382'
issues: ['https://github.com/jfusco/the-office/issues/1382']
---

A stopped job had one board command: move the card to Backlog and the job is retired. There was no
way to say "try again". Only a parked job resumed when its card came back, and only on a hands-off
project.

A stopped candidate review now runs again when a person puts its card back in In review. The rule
adds no new way to run a stage. It calls the transition an operator already had, which refuses a
review with an uncertain effect. The card's Status must have been set after the recorded stop, so a
card that never left its lane does nothing. The requeue stamps the job's update time, so one
placement answers one stop and no field was added.

The first design was wider and the implementation review cut it down.

- It read a return to the pickup lane. The review's own board move refuses a card that left In
  review after its verified move, so every rerun would have stopped at once. In review is where an
  operator's requeue finds the card, so the rule now asks for that.
- It also requeued a stopped PR review. That transition can enter a saved CI repair and push. A card
  move should not cause a write, so the PR review is left to the operator command.
- It also reran a stopped implementation whose developer returned a blocked verdict and made
  nothing. A rerun on the same job carries the blocked step into the approach guard. Backlog and
  then the pickup lane already starts that case as a fresh job.
- A stop with no recorded time is skipped, and a card dated ahead of the Office's clock waits.

A GitHub project workflow that sets Status reads the same as a person's move. The cost is one more
read-only review.

Issue: [JFusco/the-office#1382](https://github.com/JFusco/the-office/issues/1382).
