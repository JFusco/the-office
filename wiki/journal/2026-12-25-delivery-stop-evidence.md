---
topics: [delivery-and-recovery]
---
# Identify failed GitHub invocations at delivery stops

A delivery stop can identify a failed GitHub CLI invocation by error identity and candidate. The process and first response header are observations only. They cannot establish dispatch or settle a write. Historical stops remain unchanged.

[Issue 2319](https://github.com/JFusco/the-office/issues/2319) covers this change. See [the focused test](../../tests/unit/github/failed-invocation.test.ts) and the [topic](../topics/delivery-and-recovery.md).
