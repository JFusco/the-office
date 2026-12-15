---
topics: [delivery-and-recovery]
plans: [2026-12-15-resolve-slack-merge-recipients-from-directory-evidence-fb5c813a9e.md]
issue: 'https://github.com/JFusco/the-office/issues/2006'
issues: ['https://github.com/JFusco/the-office/issues/2006']
---

# Resolve a merge recipient before the sender takes over

A merge notice used a PM model to choose a Slack recipient. The Office now queries the directory through an ephemeral read-only thread and checks the live evidence in code. Missing or conflicting evidence blocks the notice. An older confirmed DM can supply missing workspace proof only for the same current user, email and organization.

The sender still owns independent target verification, the single delivery attempt and receipt recovery. The directory fixtures and merge tests cover the boundary without live sends. A read-only probe proved access for one signed-in account. It did not measure service-wide coverage or savings.

[Office issue #2006](https://github.com/JFusco/the-office/issues/2006)
