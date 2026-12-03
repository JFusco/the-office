---
title: Pre-admission checkpoint disposition
topics: [delivery-and-recovery]
plans: [2026-12-02-pre-admission-checkpoint-disposition-3767804052.md]
---

The candidate binds a disposition request to the original checkpoint, saved
PM alert, operator approval and Morgan custody. The isolated receipt fixture
resolves that alert once and reads back after restart.

Delivery is held pending positive continuity for snapshot-backed work.
A worker start can be saved only in `workLog`. Restoring an older copy can
erase its checkpoint attribution while the journal and ledger checks still
pass. The same saved state can then represent either an uninterrupted case
or one with related work that has disappeared. A matching archived interval
is insufficient to authorize disposition in that case.

Morgan and the release and queue owners retain the original UI Design Brain
case. [Issue #1132](https://github.com/JFusco/the-office/issues/1132) and
[draft PR #1143](https://github.com/JFusco/the-office/pull/1143).
