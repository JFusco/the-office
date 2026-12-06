---
title: An issue closed as completed retires its job
date: 2026-12-06
topics: [delivery-and-recovery]
plans: [2026-12-06-retire-a-job-whose-issue-is-closed-as-completed-c4961d016e.md]
issue: 'https://github.com/jfusco/the-office/issues/1353'
issues: ['https://github.com/jfusco/the-office/issues/1353']
---

A job that had no pull request of its own stayed blocked after a person closed its issue as
completed. The Office's own project showed it on Dec 5: triage admitted an issue, the developer
returned `blocked` because a session already held the work, that session merged the fix, and the
job sat in the PM queue and the outbox with nothing able to end it.

Four retirement routes existed. One took only an unstarted job. Two needed the job's own pull
request. The fourth (`server/delivery/recovery/owner-completion/`) needed a retained worktree, a
closing pull request merged by an admitted owner, the ownership gate twice, no saved step and a
Claude writer with a saved quota-refusal proof. All four ran inside the runtime-only block of
`observe-prs.ts`, so a project in runtime-only triage ran none.

The fourth route is now one rule (`retireCompletedIssues`). A queued, blocked or interrupted job
with no pull request or merge of its own is cancelled when a fresh read shows its issue closed as
completed. `retirement-hold.ts` names what keeps a job: a hold or repair wait, another owner, a
Dependabot alert's own closeout, a park or Block-lane write in progress, a job that waits on this
one, and any unsettled write or Office publication. An ended run whose result was never accepted
does not keep it. The call moved out of the runtime-only block and reads `observableJobs()`.

Deleted with the old proofs: `attempts.ts`, `historical-candidate.ts`, `historical-refusal.ts`
and their tests. `checkout.ts` and the board helpers in `settled-writes.ts` stay for the
covered-alert closeout and the stopped card.

Two things the plan had wrong, found before the change. Reopening the issue does not start the job
again under triage, because the cancelled job used its Ready promotion; the card has to go back to
Backlog. And most of the jobs closed by hand in November were Dependabot alert jobs, which this
rule leaves to alert closeout.

Review run `4520423c` added six guards before merge. A saved draft result that names a published
pull request counts as the job's own, even when the job's fields are empty; a number a worker
wrote into a blocked verdict does not. A running or stopping worker
holds the job whether or not it carries a claim, because the shared assessment passes over one
without. A requeued job waits for its Block-lane card to return. A commit-message rewrite counts as
a push. A claim or Effect that starts and ends while the issue is read keeps the job for that pass.
Authority is read again inside the write. The review also removed a shortcut that skipped the read
while the last inventory listed the issue open: observation runs before the new inventory is saved,
and a held poll keeps the old one.

One finding was left as it stood. The unstarted-delivery route still runs first for a project with
background authority and retires an empty queue record on any closure, as it did before.

Left alone: closures as not planned, the `ownerCompletionWait` field and its readers, and a
stopped run whose issue is still open.

Issue: [JFusco/the-office#1353](https://github.com/JFusco/the-office/issues/1353).
