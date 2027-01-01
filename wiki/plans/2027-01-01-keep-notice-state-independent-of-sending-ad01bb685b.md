---
status: "implemented"
executed: true
evidence: ["server/conversations/notice-state.ts", "tests/unit/conversations/notice-state.test.ts", "tests/unit/scheduling/coordination.test.ts", "tests/unit/conversations/slack/reread-uncertain.test.ts"]
source_tool: "codex"
source: "JFusco/the-office#2719"
topics: ["context-wiki-and-ci"]
digest: "ad01bb685b36fe6ae308b8960109cedebcf535b9964076aa765391e444eb9437"
---

# Keep notice state independent of sending

## Apply the same ownership test throughout the Office

- At `cca79b83`, check the root and scoped agreements, domain maps and paired Claude imports. Use `pnpm audit:architecture` for the scanned inventory and Graphify 0.9.105 for orientation. Inspect source and test placement, static dependencies, shared definitions and repeated behavior. Distinguish automated checks from manual sampling and direct test imports from assertions that prove behavior.
- For this pass, sample one decision in each of four areas including notice setup across conversations, leadership and scheduling, delivery readiness consumed by the pipeline, shared notice policy displayed in the UI, and the architecture check's recognition of direct tests. Trace each decision from callers through its owner to its outcome and test. Check for repeated policy, compatibility risks and independent reasons to change.
- Supplement the inventory with targeted source searches. Its exact-body detector requires at least three statements and 150 characters, so neither notice initializer qualifies. Search `server/` for `notices ??=`, `noticeState` and the `Verndale` defaults, then inspect the matching callers. Distinguish browser display fallbacks from server state creation.
- Keep the full per-file inventory and sampling report with the local review evidence. Record the revision, automated coverage, sampled decisions, owners, callers, tests, evidence, limitations and priorities in `wiki/guides/architecture-audit.md`. Finish when each listed area has a trace or an explicit sampling limitation, and identify remaining areas as unsampled. Keep the historical baseline intact. File length, directory names, warning totals and cycle membership alone do not establish defects.
- Keep this broader audit independent of issue 2719. Propose demonstrated follow-ups as separate, independently reviewed issues. Add no analyzer, threshold or enforcement rule.

## Select a cohesive change for issue 2719

Channel and person notices independently initialize identical saved policy. Divergence would make defaults depend on which caller runs first. Slack confirmation and scheduling also load the sender solely to reconcile saved deliveries. One small conversations module can own these two state operations without importing dispatch or channel-specific policy. Removing a cycle is incidental.

Keep routing, validation, authorization, policy changes, provider calls, Effects, recovery and scheduling decisions with their current owners. Preserve existing functional contracts and saved data. Exclude feature changes, migrations, UI changes, audit-rule changes, project registry changes and worker changes.

### 1. Review and establish the baseline

- Before editing code or tests, obtain independent Opus and Fable reviews, resolve material findings and have both recheck the same final plan. Use the review workflow for Opus and the independent Fable review of the same draft.
- Trace initializer and reconciliation imports, including tests and re-exports. Confirm the two server initializers and the existing Slack and tick call sites against the implementation base.
- Run the existing isolated notification, Slack delivery read-back, uncertain reread, goal, maintenance and coordination suites. Use `pnpm exec vitest run <test-path>` from the root with the relevant paths under `tests/unit/`.
- Establish passing characterization tests in `tests/unit/conversations/notice-state.test.ts` through the current exports before moving production logic. Use isolated stores and typed synthetic notices and deliveries. Cover channel-first and person-first setup, exact defaults, reuse of existing state and independence between stores. Include the reconciliation cases below. Missing coordination, notices or deliveries must remain uninitialized by reconciliation.

### 2. Establish one server initializer

- Create `server/conversations/notice-state.ts` with only a type import for `Store`. Move `noticeState` unchanged, preserving lazy per-store creation, existing object identity, disabled policy, recipients `both`, workspace `Verndale`, empty mappings, empty `enabledAt` and fresh entries.
- In `channel-notice.ts`, remove the local `notices` function and use the shared initializer in configuration and queueing. Preserve validation order, channel versioning, cancellation and authorization.
- Import `noticeState` directly in `notifications.ts` and `server/leadership/goal-notice-settings.ts`. Re-export the same binding from `notifications.ts` for `observe-github-merges.ts` and `assignment-poll.ts` (both also queue notices) and the existing tests for `observe-github-merges`, `slack/reread-uncertain`, `delivery/intake/dependency-bots/settle-major`, `scheduling/assignment-poll-inventory` and `triage/work-authority`. Assert binding identity. Keep their current imports. Preserve all unrelated exports.
- Keep policy, authorization and queueing outside this state module. Point the initializer tests directly at the new owner and rerun affected tests. Introduce no wrapper, mutable singleton, general utility, service, dynamic import, shared shape, configuration or store change.

### 3. Move saved-confirmation reconciliation

- Move `reconcileNoticeConfirmations` unchanged into `notice-state.ts` as a separate function. Preserve optional-state reads, exact request-ID matching and selection of the first confirmed matching delivery. A superseding delivery alone does not confirm the original notice.
- Import the function directly in `server/conversations/slack.ts` and `server/scheduling/coordination-tick.ts`. Preserve Slack's confirmation, conditional completion Effect reconciliation, notice reconciliation, replacement settlement and confirmation event order. Keep tick reconciliation after the disabled and paused returns and possible poll enqueue, before the runtime-only branch.
- Move the characterization test's reconciliation import to the new owner. Search again for consumers of the old export. Remove it from `notifications.ts` once none remain. If a concrete compatibility consumer is found, preserve the binding and document that consumer.
- In the direct test, distribute `uncertain`, `working` and `blocked` across a mixed batch containing a legacy merge notice without `kind`, a goal and a maintenance notice. Without invoking a sender, verify each becomes `sent` with its first confirmed matching permalink. Include mismatched IDs, unconfirmed deliveries and unchanged `queued`, `cancelled` and `sent` entries. Preserve other fields and delivery records. Assert one recorded `notices-reconciled` event with the existing message and role for the changed batch, and no mutation or additional event on repetition or a no-op.
- In `tests/unit/scheduling/coordination.test.ts`, use an eligible saved notice with a confirmed delivery. Check the disabled tick and then the paused tick before the enabled, unpaused tick so the paused case has work it could incorrectly reconcile. Verify the saved status and permalink after the active tick without dispatch.
- Reuse `tests/unit/conversations/slack/reread-uncertain.test.ts` to verify saved notice confirmation, preserved evidence, resolved outbox, one read and zero sends. Retain the existing synthetic receipt, failed read-back, authorization, recovery and dispatch-count checks. No live provider calls or messages.

### 4. Verify ownership and delivery

- Rerun the focused suites against the direct owner and existing callers. Review the diff and TypeScript results. Confirm one server initializer, both reconciliation callers using the same function, no runtime import in the new owner and unchanged send authority.
- Compare the descriptive `pnpm audit:architecture` inventories before and after. Confirm `notifications.ts` still statically imports `slack.ts` and the two no longer share a reported static cycle component. Together these establish removal of the return path within the scanned static graph. Investigate any remaining path without widening the change solely to remove cycles.
- Run `pnpm check:architecture` from the root before any push. Require a passing comparison and address every `REVIEW` item in the PR. Keep hooks enabled and avoid concurrent local gates.
- Archive the executed plan and decision evidence with the applicable journal and topic updates. Run `node scripts/wiki/discover-plans.cjs` and `node scripts/wiki/check.cjs` before completion.
- Require recorded PR review and successful hosted Quality verification, including architecture comparison, build with TypeScript and full macOS unit tests, allowing the workflow's supported evidence reuse. Hold on changed behavior, failed checks or unjustified ownership. Revert the bounded change together if necessary. No deployment.
