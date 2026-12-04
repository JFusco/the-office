---
topics: [session-evidence]
plans: [2026-12-03-share-saved-evidence-projections-a73f565597.md]
issue: 'https://github.com/jfusco/the-office/issues/1239'
issues: ['https://github.com/jfusco/the-office/issues/1239']
---

# Saved evidence projections

The draft card reader writes the same seven board-update fields that the receipt validator derives from the saved job update. A fixture writes a receipt before the job records its PR number, checks the saved bytes, and validates the receipt against the finished claim. A changed field, an added field, or a different bound PR invalidates that receipt.

IT investigation reports and evidence requeue use one projection for ordered ref and SHA-256 pairs. It preserves repeated pairs and accepts only lowercase 64-character hexadecimal strings. The focused digest test covers the stored shape and invalid hash facts. Existing investigation tests cover readiness, requeue history and the attempt budget. [Office #1239](https://github.com/JFusco/the-office/issues/1239)
