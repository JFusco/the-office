---
issue: 'https://github.com/JFusco/the-office/issues/1926'
issues: ['https://github.com/JFusco/the-office/issues/1926']
topics: [scoped-work-results]
plans: [2026-12-14-serve-scoped-work-results-8f2dde0005.md]
---
# Limit local reads to work results

The [read-only projection](../../server/office/http/work-results.ts) separates incident evidence from unrelated dashboard data. It uses only the selected in-memory state. [Route tests](../../tests/unit/office/http/work-results.test.ts) exercise scope, duplicate selectors, stale checks, grouped retries and limited coverage. These synthetic checks establish no live client or service deployment.

Repeated endpoint checks covered partial worker histories, consecutive repairs, quota retries and incomplete maintenance scans. The [writer check](../../server/office/work-results/completed.ts) requires an accepted candidate and follows the recorded order even when a conflicting review is withheld. [Maintenance grouping](../../server/office/work-results/scheduled.ts) preserves known failures and withholds recovery when a checkpoint still has unread steps.

The [check projection](../../server/office/work-results/checks.ts) represents unfinished checks as pending. Repeated cross-repository checks confirmed that a pending check can coexist with completed evidence. Cases with contradictory worker times, duplicate restart owners and unsupported maintenance states no longer supply recovery evidence.
