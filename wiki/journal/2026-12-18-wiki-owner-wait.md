---
topics: [releases-and-incidents]
plans: [2026-12-18-preserve-an-admitted-update-through-an-ownership-wait-5a5c88a254.md]
issues: ['https://github.com/jfusco/the-office/issues/2176']
issue: 'https://github.com/jfusco/the-office/issues/2176'
---

# Ownership before a preserved writer starts

An operator verified the original merge and both owners. The Office preserved that merge and returned the card. Fifteen seconds later the worker preflight lacked clear ownership. It stopped before the writer started, creating a second Block episode. The original decision still pointed to the first episode. Returning the card had briefly reduced both queues, even though no writer had started.

The scheduler now waits for the issue and PR to have clear ownership. If that check changes during preparation, the harness keeps the job queued and its returned card intact. A stop after dispatch still requires proof of what the worker did.

For an existing stop, an operator can resume the original decision after proving both card histories and the absence of another writer. The harness rechecks the published and saved commits, target, checks, owner and delivery authority. The normal scheduler returns the card. This preserves the automatic update limit.

Overlord should look for the worker start after a verified return, then follow that worker through review and closeout. Harper can teach the distinction between a completed recovery request and a delivered issue.
