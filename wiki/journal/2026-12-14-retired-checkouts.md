---
title: Retire clean Office worktrees
date: 2026-12-14
topics: [checkout-cleanup]
plans: [2026-12-14-clean-up-retired-office-checkouts-b665aee3cd.md]
issue: 'https://github.com/jfusco/the-office/issues/1930'
issues: ['https://github.com/jfusco/the-office/issues/1930']
---

# Retire clean Office worktrees

[Issue 1930](https://github.com/JFusco/the-office/issues/1930) traced persistent worktree folders to cancelled deliveries and background deletion that left empty parents. Owner closure now queues a guarded local cleanup. Unmerged work remains reachable through its branch. The poll retries confirmed disposals and clears disposable screenshots while retaining referenced evidence.

[Candidate tests](../../tests/unit/delivery/candidate/) exercise ownership changes, failed disposal, local branch recovery and scratch retention.
