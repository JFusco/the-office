---
status: "implemented"
executed: true
evidence: ["server/workers/claude-session-inventory.ts"]
source_tool: "Codex"
source: "JFusco/the-office#923"
topics: ["session-evidence"]
digest: "6f89c99c49a678fc0564361dcb34164424dc3eac8b3a0352350811510f30f79f"
---

# Office #923 · Claude active-session inventory

## Evidence

Office requests the native combined list for a live ownership check. The saved metadata receipt and an independent active-only observation identify 21 unique live IDs whose status and working directories verify. Only two stopped background rows and one done background row were excluded by the active command, and all three lacked an activity status. Claude Code 2.1.332 help and the [official CLI reference](https://code.claude.com/docs/en/cli-reference) describe the active interactive/background list and extended history switch. The [agent-view state reference](https://code.claude.com/docs/en/agent-view#read-session-state-from-a-script) distinguishes session task state from process activity: working may be process-idle between autonomous steps, blocked awaits input, done may still have a live process, and failed/stopped describe ended tasks.

## Design

Use a single existing read-only native invocation, `claude agents --json`, with the same timeout and failed-source handling. No historical fallback, second concurrent snapshot, model or transcript is needed for this change. Leave the existing independent, authorized context-enrichment path and other provider sources intact. Extract metadata parsing into a focused workers module and retain the existing claudeSessions export for historical callers.

An active answer must be an array with unique, plausible full session IDs and absolute working directories. The official List sessions as JSON contract includes background tasks still working or blocked after their process exits. For kind=background with state=working or blocked and both process fields absent, use the task state as active or waiting. An unbound short job ID alone cannot identify a live Office session. When a PID is present it must be positive and the activity valid. Legacy status-only rows remain supported. Refuse conflicting session or background-job identities before filtering history; a waitingFor field cannot establish ownership by itself. Preserve legacy idle, waiting, working, running and busy mappings when task state is omitted. For documented background task states, keep working with idle process as active and blocked with idle/waiting process as waiting. A done session may remain alive and idle. Reject inconsistent process/task evidence or unfamiliar states, rather than losing a possible owner. Preserve compatible mixed historical arrays on the existing parser entry point: ended done/failed/stopped rows without activity or process evidence can be omitted there. An unexpectedly returned terminal record without activity in the active-only list fails closed. Duplicate identity, a terminal/live conflict, wrong JSON, or a malformed live row leaves the entire Claude source incomplete. Diagnostics identify only the failure class. Never include row payloads.

Test the native command arguments and timeout and both actual SessionBridge outcomes with injected metadata-only dependencies and synthetic rows. Cover historical mixes, valid old and new active shapes, stopped/failed/done history, task/process status conflicts, reappearing owner, duplicate ID and malformed siblings in either order; no partial source on an error. Verify a clean valid active list can open the existing startup gate and that a later malformed observation still fails closed. Retain existing ownership, startup latch, Riley, dashboard policies and live data. Record the source-qualified plan, implementation review, exact-head focused/type and hosted CI, then guarded merge and cleanup. Release and live operation remain with the existing release owner.

Independent review accepted the provider’s documented process-exited background forms. Add working/blocked rows without process evidence alongside an ordinary live row, an incomplete live identity and contradictory inputs. Source: https://code.claude.com/docs/en/agent-view#list-sessions-as-json
