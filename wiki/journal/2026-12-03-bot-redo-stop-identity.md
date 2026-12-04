---
topics: [delivery-and-recovery]
plans: [2026-12-03-preserve-ongoing-bot-redo-stop-identity-27d39b822b.md]
issue: 'https://github.com/jfusco/the-office/issues/1217'
issues: ['https://github.com/jfusco/the-office/issues/1217']
---

# Preserve ongoing bot redo stop identity

An unchanged bot redo could get another stopped-card request because each poll assigned a new stop timestamp. A temporary PR read failure could also replace the displayed detail while the original stop still stood.

The classified stop now records the job, both full heads and the reported cause. Repeated observations reuse that record. A fresh stop gets its own episode identifier and records the time the Office actually saw it. The board scheduler uses the identifier where present and retains the historical key for matching legacy records. A released card with an already drifted historical key can get one further admission when eligible.

The isolated regressions run the real observation and card reconciliation paths. They cover a transient PR read failure across a restart, two distinct stops in one millisecond, full heads with the same short prefix, and historical update-base keys. [Office #1217](https://github.com/JFusco/the-office/issues/1217)
