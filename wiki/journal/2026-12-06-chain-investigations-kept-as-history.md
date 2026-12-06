---
title: Investigations a follow-up chain opened are kept as history
date: 2026-12-06
topics: [releases-and-incidents]
plans: [2026-12-06-keep-the-investigations-a-follow-up-chain-opened-as-history-36cfc94381.md]
issue: 'https://github.com/jfusco/the-office/issues/1362'
issues: ['https://github.com/jfusco/the-office/issues/1362']
---

The change that stopped a failed follow-up from opening another investigation left the saved ones
where they were. One project still had 295 blocked, each listed as a follow-up for Morgan, and 280
learning batches about them waiting for retrospectives. Retrospectives are limited to eight a day.

No resolution rule could close them. Each rule reads evidence about the investigation's source,
and the source of a chain investigation is a failed follow-up run that nothing reruns. The
finished-work rule did close them, but only when the ticket of the stop that started the chain
finished: every chain investigation carries that ticket. In another project that happened the
same day, when its stopped job was retired, and 15 closed within minutes. Each closure changed
Harper's follow-up record, and `reconcileBlockerFollowups` captured the change as learning: that
project's pending batches went from 1 to 18.

`followUpSourceResolution` closes a chain investigation as history without waiting for its
ticket. It follows the provider-limit rule: no lesson is recorded, the pending batch is dropped
whichever rule closed the investigation, and the follow-up record's change teaches nothing. An
investigation with a proposed Office fix stays with Morgan. The head of a chain is not matched,
because its source is the run that stopped, not a follow-up.

The rule is read live, so the follow-up list drops these before the ledger's next pass saves the
resolution.

Review changed three things. The rule also applies to a chain investigation about surviving
subprocesses, the only kind that can carry a proposed fix. Harper's reconcile drops the pending
batch itself, because it runs every two seconds and the ledger every fifteen: a due batch could
otherwise start a retrospective in between. And an open chain investigation with a proposed fix
still records its change as learning; only a closed one teaches nothing.

Left alone: retrospectives that already ran on chain investigations, and the learning an ordinary
investigation still records when its work finishes.

Issue: [JFusco/the-office#1362](https://github.com/JFusco/the-office/issues/1362).
