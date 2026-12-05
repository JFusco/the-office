---
status: "implemented"
executed: true
evidence: ["JFusco/the-office#1323; tests/unit/maintenance/brain/retired-completion.test.ts"]
source_tool: "repository"
source: "Issue 1323 implementation plan"
topics: ["delivery-and-recovery"]
digest: "b68edc96755e67bdf45e9313797999157a25aef427b3c1d6292689d96d55493a"
---

# Reconcile later native Brain completion

Implement a separate proof path for a retired incomplete-history attempt. Bind the
native date, run, original author and publication, verify the canonical completion
report and merged bytes, and verify capture dispositions and publishing cleanup.
Keep active work and unsettled Effects blocked. Record completion separately from
historical execution coverage; preserve errors, retirement and retry history.
Update the Office views and document the boundary. Test positive, refusal and
race cases, deliver through the checked PR, then deploy only through the idle
service gate and read back the original run and next nightly schedule.
