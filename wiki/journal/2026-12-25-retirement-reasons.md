---
topics: [delivery-and-recovery]
issue: 'https://github.com/jfusco/the-office/issues/2314'
issues: ['https://github.com/jfusco/the-office/issues/2314']
---
# Explain closed delivery holds

A stopped card request and a failed writer can both hold the same job. The local report separates automatic and explicit checks and names evidence still needed before retirement.

[Issue 2314](https://github.com/JFusco/the-office/issues/2314) covers this change. See [the focused test](../../tests/unit/delivery/recovery/owner-completion/explain-retirement.test.ts) and the [topic](../topics/delivery-and-recovery.md).
