---
status: "implemented"
executed: true
evidence: ["32550851; server/delivery/closeout/covered-alert/history-source.ts"]
source_tool: "codex"
source: "JFusco/the-office#1116"
topics: ["delivery-and-recovery"]
digest: "031b8b611d434732b0478f8b6ffa99405e639981be50e5a839dc72a0ae163a69"
---

# Verify a covered alert against an exact target missing locally

1. Pin the configured repository, target branch and provider commit throughout each observation. On the queued path, bind the fixed alert episode and the eligible covering deliveries, then require exactly one owner.
2. Read complete local objects offline. For missing history, use a private, self-contained bare repository and the existing GitHub read login. Fetch the exact target and any necessary numbered pull-request head there, verify their IDs, and reuse those objects across the observation. Bound the evidence, elapsed time and fetch count. Clean up after a successful or refused proof.
3. Apply the same Git first-parent, full-diff, lockfile and recurrence checks on both sources. For multi-commit single-parent landings, use the before and after commits of the exact target update to establish which changes landed together.
4. Recheck the target at binding, write and retirement boundaries. An inconclusive read keeps the original pending and preserves the diagnostic, observed work and existing Effects.
5. Exercise stale checkouts and linked candidates in offline fixtures. Cover exact attribution, target movement and ambiguity, read limits and cleanup, and preservation of verified Effects. Run focused checks and full integrated build and unit tests before merge.
