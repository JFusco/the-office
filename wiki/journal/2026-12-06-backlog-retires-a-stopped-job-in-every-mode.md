---
title: Backlog retires a stopped job in every mode
date: 2026-12-06
topics: [delivery-and-recovery]
plans: [2026-12-06-retire-a-stopped-job-whose-card-moved-to-backlog-for-every-job-the-offic-2594b54be9.md]
issue: 'https://github.com/jfusco/the-office/issues/1376'
issues: ['https://github.com/jfusco/the-office/issues/1376']
---

One job in the Office's own project stayed blocked after its issue was decided to wait on another.
The person's command for that already existed: move the card to Backlog and the stopped job is
retired. It did nothing here. The rule had one call site in the assignment poll, inside the branch
for background authority and inside the branch for hands-off projects, and the Office's own project
is neither: it runs under triage in runtime-only mode and is not hands-off. The poll read the
card's lane every time and nothing consumed it.

The rule itself never depended on the mode. The call now sits after the mode-specific blocks and
runs over `observableJobs()`, the same per-job gate the retirement of a completed issue already
uses: every job where the Office has background authority, and under runtime-only triage only the
jobs triage or a person admitted. No module, route, command or field was added.

Widening the rule to projects that are not hands-off exposed a case it had never met. Such a
project can pick its jobs up from Backlog itself, and a person can start a job by hand on a card
that sits in Backlog; neither records a lane the card was meant to leave. A card that never moved
would then read as a person's move. For those jobs the rule now asks one more thing: the card's
Status was set after the job began. A hands-off project picks up from Ready and takes a Backlog
arrival out of that lane with its own first move, so the existing first-move guard already covers
it.

The implementation review found the hand-started case. Its repair proved the move by comparing two
consecutive polls. That misses a move made while the job is still running, because no poll sees
the move and a stopped job together, and the job would again stay blocked until someone moved the
card out and back. The Status time is a fact about the card, not about which poll saw it, so the
shipped rule uses that.

Under triage the retired card rests in Backlog. Triage marks a placement as used while its job is
live, and the poll observes the board before it retires, so the same placement is not promoted
again. A person moves the card out and back to ask for the work again.

Not in this change: a stopped job whose card returns to the pickup lane is still not requeued. That
needs one return bound to one stop and a rule for which stages are safe to run again.

Issue: [JFusco/the-office#1376](https://github.com/JFusco/the-office/issues/1376).
