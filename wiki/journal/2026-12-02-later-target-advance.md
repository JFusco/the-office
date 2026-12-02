---
title: Record a target advance after a failed integration
date: 2026-12-02
topics: [delivery-and-recovery]
plans: [2026-12-02-assess-a-later-target-advance-after-a-failed-unpublished-integration-dcbc10ea81.md, 2026-12-02-assess-a-later-target-advance-on-the-original-failed-episode-dab3c13e62.md]
issue: 'https://github.com/jfusco/the-office/issues/1097'
issues: ['https://github.com/jfusco/the-office/issues/1097']
---

The interrupted CMS GH-189 integration left a local merge while its PR remained at the verified published head. The original failure contained no evidence that the target moved during the run. Morgan needed a way to record when Office subsequently verified the advance.

The operator command records the observed target and Office time on the original episode. It requires the same failed worker, claim, retained merge, PR and owner, with a conflict reported at the new target. Each later advance descends from the last observed tip. A replay retrieves the same historical record and assesses present conditions separately. The ordinary allowance, failed assignment and need for separate work authority remain visible.

Review found that a replacement commit can share a merge's tree and both parents. The harness therefore needs a receipt for the exact SHA from the original failed assignment. It checks that the claim still owns the same checkout after its reads. The receipt requires a complete native failed turn. A completed turn whose check evidence Office rejected stays with native-result readback. A historical episode missing the receipt stays held. Replaying a saved observation after the target rewinds preserves the historical evidence and reports the current uncertainty.

The fixture models the failed session and unpublished merge in an isolated store. It checks the prior claims, receipts and budgets through restart, competing observations and loss of current evidence. Morgan retains the original CMS job.
