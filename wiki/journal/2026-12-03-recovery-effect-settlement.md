---
topics: [delivery-and-recovery]
plans: [2026-12-03-share-the-recovery-effect-guard-e95e4b58c6.md]
issue: 'https://github.com/jfusco/the-office/issues/1260'
issues: ['https://github.com/jfusco/the-office/issues/1260']
---

# Share recovery Effect settlement checks

Refused QA and undispatched conflict assessment recovery share one check of the delivery job’s current Effect rows. A verified write or a rejection before dispatch satisfies the check. A dispatched rejection still blocks these routes, including one with a recorded never-landed read-back.

Both requeue paths read the same project and delivery work key at the same point in their existing gates. The owner-merged stop keeps its own treatment of proven never-landed writes. Linked Dependabot delivery and PR metadata admission still use their own equivalent checks. Dashboard recovery continues to scan historical work and attempt aliases, and operations retention continues to guard by work key when a body cannot be parsed.

The two caller suites passed against the original queries and the shared guard. Their isolated SQLite fixtures cover scope, historical receipt IDs, a changed ledger between calls, and strict handling of malformed bodies. [Office issue #1260](https://github.com/JFusco/the-office/issues/1260)
