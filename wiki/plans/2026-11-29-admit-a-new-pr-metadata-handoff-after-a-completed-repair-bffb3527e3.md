---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/publication/metadata-flow.test.ts"]
source_tool: "repository"
source: "/var/folders/j6/ns8v4yrn5kq61phl2ffhrt1m0000gs/T/office-wiki-820-brwqo_vh/repeat-pr-metadata-handoff.md"
topics: ["delivery-and-recovery"]
digest: "bffb3527e34cb540b4554b412d19ee7c02a45ceea323079a6a179fa1514b9080"
---

# Admit a new PR metadata handoff after a completed repair

## Scope

Deliver the bounded repeat-admission and operator-fallback slice in JFusco/the-office#820. Keep automated attribution for a prior PATCH in JFusco/the-office#614.

## Implementation

1. Require a finished repair and its verified publication Effect for the same job and pull request before a later head can take a new repair.
2. Archive the complete prior binding and bind the new attempt in one store transaction. Refuse another handoff for each previously attempted exact head. Leave CI ownership and earlier Effects intact.
3. Retain the standard operator decision and fresh review path for a description whose edit attribution cannot be proved.
4. Verify with a reopened isolated store, an earlier unfinished attempt, an existing human-edit park/resume path, and the CI publication tests.
