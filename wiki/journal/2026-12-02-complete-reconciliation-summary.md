---
topics: [context-wiki-and-ci]
issue: 'https://github.com/jfusco/the-office/issues/1092'
plans: [2026-12-02-import-the-complete-reconciliation-summary-fix-cf5d2245a5.md]
issues: ['https://github.com/jfusco/the-office/issues/1092']
---

# Complete weekly wiki reconciliation summaries

The weekly wiki job reported zero per-PR errors and then stopped while parsing a truncated JSON summary. Office imported the shared CLI that drains piped output before exit and preserves the reconciliation status if a reader closes early. Only the reconciliation asset and its checksum changed in the kit import. [Failed weekly run](https://github.com/JFusco/the-office/actions/runs/46543414242) · [Canonical repair](https://github.com/JFusco/context-wiki/pull/36)
