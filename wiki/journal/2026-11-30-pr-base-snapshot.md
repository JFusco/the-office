---
topics: [delivery-and-recovery]
plans: [2026-11-30-reconcile-an-older-pr-base-during-release-marker-admission-053fb55481.md]
issue: 'https://github.com/jfusco/the-office/issues/859'
issues: ['https://github.com/jfusco/the-office/issues/859']
---

# A PR base can lag the target after a merge

CMS PR 192 still showed its opening base. Its candidate already included the published branch head and current main. Three wiki commits from main carried release markers and appeared in the range computed from the older base. Office stopped before creating the push intent.

Office #859 lets existing-PR publication prove the target advance against local Git history and inspect the remaining commits. Both live refs must hold through push preflight even when this narrower range is unmarked. The isolated publication fixtures cover this merge, earlier or divergent tips, movement during admission and package contents. The retained CMS job has a separate recovery decision.
