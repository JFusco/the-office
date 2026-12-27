---
topics: [delivery-and-recovery]
plans: [2026-12-26-diagnose-accessibility-comparison-rejections-25955f4cc1.md]
issue: 'https://github.com/jfusco/the-office/issues/2453'
issues: ['https://github.com/jfusco/the-office/issues/2453']
---
# Accessibility source handoff decisions

[Issue #2453](https://github.com/JFusco/the-office/issues/2453) reproduced two
ways a baseline finding failed after packet verification. The reviewer could
propose an update for a changed document or omit its registered scope. The
[eligibility checks](../../server/maintenance/source-eligibility.ts) now explain
the failed condition while retaining the existing assignment and publication
gates. [Handoff fixtures](../../tests/unit/maintenance/accessibility-sources.test.ts)
cover both packet formats and verify that rejected findings cause no writes.

## Source scope to review separately

The [HTML registration](https://github.com/JFusco/accessibility-standards/blob/main/sources/reviewed-evidence.json)
tracks the whole living standard for the hidden and inert semantics contract.
The [validator](https://github.com/JFusco/accessibility-standards/blob/main/lib/validate.mjs)
points at the inert attribute. Check whether a narrower, stable set of passages
covers the full contract before changing the registration. The Office leaves
the current scope, reviewed baseline and source issues alone.
