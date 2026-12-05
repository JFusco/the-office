---
topics: [delivery-and-recovery]
plans: [2026-12-04-office-1276-37851e592e.md, 2026-12-04-office-1276-recover-a-proven-stale-pr-description-d3912d0d15.md]
issue: 'https://github.com/jfusco/the-office/issues/1276'
issues: ['https://github.com/jfusco/the-office/issues/1276']
---

# Recover stale PR descriptions after conflict integration

CMS Field Vocabulary PR #255 retained its original Office description after conflict integration. The current revision passed 135 tests and all three hosted checks. The saved readiness review identified the stale verification section and carried forward the advisory about inferring applicability to the CMS admin field.

The metadata gate now traces a typed advisory from the earlier review through the accepted conflict update and current readiness result. Existing Office description attribution and exact-head checks govern the handoff. A published park needs an exact operator recheck, including its original decision comment, issue history and verified board Effects. The Office preserves the original review and park and lets the normal scheduler run the metadata assessment and fresh Lead review.

The isolated fixtures exercise both the unpublished one-card park and the published two-card park, changes by a person and recovery after a lost return response. [Office issue #1276](https://github.com/JFusco/the-office/issues/1276)
