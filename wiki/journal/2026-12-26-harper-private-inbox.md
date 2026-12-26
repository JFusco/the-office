---
title: "Send authorized Harper proposals privately"
topics: [planning-and-learning]
plans: [2026-12-26-send-private-harper-proposals-46f6bedaae.md]
issue: 'https://github.com/jfusco/the-office/issues/2433'
issues: ['https://github.com/jfusco/the-office/issues/2433']
---

# Send authorized Harper proposals privately

[Issue 2433](https://github.com/JFusco/the-office/issues/2433) adds an independent sender after private proposal staging. Only a new review under an active grant can authorize a proposal. The source, receiver and policy are rechecked before sending. The existing Office tick can launch a single background request tracked by the deployment fence. A private receipt confirms intake. Brain still owns nightly curation and publication.

[Dispatch tests](../../tests/unit/knowledge/brain/harper-dispatch.test.ts) exercise the difference between a proven refusal before launch and an uncertain attempt. [Operator guidance](../../docs/knowledge-loop.md#automatic-private-submission) describes private setup, hold and expiry behavior. The change enables no project or receiver by default.
