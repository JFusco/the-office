---
title: A failed follow-up opens no new investigation
date: 2026-12-06
topics: [releases-and-incidents]
plans: [2026-12-06-end-the-investigation-chain-a-failed-follow-up-starts-5de68321ac.md]
issue: 'https://github.com/jfusco/the-office/issues/1348'
issues: ['https://github.com/jfusco/the-office/issues/1348']
---

On Dec 5 one stopped run produced 297 IT investigations in one project in about ten hours. When
an investigation ends, Harper sends Morgan a follow-up about it. That follow-up runs as an
ordinary `conversation-readback` worker, so when it failed it was a failed worker run, and
`investigationCandidates` opened a new investigation for it. Each hop had a new identity, so the
limit of three attempts per investigation never applied. The follow-up failed every time because
the provider refused its reply schema, which a separate change fixed.

The prompt grew with the chain. For role `it` the runtime adds the IT diagnostics context, which
lists one follow-up per unresolved investigation in the current picture and again in each of the
last three reports. The provider refused the prompt from 1,049,424 characters upward, and after
that every investigation failed too.

Two rules end it. A failed run of Harper's follow-up about an investigation is not an
investigation candidate (`server/it/investigations/follow-up-request.ts`); the stop it is about
already has its investigation, and the follow-up stays failed on its own record. The diagnostics
are serialised under a fixed 16,000-character budget (`server/it/bounded-diagnostics.ts`), with
the run's own follow-up first, then the newest, and the rest counted.

The Office's developer wrote the change on its own branch. Its run reached the 60-minute limit
before it returned, on a project where nothing restarts a stopped writer, so an interactive
session checked the work and published it.

Review run `36f5e046` and a read-only recheck changed five things. Ellis's chat prompt carried
its own unbounded copy of the diagnostics and now uses the same bound. Morgan's run of Harper's
follow-up is given the investigation it is about first; the first version matched only a request
id equal to the investigation's id. Follow-ups that are not investigations (a recovery, a delivery
waiting on someone) rank ahead of the chain's investigations, which would otherwise have crowded
them out. When other fields alone exceed the budget, the own follow-up and the omitted counts are
still kept. A test now drives the runtime and reads what the provider would receive.

Left alone: whether a failure that cannot change should be retried, and the investigations the
chain had already opened. A follow-up run that fails with leftover subprocesses is no longer
investigated either.

Issue: [JFusco/the-office#1348](https://github.com/JFusco/the-office/issues/1348).
