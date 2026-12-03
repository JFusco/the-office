---
title: Checkpoint work history in the Outbox
topics: [delivery-and-recovery]
plans: [2026-12-03-checkpoint-work-history-in-the-outbox-a00f819f8f.md]
issue: 'https://github.com/jfusco/the-office/issues/1155'
issues: ['https://github.com/jfusco/the-office/issues/1155']
---

An open checkpoint follow-up shows the current maintenance linkage alongside
its saved stop. The Outbox matches the exact original checkpoint, including
older records beyond the recent checkpoint list. An empty or unreadable run
link leaves work history unverified. Replacing a database with an older
snapshot can erase the only worker reference, so an absent link establishes
only what the current record holds.

The view reads the project snapshot. Morgan retains any disposition decision
under the original hold. [Outbox issue](https://github.com/JFusco/the-office/issues/1155)
and [checkpoint settlement issue](https://github.com/JFusco/the-office/issues/1132).
