---
status: "implemented"
executed: true
evidence: ["tests/unit/office/http/work-results-checkpoint.test.ts, tests/unit/office/http/work-results-recovery.test.ts, tests/unit/office/http/work-results-volume.test.ts"]
source_tool: "codex"
source: "https://github.com/JFusco/the-office/issues/1926"
topics: ["scoped-work-results"]
digest: "1df1599367cbe1da897866c3ed8d52e9a6e15985d1265f3dd1dfa9584a076f79"
---

# Preserve separate maintenance incidents in work results

1. Reconcile the active scoped work-results branch with current Office main in a separate checkout. Preserve existing review and investigation behavior and keep the saved work intact.
2. Check interrupted and blocked jobs that already have their own checkpoint, a later retry with two parents, subsequent retries and unrelated visible incidents. Preserve unambiguous retries.
3. Exercise both orderings through the read-only projection and the local companion using isolated synthetic fixtures. Verify hiding while the read is in flight, the expiry boundary and incomplete coverage. Run the Office checks and independent reviews before the combined walkthrough.
