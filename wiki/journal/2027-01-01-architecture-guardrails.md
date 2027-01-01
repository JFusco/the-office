---
topics: [context-wiki-and-ci]
plans: [2027-01-01-baseline-audit-and-first-architecture-checks-c87d78f804.md]
issue: 'https://github.com/jfusco/the-office/issues/2684'
issues: ['https://github.com/jfusco/the-office/issues/2684']
---

# 2027-01-01 — Check feature changes against their base

[Issue 2684](https://github.com/JFusco/the-office/issues/2684) asked for a
baseline and an enforceable first set of coding standards. The
[baseline and usage guide](../guides/architecture-audit.md) records the scan,
the five-merge replay and what still needs review. The
[verification decision](../topics/context-wiki-and-ci.md) keeps this check
independent of build reuse.

Before implementation, Opus 5.6 and Fable 5.2 agreed on keeping the server
and UI boundaries strict and leaving possible duplicate logic and external
writes for review. Opus recommended replaying previous changes before using
a size limit. Fable recommended blocking new oversized files and checking
cycle membership. The replay found growth in a large cycle on three merges
and no size or direct test failures. Only new threshold crossings block on
size. Existing oversized files can accept small call sites under review.

Both reviewers later identified a problem with applying current exception
validation to historical files. The checker now lets a change remove a stale
entry. The [fixtures](../../tests/unit/tooling/architecture/compare.test.ts)
exercise that repair. [Instruction pairing](../../scripts/architecture/instruction-pairs.mjs)
also runs when the diff contains only Markdown.

The full suite exposed two fixed quota deadlines in the
[queue fixtures](../../tests/unit/scheduling/office-queue.test.ts). The refresh
assertion also failed on the unchanged base after midnight UTC on January 1.
The tests now derive an active hold from the isolated store clock. The
assertions and provider behavior remain unchanged.
