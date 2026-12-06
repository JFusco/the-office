---
title: A Jira pilot that produced nothing is released when its ticket is taken back
date: 2026-12-06
topics: [delivery-and-recovery]
plans: [2026-12-06-release-a-jira-pilot-that-produced-nothing-when-its-ticket-is-taken-back-b964f6acbe.md]
issue: 'https://github.com/jfusco/the-office/issues/1372'
issues: ['https://github.com/jfusco/the-office/issues/1372']
---

The rule that runs a stopped read-only Jira stage again went live and, within four minutes, stood
down on the one ticket it had been written after. It read Jira three times and each read failed
the same way: the ticket was back in its first status with no assignee. A person had taken it back
four minutes after the Office's worker died, a day earlier. The Office had written nothing since.

Standing down was right. What was missing is an exit. A Jira pilot ended only by delivery. The
mailbox retirement required a ticket that is not a pilot, review settlement left any ticket the
Office was delivering alone, and every path that noticed a reassignment only declined. The ticket
stayed a blocked pilot, with a stopped row in the PM queue, an open outbox item and an open
investigation. Triage counted it as owned, so assigning it back would not have restarted it.

The Office now releases such a pilot itself. `ownWork` decides from the store whether a stopped
pilot has anything of its own: a candidate, a passed stage, evidence, a write whose outcome is
unknown, or anything in flight. A verified status move made before the first stage is a settled
write and does not count. The one unverified receipt allowed is the runner's own for a read-only
worker that returned nothing, recognised by the existing `readOnlyStop`.

A complete assignment read that no longer lists the ticket is not taken as proof: an empty read is
more often a provider fault. The poll asks Jira about the ticket by key in the confirming read
that already settles stopped assignment reviews, with its ten-minute bound, and releases only a
ticket Jira returns as resolved or no longer assigned to the Office. The ticket is compared with
its state before the read inside the transaction, so one that changed meanwhile waits a poll.

Released means the retired-mailbox state a ticket that left intake already has. No state was
added. `complete` was considered and rejected: it refuses a fresh start and would queue a
retrospective for work that never happened. The release is recorded as a verified read in the
ticket's existing progress updates, which a later pilot keeps. Three readers use that record: the
queue projection drops the ticket until intake requests it again, an investigation of a run made
before the release resolves as history and stays resolved under a later pilot, and the released
pilot's stops are not counted against the next one. The ticket's stopped assignment review closes
in the same poll, because the release runs before review settlement.

Nothing is written to Jira or Azure, and no route, operator command or stored field was added.

The first implementation review accepted twelve findings and stopped on a thirteenth that needed a
file outside its scope, so the repairs were made by hand and reviewed again. The predicate had
enumerated too little. A blocked result can carry a branch the ticket does not, and a passed result
can sit on its attempt before it reaches the ticket. A status move interrupted after it was sent
leaves no receipt at all, so each of the pilot's own runs must now have completed or stopped as a
read, and each move must have its saved read-back. A claim can outlive its request, and harness
requests and assignment reviews are in flight too. A repair wait for a stop saved as an unknown
write freezes nothing and still stands, so the wait itself is asked. The investigation rule was
bound to the run and not to when the run was noticed, which had let a late-noticed run stay open
and a conversation about the ticket close. Three faults were in what the release leaves behind:
the triage episode of the released start, which would have kept intake from picking the ticket up
again; the shared reader of unapplied results, which would have handed the released pilot's saved
answer to the next pilot's first stage; and a fixed first ninety keys in the confirming read. The
poll now notes the stopped pilots before it reads assignments, so a ticket that changes during
that read no longer matches, and the legacy assignment read refuses a page that says it is not the
last.

The second review found the same kind of hole one layer down and repaired it. A worker's result is
saved on its attempt before it reaches the ticket, so the attempt is read too: a candidate, a
passed outcome or an unverified receipt there keeps the pilot. A status move counts only with the
verified read-back the runner itself accepts. A queued reply to the ticket's outbox item, a
conversation or investigation at work and an unresolved hours attempt are in flight. An
investigation takes the first release after its worker ended, so two releases of one ticket do not
share a receipt. A fresh intake review after a release keeps its row in the queue.

Known gap, left out of scope on purpose: an investigation first inspected only after a later pilot
has already succeeded at the same stage is labelled as recovered by that run and not as released
history (`server/it/investigations/retried-read.ts`). Investigations open within seconds of a
failure and are resolved by the release, and a resolved entry keeps its receipt.

Most of these faults share one cause. Runs, attempts and investigations are keyed by ticket and
stage, not by pilot, so every reader that takes the latest record for a ticket had to be told
where one pilot ends. The release time on the ticket's progress updates is that boundary.

Left alone: a pilot with a candidate, a passed stage, a park or an unsettled write. Those have
work a person or the ticket's own resume must settle. A resolved ticket that is still assigned to
the Office is released too, because the confirming read already treats resolution as gone.

Issue: [JFusco/the-office#1372](https://github.com/JFusco/the-office/issues/1372).
