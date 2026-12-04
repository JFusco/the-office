---
topics: [delivery-and-recovery]
plans: [2026-12-03-verify-weekly-cms-issue-creates-under-the-saved-writer-6551abc957.md]
issue: 'https://github.com/JFusco/the-office/issues/1223'
issues: ['https://github.com/JFusco/the-office/issues/1223']
---

# Verify CMS issue creates under the original operator

The December 3 vendor review received issue numbers from three creates under the operator. Their original Effects became uncertain after first read-back returned false, and later read-back verified all three. The first provider observations were unavailable, so their refusal causes remain unknown. [CMS #245](https://github.com/JFusco/cms-field-vocabulary/issues/245), [CMS #246](https://github.com/JFusco/cms-field-vocabulary/issues/246), [CMS #247](https://github.com/JFusco/cms-field-vocabulary/issues/247)

The operator verifier checks the active reader under the saved writer, reads the exact issue from a POST receipt, and confirms the unique matching marker in the complete issue inventory. Only the immediate check repeats when the exact issue matches and its row is absent from that inventory. The first verifier records a fixed refusal reason for a failed read, conflicting evidence or exhausted checks. Independent reconciliation preserves the full POST receipt and first refusal across eventual verification. A receiptless attempt can still recover through an exact, unique marker and author match.

Isolated tests prove a single POST across delayed visibility, conflict, exhaustion and restart. They exercise both reconciliation entry points and a POST receipt arriving during a receiptless read. Existing App, historical and other GitHub publication checks cover their original behavior. [Office #1223](https://github.com/JFusco/the-office/issues/1223)
