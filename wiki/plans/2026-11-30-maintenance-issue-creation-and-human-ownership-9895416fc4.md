---
status: "implemented"
executed: true
evidence: ["server/maintenance/publication/proposal-ownership.ts", "server/maintenance/publication/assign-maintenance-issue.ts"]
source_tool: "repository"
source: "/Users/joe.fusco/.codex/visualizations/2026/11/27/01a21d76-c379-7a81-90c1-ada4a0ddcdb4/612-maintenance-assignment-integration.md"
topics: ["delivery-and-recovery"]
digest: "9895416fc48c007e97402c608efa32e22c7f3f8f396ee99e1f7d0cdf23040880"
---

# Maintenance issue creation and human ownership

Integrate the configured human assignee from Office #593 with the deterministic CMS and Brain publishers in Office #612. Separate issue creation from the additive assignment of an empty issue. Verify the original create writer, canonical issue and chosen human. Preserve existing owners and read back attempted writes after restart.

Retain the saved payload, writer and read-back rules for earlier inline-assigned creates and Brain assignments. A later qualified CMS run can continue an unsent assignment only with the original verified create. Brain must verify the recorded issue and its human ownership before each pickup-card mutation.

Exercise normal and interrupted CMS and Brain entries with injected GitHub responses and reopened stores. Check assignment, intake and recovery behavior together. Independently review the changed behavior, run TypeScript and affected tests, and use hosted build and full tests on the published candidate. The editor, registry, browser and activation decisions keep their existing qualification boundaries.
