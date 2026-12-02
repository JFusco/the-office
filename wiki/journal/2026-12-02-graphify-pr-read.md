---
topics: [context-wiki-and-ci]
plans: [2026-12-02-bound-the-graphify-pr-identity-read-back-44cdaa060e.md]
issue: 'https://github.com/jfusco/the-office/issues/1085'
issues: ['https://github.com/jfusco/the-office/issues/1085']
---
# Read back the Graphify pull request after a leased push

Four publisher runs stopped at a combined PR identity check. A later read of the last candidate matched the expected identity. The failed comparison in those runs remains unknown. [Issue #1085](https://github.com/JFusco/the-office/issues/1085)

The first read of an existing canonical open PR may still show the exact bot tip replaced by the leased push. The publisher rereads that same PR up to three times at five-second intervals. It ignores that tip's checks and starts its ordinary checks loop with the first observation of the pushed candidate. A different head, changed identity, or exhausted read budget stops with the comparison named.

The independent review was selected because the change governs when a publisher can continue toward a merge. The isolated fixtures distinguish the old bot tip, main source, new candidate, and unrelated heads. They cover refusal after metadata changes, expiry, and the lack of additional pushes, creates, or merges while the read is stale.
