---
topics: [delivery-and-recovery]
plans: [2026-12-03-share-the-draft-publication-read-receipt-ee4815d47d.md]
issue: 'https://github.com/JFusco/the-office/issues/1218'
issues: ['https://github.com/JFusco/the-office/issues/1218']
---

# Share the draft publication read receipt

The board-card and pull request readers share one claim check and save operation. The receipt captures the live draft claim at the start of the read and saves the same proof bytes to its private artifact and the original attempt row. Each reader owns its proof protocol, command, results and retry rules.

The independent plan recheck verified four refinements covering historical receipt validation, the implementation base, the claim snapshot and write order. Joe authorized implementation after #1217 merged while the other harness fixes proceeded in parallel. The isolated tests exercise the receipt through both readers and check historical board recovery, PR and viewer provenance, and transient-read behavior. [Office #1218](https://github.com/JFusco/the-office/issues/1218)
