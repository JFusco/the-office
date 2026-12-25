---
topics: [delivery-and-recovery]
issue: 'https://github.com/jfusco/the-office/issues/2350'
issues: ['https://github.com/jfusco/the-office/issues/2350']
---
# Retain superseded writers on explicit closure

The explicit superseded-writer decision preserves the failed worker, retained result and checkout. It withdraws the exact unsent card request only inside the cancellation transaction after a distinct closing merge.

[Issue 2350](https://github.com/JFusco/the-office/issues/2350) covers this change. See [the focused test](../../tests/unit/delivery/recovery/owner-completion/superseded-writer.test.ts) and the [topic](../topics/delivery-and-recovery.md).
