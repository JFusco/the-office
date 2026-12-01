---
topics: [delivery-and-recovery]
plans: [2026-12-01-preserve-the-published-pr-conflict-allowance-d30ec30a3d.md]
issue: 'https://github.com/jfusco/the-office/issues/973'
issues: ['https://github.com/jfusco/the-office/issues/973']
---

# Counting conflict refreshes after source repair

Brain #464 repaired two named findings in three unpublished writer runs and passed review and QA. When its published PR #471 later conflicted, those three runs had already used the Office's entire conflict allowance. Both kinds of work used the saved stage name `update-base`.

The reviewed-PR gate now recognizes the ordered source-repair evidence on the original job. A verified first publication bounds the unpublished history. A missing receipt or an ambiguous update retains its ordinary cost. The isolated stopped-merge regression compares first and subsequent conflicts and repeats observation after reopening SQLite. [Office issue #973](https://github.com/JFusco/the-office/issues/973)
