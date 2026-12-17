---
topics: [delivery-and-recovery]
plans: [2026-12-14-office-wide-investigation-of-blocked-work-cdb831b652.md]
issue: 'https://github.com/jfusco/the-office/issues/1962'
issues: ['https://github.com/jfusco/the-office/issues/1962']
---

# Working sessions for blocked items

The [delivery and recovery process](../topics/delivery-and-recovery.md) gained an optional Overlord investigation. Previously the repair selector could skip a stop before an agent saw it. An IT check could finish with the original job still blocked.

The service now considers the scheduler and incident ledger together. It retains a project-local thread, gives the worker an isolated workspace and lets it pass evidence to Harper for a team read-back. The service distinguishes resumed work and verified delivery. The tests under `tests/unit/overlord/investigation/` exercise these decisions with private fixture stores. Installed worker and project outcomes require independent live verification.
