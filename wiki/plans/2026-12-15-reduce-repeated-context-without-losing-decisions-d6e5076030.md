---
status: "implemented"
executed: true
evidence: ["server/overlord/investigation/session.ts, server/workers/worker-runtime.ts, server/features/discovery-prompts.ts"]
source_tool: "Codex"
source: "Office harness audit, Phase 6"
topics: ["session-evidence"]
digest: "d6e50760307de4386b59c7d06f6612c7a6c79f4c4d38059386a7e5368acae463"
---

# Reduce repeated context without losing decisions

**Priorities 4 and 5.** Keep common instructions short. Give a worker the goal, acceptance criteria, general tools, evidence references and effective budget. Load detailed provider policy and role procedures on demand. Move label lists and interactive release steps out of routine worker prompts while keeping ownership rules visible in AGENTS.md and its CLAUDE.md import.

GitHub already compacts settled results. Jira uses recent-message windows, feature planning can include a full conversation and Overlord can cut through a log record. Pin user corrections, prohibitions, open findings, exact revision and uncertain writes. Save large output once and retrieve it by reference. Test a correction older than the window and recovery after a checkpoint crash.

Use the existing TypeScript scheduler, claims, Zod schemas and native Codex and Claude workers. Ajv validates Overlord results. The audit found no A2A SDK or DBOS orchestration dependency. Keep compatible readers. Return the verdict, evidence IDs, open findings, uncertain effects and next action. Advance only if a fresh worker can resume correctly without the full transcript.

**Phase 6** · Reduce repeated context while retaining decisions. [Worker runtime](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/workers/worker-runtime.ts#L118), [Jira](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/jira-azure/prompts/jira-stage.ts#L53) and [feature discovery](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/features/discovery-prompts.ts#L21) are separate prompt surfaces. Keep user corrections, open findings, revision and unsettled receipts. Remove repeated CI project context only once the shared assignment covers it. Preserve ownership in AGENTS.md and the CLAUDE.md import. In [Overlord](https://github.com/JFusco/the-office/blob/5f92bade10d7d3029414121ea9caea193d049be8/server/overlord/investigation/session.ts#L42), retain complete records with a scoped reference for large output. Test a correction older than 30 messages and an interruption on each side of saving a tool result. A fresh worker must resume without repeating a write.
