---
title: Ownership stops only on a positively identified owner
date: 2026-12-05
topics: [delivery-and-recovery]
plans: [2026-12-05-stop-recovery-only-for-a-positively-identified-owner-09b22c6d72.md]
issue: 'https://github.com/jfusco/the-office/issues/1342'
issues: ['https://github.com/jfusco/the-office/issues/1342']
---

Recovery work stopped unless the session inventory was complete, fresh and reported
ownership `clear`. The shared gate (`assertOwnership` in
`server/jira-azure/implementation-continuation/intent.ts`) refused 119 times across 12
tickets between Nov 25 and Dec 5. None had a competing writer; the inventory was
incomplete, expired or uncertain. Ten tickets cycled on it for 27 hours.

The gate now refuses only when the inventory reports `owned`: a live session shown
working or waiting on the exact ticket. Quota recovery, owner-completion retirement,
covered-alert closeout, cache disposition and saved-implementation continuation continue
on any other read, under their Office claim, holds and own read-backs.

The inventory had to change first. For a GitHub project it reported `unavailable` under
incomplete coverage even with a visible owner, so a gate that stopped only on `owned`
would have missed a real one. `server/workers/session-bridge.ts` now reports `owned`
ahead of incomplete or expired coverage for every provider, as it did for Jira/Azure.
Commit `a1105897` (Nov 15) had limited that to Jira/Azure after a review; its reason is
not recorded.

Worker guidance follows. Every provider gets the sentence Jira/Azure had: missing or
expired coverage is unavailable context, and only a positively identified competing
writer stops the work. Shared handoff guidance no longer lists incomplete ownership as a
blocker. A project-scope inventory no longer tells a nightly run that ownership stays
unverified.

One side effect: a feature assessment whose source ticket has a visible owner now closes
as ordinary under incomplete coverage. It used to wait for complete coverage. It then
closed the same way if the owner was still there, and continued if the owner had gone.

Left alone: 27 other server files check for `clear` themselves, the Brain and
Accessibility maintenance prompts carry their own ownership wording, and the live
read-back prompt of a saved-implementation continuation still names missing session
coverage as a blocker.

Issue: [JFusco/the-office#1342](https://github.com/JFusco/the-office/issues/1342).
