---
topics: [delivery-and-recovery]
issue: 'https://github.com/jfusco/the-office/issues/2356'
issues: ['https://github.com/jfusco/the-office/issues/2356']
---
# Account for a closed draft after alternate delivery

A separate closing merge can precede the source-closed stop. The operator must confirm a closed, unmerged Office PR and its exact publication alongside the PR that closed the issue. Cancellation keeps both histories and never schedules cleanup.

[Issue 2356](https://github.com/JFusco/the-office/issues/2356) covers this change. See [the focused test](../../tests/unit/delivery/recovery/owner-completion/alternate-publication.test.ts) and the [topic](../topics/delivery-and-recovery.md).
