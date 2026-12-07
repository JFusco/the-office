---
title: A closed leftover-helper investigation stays closed
date: 2026-12-07
topics: [releases-and-incidents]
issue: 'https://github.com/jfusco/the-office/issues/1392'
issues: ['https://github.com/jfusco/the-office/issues/1392']
---

An investigation of a worker that left helper processes behind is kept as history once the work it
ran for has finished, but only after Ellis has looked at it. The rule expressed "has looked" as a
status of diagnosed or blocked. The ledger reads every resolution again on each pass, and by then
the status is resolved, which is neither. So the rule returned nothing, the ledger set the entry
back to blocked for a lost receipt, and the pass after that closed it again.

The rule now waits only while the investigation is queued or being worked. Those are the two
statuses that mean Ellis has not looked yet, so the wait is unchanged and a closed entry keeps its
receipt. The failed hand-off rule added the day before already uses the same test.

Found by reading the code during that earlier change. No live investigation was alternating when
this shipped.

Issue: [JFusco/the-office#1392](https://github.com/JFusco/the-office/issues/1392).
