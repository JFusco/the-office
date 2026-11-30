---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/publication/pr-base-snapshot.test.ts"]
source_tool: "codex"
source: "/Users/joe.fusco/.codex/visualizations/2026/11/27/01a21d76-d699-78f3-9399-dc0bc6970d51/859/reviewed-plan.md"
topics: ["delivery-and-recovery"]
digest: "053fb55481f486ffbb9efdf20a5d273a9eac3ad7ec029b174826ffa3fadb32f5"
---

# Reconcile an older PR base during release-marker admission

Base: cd4d68f4. CMS #189 stopped before a push intent. PR #192 had a11a04c4 on branch and 550f7154 in its PR base snapshot. Live main 52565f16 and the published head are parents of the accepted, unmarked b14bb3ff. Its marked target-side history was already on main. d3ae220f changing shipped docs was previously published on the PR. Preserve independent merge/release review, source gates, all existing Effects and old stops. No mutation or replay of the live CMS job. GH-195 is a different acceptance-stage case.

1. Start from the existing publication path for a verified open same-repository descendant PR. Identify its observation explicitly. Keep other callers (create, adoption, implementation and maintenance) strict. Preserve no-extra-remote-read fast exits for commits already proven unmarked under existing rules.
2. At the present marker-range binding point only, when the recorded PR target differs from the exact live target while its published head agrees, permit a fresh binding only with immutable original Git object evidence: snapshot base is an ancestor of live target, and both live target and published branch head are ancestors of the candidate. Missing/malformed refs, changed branch head, divergent target, shallow/incomplete or failed proof remain indeterminate. Read the two fully qualified refs together against verified origin. Recompute the newly introduced range excluding live target and published head; apply exactly existing package-impact classification to any remaining markers. Do not broaden what a fresh or ordinary unmarked push proves.
3. Bind a successful stale-snapshot reconciliation to the captured pair even if its narrowed range has no markers. Use the existing admission/preflight guard to compare both live refs, authority, checkout branch and head before any intent and again before dispatch. Reuse existing receipt reconciliation for dispatching/uncertain/verified Effects. Do not change push method, branch history, attempt limits, auto-retry/stop recovery, or provider-side atomicity. Check #772's optional pushEffectId and shared caller for isolation.
4. Add isolated historical-Git fixtures and injected read-back/Effects tests for the CMS shape (including a published marked docs ancestor and imported marked main history), actually stale candidate, head mismatch, missing evidence, genuinely changed refs before intent or at preflight, newly introduced marked package changes versus verified non-package. Assert exact dispatch and readback counts as applicable. Preserve current unmarked fast-path and historical caller tests. Update the stale-PR-base paragraph of docs/office-process.md. Follow review, type-check/targeted gate, recorded implementation review, actual hosted full build/unit checks, merge and cleanup.
5. No retroactive replay, CMS deployment or publication. After normal Office delivery, any production recovery of the retained incident requires a separately authorized operation.

Independent Codex plan review reproduced the original commit ranges. It required an explicit flag on an unmarked result after rebinding because ordinary unmarked results can already carry live refs. The accepted design preserves both Effect guards.
