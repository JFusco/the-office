---
status: "implemented"
executed: true
evidence: ["server/knowledge/outcomes/comparison-inputs.ts, server/jira-azure/production/promotion-pr.ts, docs/write-ownership.md"]
source_tool: "Codex"
source: "Office harness audit, Phase 7"
topics: ["delivery-and-recovery"]
digest: "94affc5274f90d0b41954a9faca35dc706abac552fec590c8158664e67b7abc6"
---

# Reuse evidence and give each write one owner

**Priorities 6 and 7.** Reuse passing checks only for matching code, base, command, environment and acceptance criteria where independent reruns are optional. Keep required technical review, QA, CI and current revision checks. Test a clean edit and a changed revision with a seeded defect. The audit found no universal reviewer after every tool call.

Map each GitHub, Jira, Azure, CMS, Brain and Slack action to one authorized writer. Prefer the existing Effects ledger for repeatable provider actions. Keep native publication with its named owner and verify its receipt. The Office owns final acceptance. Exercise concurrent attempts, interrupted writes and late receipts. Advance only when stale evidence is refused and one action cannot be dispatched twice.

**Phase 7** · Check optional evidence against repository, revision, base, command, environment, acceptance criteria and output identity. Missing or stale proof requires a rerun. Preserve [independent validation](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/delivery/harness/validate-stage.ts#L24), QA and CI. Compare decisions before skipping any optional check. Test a seeded defect after changing one input. [Effects](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/store/effects.ts#L53) prevents a second dispatch for one intent. Test whether reordering tickets after an uncertain [Azure promotion](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/jira-azure/production/promotion-pr.ts#L49) can give the same operation a different identity. This is an open question. Verify one dispatch under simultaneous attempts and late receipts. Keep Brain publication native, Office acceptance independent, Slack on its durable sender and human production approval intact.
