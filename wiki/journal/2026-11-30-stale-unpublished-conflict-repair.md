---
topics: [delivery-and-recovery]
plans: [2026-11-30-reconcile-a-stale-unpublished-conflict-repair-6b2fe3c1ac.md]
issue: 'https://github.com/jfusco/the-office/issues/872'
issues: ['https://github.com/jfusco/the-office/issues/872']
---

# A target advance after three accepted base updates

On CMS #189, Morgan found that the retained merge included an earlier main and had never reached push admission. All three ordinary base updates were already recorded. CMS #195 had stopped earlier, while accepting its worker result. Its incident retained that separate scope.

Office #872 adds a single-use operator disposition bound to the original job, unpublished merge, published branch, target advance, stopped card and serving release. Alex integrates once and Sam reviews the result before it can enter guarded publication. The original job keeps its attempts, worker records and receipts. The synthetic fixture exercises the two claims and normal publication on the same PR.

The implementation review required the exact configured check outputs and native verdict to stay bound by hash through publication. A changed requirement can withhold the next write while the original push still settles by read-back. The guarded card move is limited to the issue card, and a stopped continuation can repark it only while Office owns the last return revision.
