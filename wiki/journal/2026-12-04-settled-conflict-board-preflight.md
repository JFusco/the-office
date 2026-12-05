---
topics: [delivery-and-recovery]
plans: [2026-12-04-recover-a-conflict-repair-after-a-settled-card-move-34f2054f5f.md]
issue: 'https://github.com/jfusco/the-office/issues/1275'
issues: ['https://github.com/jfusco/the-office/issues/1275']
---

# Base-update retry after a settled card move

A published CMS conflict repair recorded a verified issue-card move and then stopped with HTTP 499 before the source worker started. The claim retired without a PR-card update or a board completion event. The saved diagnostic identifies the HTTP status, and the code and records point to the later PR card read. The original stop carried no automatic retry proof. The operator separately queued PR preparation on the same job. [Office #1275](https://github.com/JFusco/the-office/issues/1275)

The ordinary published base update can now use its single counted retry when the original claim identifies a verified issue-card Effect and a failed read of the other card. The retry checks the current card membership and revision of the settled move. A remaining eligible PR card move gets its own Effect under the original operation. Both card revisions are checked before the writer starts. Unknown writes remain subject to read-back and historic stops are judged on their original evidence.

The isolated scheduler tests cover provider read and write failures, reopening the store, changed card revisions and human lanes. They verify one dispatch per moved card and one writer invocation for the same candidate.
