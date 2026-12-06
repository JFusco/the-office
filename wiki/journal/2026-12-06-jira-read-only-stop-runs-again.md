---
title: A Jira stage whose read-only worker stopped runs again
date: 2026-12-06
topics: [delivery-and-recovery]
plans: [2026-12-06-run-a-jira-stage-again-when-its-read-only-worker-stopped-cbba2fdd64.md]
issue: 'https://github.com/jfusco/the-office/issues/1364'
issues: ['https://github.com/jfusco/the-office/issues/1364']
---

A ticket on the Jira and Azure path sat blocked at its first stage for over a day. Its worker, a
read-only run, had died five minutes in. The stage runner saved that as an unknown external write:
an `uncertain-effect` stop and a placeholder receipt marked uncertain. A resume would then have
tried to reconstruct the stage. Reconstruction asks the PM to prove a passed result, and a read
that died has none, so every resume would have ended blocked again at two model runs each. No
automatic path asked for a resume at all.

The first plan recognised that one record by its placeholder text, for that one stage, with a new
resume step. Joe turned it down as logic written to clear one item. The fix went to the source
instead.

The worker layer already tells these failures apart. A process it ran read-only that exits is
`other` and one that times out is `transient-read`; only a writer's exit is `uncertain-effect`.
GitHub delivery relies on that to retry failed reads. The Jira stage runner dropped it in one
catch, while its outer catch already used the shared classifier. The runner now keeps the typing,
so a stopped read is blocked in plain words, without an unknown-write stop.

`readOnlyStop` reads the same fact from the work log, so the record saved before the change needs
no migration and no special case: the stage's latest run failed with a category the worker layer
gives only to something that wrote nothing, the saved result is the runner's own placeholder, and
that placeholder quotes the run's failure. A resume of such a stop takes the existing `run-stage`
step. No resume step was added.

The Office also asks for that resume itself, with the pauses GitHub delivery uses, at most three
stops in a row, counted from the work log. One request per stop, so a resume that is refused at its
read-back is not repeated. It reads Jira first and leaves a ticket whose status or assignee a
person has changed.

Review tightened the rule in seven places. The runner now matches the thrown failure to the work
log row of the worker that attempt ran, because the same catch also sees harness reads made around
a writer. Only a dispatched worker counts: a refusal before launch says nothing about an earlier
writer. A later Jira status move that was cancelled or left unverified takes precedence over the
older stopped read. A stage with no mapped Jira status is checked against the ticket's saved
status. The single revised-approach assessment is excluded where the stop is saved as well as on
resume. An unsettled move of one of the ticket's subtasks holds the automatic resume. And a
confirmed read's own wording can no longer label its stop an unknown write.

Left alone: writers, processes left behind, a failure after the worker returned, and the single
revised-approach assessment. The QA provider-limit rule keeps its own module; it covers writers,
which this rule does not.

Known gap: a rerun passes the stage's status-move step again, as every resume does. If a person
moves the ticket between the Office's read and that step, the Office moves it back.

Issue: [JFusco/the-office#1364](https://github.com/JFusco/the-office/issues/1364).
