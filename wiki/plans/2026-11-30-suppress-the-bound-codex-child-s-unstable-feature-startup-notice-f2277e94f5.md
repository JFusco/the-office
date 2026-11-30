---
status: "implemented"
executed: true
evidence: ["server/workers/bound-codex.ts"]
source_tool: "codex"
source: "/Users/joe.fusco/.codex/visualizations/2026/11/27/01a21d76-d699-78f3-9399-dc0bc6970d51/922/bound-codex-startup-notice.md"
topics: ["delivery-and-recovery"]
digest: "f2277e94f5dd0e4b3ee2d04f0039a7d49bf0f80da5800ce789d7fdcaa4c4b7f5"
---

# Suppress the bound Codex child's unstable-feature startup notice

The release owner observed Accessibility GH-34 launch the pinned Codex model, then retained three isolated 0.171.0 CLI receipts. A single startup warning about inherited chronicle appeared as item.completed/error immediately before turn.started. The existing strict result parser rejected that stream. An otherwise identical native child with suppress_unstable_features_warning=true produced the regular sequence accepted by the same parser.

Add the two argv tokens -c and suppress_unstable_features_warning=true to the model-child arguments returned by boundCodexArguments. Keep this addition after inventory collection, outside the shared restrictions passed to codex mcp list. WorkerRuntime already selects these extra arguments only for an approved bound writer. Leave host files, feature settings, process sandbox, approvals, model, effort, output schema and ordinary routes intact. Preserve the strict result parser exactly and keep existing live job recovery with the operator.

Use an injected executable to capture the actual bound model invocation and assert exactly one child setting, absent from inventory. Exercise an ordinary Codex route with its existing shared argument builder and assert it receives no override. Encode the sanitized native event ordering in a focused isolated fixture. Use a fake session and result, cover the rejected warning prelude and accepted positive pair, and check real provider error, failed terminal turn, pending action, and partial turn remain rejected. The new test never calls a provider or a customer job. Reuse the owner's isolated CLI receipts for CLI-specific qualification. Update the wiki decision record and run the local type-check and focused tests, then independent exact-head review and hosted production build and full macOS suite before merge.
