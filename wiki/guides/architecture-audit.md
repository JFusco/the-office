# Architecture checks and baseline

Run `pnpm check:architecture` from the repository root before pushing code.
It compares working files, including staged, unstaged and new non-ignored
paths, with the merge base of `HEAD` and `origin/main`. Fetch first if the
remote tracking ref is stale. Supply another ref explicitly with
`pnpm check:architecture <ref>`. Missing or ambiguous ancestry fails the check.

Run `pnpm audit:architecture` to print the current JSON inventory, including
file paths for every group, candidate write and missing direct test. The
inventory is descriptive. Use the comparison command for a pass or fail.

## What blocks a change

| Area | Check | How to address it |
| --- | --- | --- |
| Instructions | Root, server, UI and discovered scopes need a nonempty `AGENTS.md` and sibling `CLAUDE.md` starting with `@AGENTS.md` after comments. | Link each local agreement from the root. Keep one copy of the rules. |
| Layout | No `helpers`, `utils`, `services` or `types` folders or files named `helpers` or `utils` in the scanned code. | Name the operation and its domain. Reviewers check the actual owner. |
| Dependencies | Browser code cannot reach server code. Shared contracts cannot import React or React DOM or reference the checked browser globals. | Pass a contract or a value. Use explicit type imports where only a type is needed. |
| Static cycles | No new self-import, cycle, joining of separate cycles or additional member in a cycle. | Move the required input to the caller or use an existing lower-level operation. |
| Shared definitions | No new top-level declarations in `src/shared.ts`, including another declaration with the same name. | Extend the owning definition or re-export from `src/contracts/`. Review compatibility separately. |
| Unit evidence | New modules with function bodies need a test. Removing the last recognized test also fails. | Import the module in an active test file and exercise the behavior. For indirect coverage, follow the procedure below. |

For a test through a public caller, add a key to
[`exceptions.json`](../../scripts/architecture/exceptions.json) with the exact
source path. Its value must contain a `test` path and a nonempty `reason`
describing which outcome the test verifies. The test must have an import path
to the source. Explain it in the PR. A redundant entry, missing file or broken
path fails. Remove the entry when the module gains a direct test. There is no
blanket exemption for a directory.

Launching a worker or subprocess does not establish an import path. Keep a new
entry point to top-level wiring, pass in handlers from an importable module
and test those handlers directly. Retain a process test for startup and wiring.

The [Quality workflow](../../.github/workflows/quality.yml) checks instruction
pairs even on documentation changes. For code, its architecture job compares
the checked-out PR merge with its first parent. It runs even when prior build
and test results can be reused. Main pushes compare with the prior tip. Each
merge becomes the next baseline. Git-recognized moves retain their previous
identity. Stage moves before checking locally.

## What needs review

Review responsibilities when a feature changes. Keep code for one behavior
together and separate decisions that have independent reasons to change.
File length and growth produce no failures or warnings. The inventory retains
`over300` for comparison with the original audit.

Address every `REVIEW` warning in the PR. Inspect new edges inside a cycle,
new explicit `any` types, deleted shared
definitions, identical substantial function bodies and candidate provider
writes. Review checker, exception and build configuration edits against the
base. A warning does not grant permission to break a rule.

The [scanner](../../scripts/architecture/audit.ts) covers TypeScript and
JavaScript under `server/`, `src/` and `scripts/`, excluding vendored wiki
code and script tests. It recognizes Vitest `tests/unit/**/*.test.ts` and
the registered Node wiki reconciliation test as test inputs. An import and
a recognizable test call show a connection. Review the assertions, failure
cases, historical readers and isolation. A module with only top-level data
or calls can still need a behavioral test.

The import graph uses TypeScript resolution within the scanned files. Explicit
type-only edges are excluded. Ordinary imports are treated as values even
when the compiler can erase them. Literal dynamic imports affect the browser
boundary but do not form static cycles. Computed imports, external packages,
unscanned files and custom loaders can escape this analysis. The browser names
checked are `document`, `window`, `location`, `navigator`, `localStorage` and
`sessionStorage`. A change to compiler resolution needs a matching fixture.

## Choosing delivery imports

Import an existing schema or policy from its owner. For example, use
[stage-result-schema.ts](../../server/workers/stage-result-schema.ts) for worker
result validation and [uncertain-effects.ts](../../server/delivery/pipeline/uncertain-effects.ts)
for the receipt check. Use `import type` when only the coordinator type is
needed. Keep related decisions together. A smaller file or fewer imports
alone do not justify a new boundary.

Use [closeout receipts](../../server/delivery/closeout/closeout-receipt.ts)
to match saved evidence, [stage selection](../../server/delivery/pipeline/delivery-next-stage.ts)
to advance a job and [preparation checks](../../server/delivery/readiness/preparation-checks.ts)
to decide which findings may wait. Producers that only queue work can use
[request admission](../../server/scheduling/enqueue-request.ts) directly.
The dispatcher still owns execution.

The [first delivery changes](../journal/2027-01-01-delivery-dependency-cycles.md)
took 178 of the original 202 files out of static cycles. The
[closeout and scheduling changes](../journal/2027-01-01-delivery-closeout-cycle.md)
removed the 13-file group. The [last four changes](../journal/2027-01-01-delivery-cycle-completion.md)
took the remaining 11 files out of cycles. Recompute membership before
working on another group.

- Use [conflict assessment](../../server/delivery/repairs/conflict-assessment.ts)
  to classify findings. Recovery still checks the original publication and
  repair still verifies the evidence for a retry.
- Keep ordinary and supplemental [major-upgrade verification](../../server/delivery/readiness/major-upgrades/supplemental-evidence.ts)
  together. Reopening a saved correction verifies the earlier QA seal against
  the history preceding that correction.
- Use [automation merge policy](../../server/delivery/readiness/automation-merge-policy.ts)
  to recheck bot qualification. The merge operation retains the final
  [write preflight](../../server/delivery/readiness/automation-authority.ts).

Each smaller group becomes part of the baseline on merge. Restoring a
dependency that joins or grows a cycle fails the check. A new edge between
different members of the same group prompts review. An edge outside a cycle
can pass without a finding.

## Board reads and Effects

The [board and Effects changes](../journal/2027-01-01-board-effects-cycle.md)
keep registration, dispatch and verification with their existing owners.
Use these imports when a reader needs only the shared rule.

| Need | Import from | Boundary |
| --- | --- | --- |
| A lane operation and its exact card key | [lane-operation.ts](../../server/delivery/board/lane-operation.ts) | The lane writer still checks authority and moves the card. |
| The current harness attempt ID | [active-effect-id.ts](../../server/delivery/harness/active-effect-id.ts) | The lookup grants no retry permission. |
| Whether an issue response includes its body | [issue-body.ts](../../server/github/issue-body.ts) | Explicit null counts as present. An omitted body leaves the inventory incomplete. |
| A typed feature refusal | [feature-error.ts](../../server/features/feature-error.ts) | Recovery still owns classification. Effects still requires an approval binding for enrolled delivery. |

## Review ownership across the project

Start with one decision. Trace where a caller gets its answer, who can
change that answer and which test proves the outcome. Keep one rule with
the domain that owns it. Share it when another caller needs the same rule.
Keep separate actions with different permissions or failure handling
independent. A cycle can point to an ownership problem. Its presence alone
does not establish one.

### Organization review on 2027-01-01

At [cca79b83](https://github.com/JFusco/the-office/commit/cca79b8379d7e1f6b3f59997c17efeba830f5a41),
the three instruction pairs passed. The [server](../../server/AGENTS.md)
and [UI](../../src/AGENTS.md) maps covered all 23 server and 15 source
directories with scanned files. The inventory covered 1,767 server files,
280 files under `src/` and 52 scripts. It found no prohibited names,
browser-to-server dependencies or checked contract violations. Four
existing groups had circular imports.

Of 2,010 files with function bodies, 401 lacked a recognized direct unit
test import. Some have other evidence. For example, the five initiative UI
files had none, while the [browser scenario](../../tests/browser/initiative.spec.ts)
exercises pausing and resuming. Of the tests under `tests/unit/ui/`, 53
sat directly in that folder. Keep cross-cutting checks such as the
[UI source guard](../../tests/unit/ui/ui-source-guard.test.ts) there.
Put a domain test in its matching folder, as in
[work](../../tests/unit/ui/work/provider-observation.test.ts). Check references
in scripts and guides before relocating an older test.

These are examples traced by hand. Other areas received static checks only.

| Decision | Caller and owner | Evidence and review outcome |
| --- | --- | --- |
| Initial notice settings | At the review revision [channel](https://github.com/JFusco/the-office/blob/cca79b8379d7e1f6b3f59997c17efeba830f5a41/server/conversations/channel-notice.ts#L14) and [person](https://github.com/JFusco/the-office/blob/cca79b8379d7e1f6b3f59997c17efeba830f5a41/server/conversations/notifications.ts#L18) settings created the same saved defaults. Goal settings also used the person initializer. | Prioritize [one server initializer](https://github.com/JFusco/the-office/issues/2719). Check [both setup paths](../../tests/unit/conversations/notifications.test.ts) and preserve per-project state. The duplicate detector missed these one-statement functions. Search for creation of the field as well as the function name. |
| Merge permission | [Stage acceptance](../../server/delivery/pipeline/accept-stage-result.ts) and [operator approval](../../server/delivery/readiness/approve-merge.ts) both use [the policy ceiling](../../server/delivery/readiness/merge-ceiling.ts). | Keep the rule in readiness. [Tests](../../tests/unit/delivery/readiness/merge-ceiling.test.ts) cover a human-only project even with an approval. |
| Slack workspace shown in settings | [The form](../../src/office/settings/SlackNoticesForm.tsx) reads [the shared policy](../../src/shared.ts) and displays a fallback when absent. | The [settings test](../../tests/unit/ui/settings-panel.test.ts) checks the supplied workspace. When defaults change, also check a missing policy. Displaying a fallback must never authorize a send. |
| Direct test recognition | [The comparison](../../scripts/architecture/compare.ts) uses imports recognized by [the audit](../../scripts/architecture/audit.ts). | [Fixtures](../../tests/unit/tooling/architecture/compare.test.ts) distinguish a runtime import in an active test from a type import or skipped test. Review the assertions separately. |

### Follow-up priorities

1. [QA report paths](../journal/2027-01-01-qa-report-paths.md) now use
   [one containment check](../../server/store/artifact-containment.ts).
   Import it directly for an existing path that must resolve below a root.
   Keep [report retention](../../server/qa/save-report.ts),
   [evidence refusals](../../server/qa/report-evidence.ts) and
   [sign-in record requirements](../../server/qa/sign-in-wait.ts) with
   their callers. Containment alone does not prove ownership or allow access.
2. [WorkLink](../../src/work/WorkLink.tsx) now owns the choice between
   a link and a plain label for [Azure operations](../../src/work/AzureOperations.tsx),
   [ticket details](../../src/work/TicketDetail.tsx) and the
   [queue ticket PR](../../src/work/QueueTicketDetail.tsx). Keep URL selection
   with the screen. Queue evidence also supports relative Office artifact
   URLs and needs its own rendering. See the [decision](../journal/2027-01-01-work-links.md).
3. Share the paginated marker lookup in [parking](../../server/delivery/parking/park.ts)
   and [closeout](../../server/delivery/closeout/closeout.ts) when that behavior changes.
   Each action retains its own guards and write.

Leave [project key compatibility](../../tests/unit/office/ticket-key.test.ts),
[worker failure handling](../../tests/unit/workers/provider-limit.test.ts)
and [checkpoint timing](../../tests/unit/scheduling/coordination.test.ts)
intact. Their import graphs alone do not justify changing the registry,
error class or schedule.

## Baseline on 2027-01-01

Measured at [41d95496](https://github.com/JFusco/the-office/commit/41d954965bf2359c88c8143ecc918daddb6100eb)
before adding the checker. These figures describe the original tree and
are never used as permanent allowances.

| Observation | Result |
| --- | --- |
| Source inventory | 2,079 files, including 1,990 with implemented functions |
| Prohibited names, browser-to-server paths and contract violations detected | 0 |
| Static cycles | Six groups of 3, 3, 3, 4, 20 and 202 files, all in the server |
| Files over 300 lines | 25 total across 16 server, 6 UI and 3 script files, including type-heavy modules |
| Shared declarations | 82 in `src/shared.ts` across 1,593 lines |
| Modules lacking a recognized direct test import | 403 across 314 server, 69 UI and 20 script files. Some have indirect coverage. |
| Explicit `any` annotations and assertions | 635 occurrences in 189 files |
| Repeated bodies | One pair of exact matches with at least three statements and 150 characters |
| Literal write candidates | 27 Git or GitHub operations and three Office CLI requests |

### Interpreting the 403 test findings

Following recognized imports from tests reached 363 of these files indirectly.
A path through a large cycle may exist even when a test never calls the module.
The remaining 40 include 16 UI files, 17 scripts and seven server files.
Browser scenarios and CLI invocations need separate inspection.

Six of the seven server files have relevant tests outside the import graph.
[Startup](../../tests/unit/office/runtime-startup.test.ts) exercises the entry
point and service lock. [CLI requests](../../tests/unit/conversations/recheck-cli.test.ts)
and [CMS handoff](../../tests/unit/office/http/cms-source-handoff-cli.test.ts)
exercise both command paths. [Thread messages](../../tests/unit/workers/session-context-thread.test.ts)
and [document extraction](../../tests/unit/knowledge/artifacts/extraction.test.ts)
exercise the worker and extraction child. The remaining
[CMS handover script](../../server/office/handover-cms.ts) names a single
project and an absolute local path. It performs file writes on load. Confirm
its current owner and use before changing it. Avoid importing it in a test
against a real home directory.

### Findings to act on when touching these paths

1. **Avoid expanding delivery cycles.** The largest group grew from 199 to 202
   files across the five code merges ending at this baseline. Replaying the
   checks flagged [2652](https://github.com/JFusco/the-office/pull/2652),
   [2662](https://github.com/JFusco/the-office/pull/2662) and
   [2670](https://github.com/JFusco/the-office/pull/2670) for joining that
   group. All five met the size and test evidence checks. A smaller cycle runs
   from [projects](../../server/office/projects.ts) through
   [ticket keys](../../server/office/ticket-key.ts) and
   [project bindings](../../server/office/project-bindings.ts) back to projects.
2. **Keep coordinators small.** [GitHub delivery](../../server/delivery/pipeline/github-delivery.ts)
   has 104 distinct local static dependencies and 147 branch points.
   [App](../../src/office/App.tsx) has 159 branch points despite being under
   300 lines. These counts include conditionals, loops, cases and catches.
   Use them to locate decisions during review.
3. **Reuse comment lookup.** [Closeout](../../server/delivery/closeout/closeout.ts)
   and [parking](../../server/delivery/parking/park.ts) repeat the paginated
   lookup by marker. The markers and write guards differ. When changing this
   behavior, share the lookup and keep the guards with their owners.
4. **Check provider evidence.** The 27 detected provider operations have
   corresponding harness or GitHub Effect paths. The three HTTP POSTs go to
   Office endpoints. For example, [assignment](../../server/github/assign-unowned-issue.ts)
   dispatches through the [GitHub write boundary](../../server/github/identity/write-boundary.ts)
   and [Effects](../../server/store/effects.ts). Literal CLI and fetch checks
   cannot prove that every caller, wrapper, GraphQL operation or injected runner
   uses Effects. Inspect changed writes and their read-back tests directly.
5. **Check older records and UI decisions.** [Previous release tests](../../tests/unit/store/previous-release-state.test.ts)
   exercise multiple storage readers. [Provider observation tests](../../tests/unit/ui/work/provider-observation.test.ts)
   check consistent views of one snapshot. Retain the existing
   [ticket identity](../../tests/unit/tooling/ticket-identity-ratchet.test.ts)
   and [UI source](../../tests/unit/ui/ui-source-guard.test.ts) checks. These
   samples cannot certify every domain, control or historical record.
