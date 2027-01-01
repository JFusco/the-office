---
status: "implemented"
executed: true
evidence: ["server/delivery/board/lane-operation.ts", "server/delivery/harness/active-effect-id.ts", "server/github/issue-body.ts", "server/features/feature-error.ts", "tests/unit/delivery/attempts/retry-entry.test.ts", "tests/unit/store/effects.test.ts"]
source_tool: "codex"
source: "JFusco/the-office#2714"
topics: ["context-wiki-and-ci"]
digest: "456f73a175669e8306b03750475deb6a4a7cdceb3d2fc2e107eebb1b1b35b9a3"
---

# Break the board and Effects cycle in four increments

## Scope and prerequisites

- [ ] Address JFusco/the-office#2714 at `d7d958035d5d18831a25c1b2a8d1d36773397e11`. Obtain and adjudicate separate Opus 5.6 and Fable 5.2 plan reviews before implementing or editing tests.
- [ ] Remove the 20-file static cycle with 32 internal edges. Preserve the exact memberships of the notifications, projects, workers and scheduling groups, respectively 4, 3, 3 and 3 files. Keep all 202 members of the historical delivery cycle outside cycles.
- [ ] Preserve provider operations, persistence, authorization, scheduling, policy, retry budgets, evidence formats, dispatch order, approval, configuration and deployment. Retain public runtime and type exports, signatures and constructor identity. Use no delayed imports, generic utility layer, injection scheme, file-length rule or architecture exception.

`store/effects.ts` calls `featureEffectGate` through delivery binding and enrollment. Enrollment reaches failure recovery for an error class. Improvement intake reaches employee draft recovery and Harper's instruction coverage, which import writers for three independently useful declarations. Move those four declarations to their domain owners. Keep the feature and improvement gates, approval binding checks and uncertain-write handling in place.

## Baseline and verification for every increment

- [ ] Use one independently verifiable commit per increment in one PR. Before each move inspect direct consumers, mocks, source-text assertions and top-level initialization. Run each characterization against the existing exports before moving its declaration. Run the same cases and assertions unchanged afterwards. Repeat the relevant focused runs immediately before and after each move. Add direct-owner imports and forwarding identity assertions once the owner exists.
- [ ] Use strict TypeScript, isolated stores, injected provider fakes and exact call counts. Run focused tests from the root with `pnpm exec vitest run <test-paths>`. Use existing fixtures outside the edit scope as read-only verification inputs. Never exercise live providers.
- [ ] Capture the original architecture inventory and graph. Use `audit` and its graph to count distinct eager edges within each residual component. Record exact memberships at every checkpoint. Verify the other four groups and historical exclusions throughout.
- [ ] Before source edits, capture the complete output and exit status of `node scripts/model-launches/audit.ts`. The reported baseline of 312 classified, seven unmapped, four stale and exit 1 is provisional. Require a complete report. Compare classifications and outstanding mismatches after each increment by file, kind, key, multiplicity and classification, excluding line offsets, and compare exit status. An incomplete scan cannot establish equivalence. Leave unrelated entries alone.
- [ ] Compare moved declarations byte for byte with the base. Check original export keys and initialization before and after in fresh Node processes using `node --import tsx` as in `scripts/install-service.mjs`. Set an empty disposable `OFFICE_DATA_ROOT` and isolated `CODEX_HOME` before importing application modules. Avoid service entry points and installed Office data. Check forwarding identity within one module graph, public type imports with TypeScript, expected transitive changes, retained mock behavior and absence of runtime imports or return paths in every new owner.

## 1. Board lane identity

- [ ] Move `LaneOperation` and `laneEffectKey` unchanged from `server/delivery/board/lane-effect.ts` to `server/delivery/board/lane-operation.ts`. Import `ProjectCard`, `StatusField` and `StatusTarget` as types only. Keep local uses and named forwarding exports at `lane-effect.ts`, including the interface as a type.
- [ ] Import the key directly from its owner in `server/delivery/board/read-status-effect.ts` and `server/initiative/draft-card.ts`. Keep other consumers on their existing paths. Leave `laneWrite`, `moveCardOnce`, card guards, dispatch, revision binding and preflight reconciliation unchanged.
- [ ] In `tests/unit/delivery/board/lane-operation.test.ts`, characterize exact keys using colon-containing operation and item IDs and additional operation fields. Confirm the forwarding export and owner reference the same function.
- [ ] Run the following existing fixtures before and after both increments 1 and 2. Paths are relative to `tests/unit/`. Use `delivery/attempts/base-preflight-board.test.ts` for ordinary persisted Status writes, `delivery/recovery/later-board-preflight.test.ts` for sibling reconciliation across restart, and `delivery/attempts/retry-entry.test.ts` for revoked-employee scheduler recovery. Keep these fixtures unchanged except for the bounded employee case in the next step.
- [ ] Retain the lane-effect, original-status-readback and board-preflight fixtures for their respective dispatch, stopped-card and pre-worker recovery behavior. Cover the missing `registeredStatusEffect` contract in `tests/unit/delivery/board/read-status-effect.test.ts` using isolated saved rows. Exercise a valid base attempt, a valid retry after an undispatched rejection, multiple sent attempts and mismatched target or payload. Preserve the guarded ordinary option-only settlement and the correlated mutation receipt and exact revision required for resumed sibling settlement. Verify uncertainty and no additional dispatch on failed proof.
- [ ] Confirm only `lane-effect`, `base-preflight-status` and `read-status-effect` leave the component. Expect **17 files and 23 internal edges**.

## 2. Current harness attempt

- [ ] Move `activeEffectId` unchanged to `server/delivery/harness/active-effect-id.ts` with a type-only `Store` import. Keep its local use and named forwarding export in `harness/effect.ts`. Import the owner directly in `initiative/draft-card.ts` only. Leave the already acyclic status reader on the forwarded harness export.
- [ ] Keep the ID-aware guard symbol and guard execution in `effect.ts`. Preserve `settleNotLanded`, settlement timing and proof, retry limits, write guards and read-back. Attempt selection grants no retry authority. Leave the broader `subjectEffects` inventory untouched.
- [ ] In `tests/unit/delivery/harness/active-effect-id.test.ts`, cover missing base, consecutive rejected preflights, first gap, stale suffixes, dispatched rejection with and without `notLandedAt`, prepared, dispatching, uncertain and verified attempts. Assert lookup order, absence of mutations and identity through both imports.
- [ ] Preserve the two reader contracts separately. `registeredStatusEffect` considers every matching base and retry row, returns no intent when none was sent, and refuses multiple sent rows or a single sent row that fails the existing active-ID and identity checks. The employee reader validates the selected intent for each distinct open draft card against the initiative, job, stage, head, target, authorization, expected key, dispatch and payload. Other dispatching or uncertain writes linked to the job or issue block recovery. Additional settled rows alone do not block it. Keep the existing queued binding, update timestamp and claim checks.
- [ ] Extend only the existing revoked-employee case in `tests/unit/delivery/attempts/retry-entry.test.ts` with a retry-suffixed row. Reuse its scheduler, planner and synthetic GitHub store. Register a revoked employee improvement and seed an undispatched rejected base with a matching uncertain `:retry-1` intent. Queue the board recovery through the existing planner. Check ordinary admission remains blocked, the scheduled draft is eligible, and a stale binding, changed target or competing unsettled write prevents the read. Confirm an extra verified row is tolerated. Through the scheduler under its matching delivery claim, exercise saved-card read-back and verify settlement of the original retry ID with zero provider writes and no continuation into publication.
- [ ] Repeat the three reader fixtures from increment 1. Run draft-retry, harness effect, lane-effect, delivery-eligibility and improvement-intake-gate tests for their respective contracts. Retain marked and unmarked guard arguments, the single permitted exceptional retry and no resend for ordinary uncertainty.
- [ ] Confirm `draft-card`, `harness/effect` and `resend-not-landed` leave. Expect **14 files and 18 internal edges**.

## 3. Issue body presence

- [ ] Move only `hasIssueBody` to `server/github/issue-body.ts`. Import and forward the same value in `github/issue-publication.ts`. Import its owner directly in `knowledge/instruction-coverage.ts`.
- [ ] Keep pagination, issue and PR handling, filtering, marker and author checks, knowledge filing and all writers unchanged. The open-issue monitor projection lacks the body required by these readers.
- [ ] In `tests/unit/github/issue-body.test.ts`, exercise absent input, missing or malformed bodies, explicit null, empty strings and nonempty strings through both imports. Assert forwarding identity.
- [ ] Run GitHub issue publication, instruction coverage, knowledge snapshot, improvement intake, improvement admission, scheduled lesson coverage and Harper fixtures. Verify incomplete inventories prevent adoption or publication, duplicate and historical work retains its existing treatment, and failed proof causes no additional write. Confirm instruction coverage no longer loads the publisher through this dependency.
- [ ] Expect ten more files to leave. Only `store/effects`, `features/delivery-binding`, `features/enrollment-gate` and `features/progression/failure` remain cyclic, with **4 files and 4 internal edges**.

## 4. Feature error identity

- [ ] Move `FeatureErrorCode` and `FeatureError` intact to `server/features/feature-error.ts`. Import the class in `features/enrollment-gate.ts` and `features/progression/failure.ts`. Forward the class and type by name from `progression/failure.ts`. Keep `classifyFeatureFailure` there.
- [ ] Leave Store Effects, `featureEffectGate`, the GitHub write boundary and other feature error consumers untouched. Preserve constructor identity for subclasses, HTTP error handling and assessment handoff.
- [ ] In `tests/unit/features/feature-error.test.ts`, check both import paths, constructor equality, `instanceof`, code, message and a real enrollment ownership refusal. Run the existing enrollment, failure classification, review-state-error, feature publication, Store Effects and GitHub writer-claim tests. Preserve subclass evidence and exercise real `EffectUncertainError` and uncertain `CommandFailure` instances. Uncertainty must take precedence over replay, pause and other recovery decisions.
- [ ] Verify feature admission through `Effects.execute`. Add the missing admission assertion in `tests/unit/store/effects.test.ts` using a registered enrolled delivery whose feature gate otherwise permits work but whose required approval binding is absent. Assert the specific refusal after preflight, rejected intent, empty dispatch timestamp, zero claim calls and zero dispatches. Retain separate writer-claim refusal and uncertain reconciliation checks.
- [ ] Confirm **0 remaining cyclic members and 0 internal cycle edges** from the original 20.

## Architecture checks and delivery

- [ ] At every increment run `pnpm audit:architecture` and `pnpm check:architecture <ref>` against both the preceding commit and original base. Confirm the actual comparison revisions. Require the exact residual memberships and counts of **20/32 → 17/23 → 14/18 → 4/4 → 0/0**. Each new owner must remain acyclic. Use `compare(reduced, preceding)` to verify that restoring the preceding component produces the specific new-or-expanded-cycle error. Address every architecture review item without adding exceptions.
- [ ] Run focused Vitest, ticket identity and architecture tooling tests, and `pnpm exec tsc --noEmit`. Record the executed plan, journal, topic and architecture guide updates in the delivery. Run wiki plan discovery and integrity checks. Preserve the Office process boundaries.
- [ ] Stop on behavioral drift, lost evidence, a new cycle or a failed guard. Correct the increment within scope or drop it and remeasure before publishing. Follow the repository delivery flow, record review on the PR and require successful hosted build, unit and architecture checks before merge. After merge, fix forward without restoring a cycle.
