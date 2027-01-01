---
status: "implemented"
executed: true
evidence: ["scripts/architecture/check.ts", "tests/unit/tooling/architecture/", "wiki/guides/architecture-audit.md"]
source_tool: "codex"
source: "JFusco/the-office#2684"
topics: ["context-wiki-and-ci"]
digest: "c87d78f804ef7b9e0a356601793c316d3365154bf84b65a32f6d1e3d4b466463"
---

# Baseline audit and first architecture checks

Audit the root, server and UI agreements against the current source. Ask Opus
and Fable to assess the checks before implementation. Measure size, repeated
logic, dependency cycles, shared definitions, layout, tests and provider writes.
Replay recent changes before choosing enforcement. Use the Git base to contain
new debt without requiring broad refactoring. Keep uncertain findings visible
for review. Connect the local check to Quality, verify each Claude import,
and ship focused fixtures, measured findings and the three instruction updates.
