---
topics: [delivery-and-recovery]
plans: [2026-12-03-verify-the-app-creator-on-weekly-cms-issues-3d432f3131.md]
issue: 'https://github.com/jfusco/the-office/issues/1164'
issues: ['https://github.com/jfusco/the-office/issues/1164']
---

# Verify the App creator on a weekly CMS issue

Issue #1164 binds the weekly create's complete marker search and direct issue read to the same
repository, issue number, content and saved App account ID. When the POST response survives,
the verified Effect retains its origin as `post`. Recovery from the marker alone records
`discovery` and can settle the handoff. Older verified receipts keep their original fields.

The isolated maintenance tests reopen the store after a successful create, an interrupted
verification and a lost response. They also exercise a competing receipt during read-back.
Issue #629 owns App qualification and activation.
