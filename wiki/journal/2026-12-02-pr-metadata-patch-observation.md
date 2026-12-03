---
topics: [delivery-and-recovery]
plans: [2026-12-02-office-1094-prospective-pr-metadata-patch-receipts-d856ecc24f.md]
issue: 'https://github.com/jfusco/the-office/issues/1094'
issues: ['https://github.com/jfusco/the-office/issues/1094']
---

# Record what an App metadata PATCH observed

Issue #1094 adds evidence to the two publishers that previously recorded only the resulting content.
The dispatching Effect owns its baseline. Its first post-write read keeps the PR response even when
a later native-link check fails. A subsequent read may settle the content receipt while retaining
that first result. Both the Office and another holder of the same App credential can produce an
identical edit history. Issues #614 and #629 retain the live certification work.
