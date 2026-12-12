---
title: Preview deployment backups without changing them
date: 2026-12-12
topics: [releases-and-incidents]
plans: [2026-12-12-office-recovery-and-learning-adabda9ea5.md]
issue: 'https://github.com/JFusco/the-office/issues/1693'
issues: ['https://github.com/JFusco/the-office/issues/1693']
---

A successful deployment can be the last copy of a project the current configuration no longer knows about. Age alone cannot identify backups the Office can safely give up.

`pnpm office backup-preview` reports which complete sets fall outside the proposed schedule. It distinguishes manual material, incomplete copies, calendar coverage and recovery exclusions. Every item needs evidence before removal. No backup is moved or deleted.

[Preview instructions](../../docs/backup-retention.md) and [isolated tests](../../tests/unit/release/retention/preview.test.ts) cover the first step of the [recovery and learning plan](../plans/2026-12-12-office-recovery-and-learning-adabda9ea5.md). The [release and recovery topic](../topics/releases-and-incidents.md) tracks the deployment boundary.
