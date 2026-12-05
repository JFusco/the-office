---
status: "implemented"
executed: true
evidence: ["JFusco/the-office#1336; server/delivery/pipeline/approach-applies.ts"]
source_tool: "repository"
source: "Issue 1336 implementation plan"
topics: ["delivery-and-recovery"]
digest: "c98e01aed4de23eb2169d262566dac2fb74d756c6a51a212998fa15e9ed35a3d"
---

# Keep a developer's blocked verdict at implement

A blocked implement delivers no candidate to review, so acceptance stops recording its
approach and the approach guard no longer runs on it. A hands-off project parks a
blocked implement that asks for a decision through the ordinary park, with the worker's
reason. Any other project stops the job on the worker's own blocker. A blocked result
at any other stage keeps its approach and the guard. One blocked implement keeps the
guard: one that names structured prerequisites, on a hands-off project, for a job the
refusal park takes. That park starts from the guard's rejection and is the only route
that saves a blocked worker's prerequisites on the job. Put the rule in one small
module with its own test, and keep the change in acceptance to a call site. Update the
process document in the same delivery.
