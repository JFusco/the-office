---
topics: [context-wiki-and-ci]
plans: [2027-01-01-reduce-the-delivery-dependency-cycle-by-importing-from-the-owner-3e30b841b3.md]
issue: 'https://github.com/jfusco/the-office/issues/2689'
issues: ['https://github.com/jfusco/the-office/issues/2689']
---

# Delivery imports and responsibility-based file standards

[Issue 2689](https://github.com/JFusco/the-office/issues/2689) started with
[the reviewed plan](../plans/2027-01-01-reduce-the-delivery-dependency-cycle-by-importing-from-the-owner-3e30b841b3.md). Opus 5.6 and Fable 5.2
approved the same revision before implementation. Their review narrowed the
claim about cycle detection, called for checking erased imports and made the
existing launch inventory the reference for detecting regressions.

The [working agreement](../../AGENTS.md) keeps one behavior together. Separate
decisions that change independently. The architecture check no longer warns
or fails on line count. The audit retains the historical `over300` field.
[Comparison tests](../../tests/unit/tooling/architecture/compare.test.ts)
cover growth, missing unit evidence, splitting a cycle and joining it again.

## What changed

| Revision | Groups left from the original 202 | Edges inside those groups | Original files outside all cycles |
| --- | --- | ---: | ---: |
| Base `366f8daa` | 202 | 602 | 0 |
| Direct schema imports | 134, 3, 2 | 374 | 63 |
| Direct receipt check imports | 13, 3, 3, 3, 2 | 39 | 178 |

Of the original 178 delivery files, 158 left all cycles. Another 20 files
outside delivery also left all cycles. The five other original groups
retained their membership, including the 20-file board and Effects group,
notifications (4), project bindings (3), worker processes (3) and
coordination (3).

A TypeScript and esbuild check of imports from the two re-exporting modules
found 50 value bindings in the original group. The transform already erased
the two unused bindings in [github-readiness.ts](../../server/delivery/readiness/github-readiness.ts),
`ResultSchema` and `closeoutReceipt`. We removed those and redirected 15
schema imports and 18 `hasUncertainEffects` imports. Four callers kept a
separate type import. Only import declarations changed across 32 production
files. Both public re-exports remain available.

## Verification and next decision

At the base and after each import change, 35 isolated Node processes loaded
each affected entry or owner first. All exposed the same export names. The
schemas and receipt predicate retained their identity through both import
paths. The static comparison rejected each preceding graph when the smaller
graph served as the baseline. The model launch inventory retained the same
312 classifications, seven unmapped entries and four stale entries.

Next, trace `closeoutReceipt` through the four closeout recovery readers.
Check verified, rejected, uncertain, wrong-target and historical receipts
before deciding where that rule belongs. Keep stage routing, preparation
findings, scheduling and lesson exits separate for review. The three
triplets cover conflict repair, major-upgrade evidence and automation.
The remaining pair belongs to conversations. The
[architecture guide](../guides/architecture-audit.md) explains how to check
each change. Fix regressions while preserving the smaller groups.
