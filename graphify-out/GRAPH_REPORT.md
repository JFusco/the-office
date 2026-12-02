# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1752 files · ~826,727 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10470 nodes · 45219 edges · 227 communities (216 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1353 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `54040d93`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TicketJob
- deliveryInputSha256
- MapView.tsx
- ownedPath
- source-review-evidence.ts
- index.tsx
- artifact
- cx
- cec.ts
- triage.ts
- verifyRepairCandidate
- launch.mjs
- assertDeliveryMayMutate
- incidents/routes.ts
- original-git.ts
- CommandFailure
- publish-pr.ts
- index.ts
- resume-arrivals.ts
- pre-tool-vendor-readback.ts
- app-config.ts
- slack-mapping.ts
- superseded-wiki-pr.ts
- ticket-stage-runner.ts
- run-directories.ts
- qa-plan-retry.ts
- packed-consumer-pnpm.ts
- codex-handoff.ts
- overseer-launch.mjs
- holdReason
- pass.ts
- service-ticks.ts
- service-health.ts
- OfficeScene.tsx
- currentAssignment
- overseer-launch.mjs
- workKey
- credential-spans.ts
- OfficeScene.tsx
- subjectKey
- App.tsx
- features/workflow.ts
- enrollment-gate.ts
- publish-pr.ts
- marker-correction.ts
- cec/issue-publication.ts
- agents.ts
- Ticket
- repairFreeze
- shared.ts
- sanitizeObject
- scheduled-captures.ts
- lesson-selection.ts
- daily-cto.ts
- sandbox-qualification.ts
- project-bindings.ts
- deploy-journal.ts
- delivery-retry.ts
- indeterminate
- ref_zod
- Refused
- release-manifest.ts
- launcher-run.ts
- run-retrospective.ts
- useOfficePreferences.ts
- owned-artifact.ts
- useLiveTiming.ts
- .getEffect
- conversations/conversations.ts
- stopped-record.ts
- record-runner-failure.ts
- record-trigger.ts
- sign-in-unpark.ts
- fact-bounds.ts
- contracts/stale-state.ts
- judge-resumes.ts
- EffectIntent
- release-marker-policy.ts
- metadata-park-words.ts
- write-boundary.ts
- trial-comment.ts
- deploy-command.ts
- knowledge.ts
- PeoplePanel.tsx
- TelemetryPanel.tsx
- builder_init.py
- scheduled-work.ts
- jira-time.ts
- reader_init.py
- guest-identity.ts
- DrawerTopic.tsx
- scheduler.ts
- cases.ts
- WorkTime
- builder-recipe.ts
- stage-result-schema.ts
- store/effects.ts
- brain-maintenance.ts
- ticket-evidence.ts
- build-image.ts
- .emit
- audit.ts
- restoreInPlace
- call-ledger.ts
- backup-stores.ts
- apk-package.ts
- deploy.ts
- reader-layout.ts
- .transaction
- time-scope.ts
- it-specialist.ts
- pr-observation-graphql.ts
- spawn-command.ts
- audit-plan-candidates.cjs
- route-activation.ts
- launcher-state.mjs
- archive-plan.cjs
- investigations/ledger.ts
- provider-observation.ts
- cost-ledger.ts
- superseded-base/assess.ts
- quota-governor.ts
- LaunchDescription.swift
- observe-github-merges.ts
- engine.ts
- session-bridge.ts
- audit-plan-candidates.cjs
- common.cjs
- Offices
- weekly-rollup.ts
- commit-object.ts
- OfficeSnapshot
- features.ts
- harness-baseline.ts
- session-context-file.ts
- identity-runtime.ts
- entry.ts
- launch.mjs
- Coordinator
- build-guest-launcher.mjs
- Outbox.tsx
- plans.cjs
- viewer.js
- MachineRun
- refresh-issue-state.cjs
- routing.cjs
- work.ts
- poll-timings.ts
- build-guest-launcher.mjs
- timed-statements.ts
- pre-tool-command-inventory.py
- recorded-gh-command.ts
- app-readiness.ts
- conflict-refresh-budget.ts
- goal-reviews.ts
- controller-runtime.ts
- ref_node_path
- jira-attempts.ts
- admit-improvement.ts
- provider-files.ts
- OfficeConfigView.tsx
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- reader_result.py
- maintenance/maintenance.ts
- cli.ts
- source_document.py
- call-scope.ts
- proof-comment.ts
- build-guest-image.mjs
- reader_result.py
- ref_node_url
- reconcile-merges.cjs
- security.ts
- inventoryFault
- hashlib
- pr-observation-shape.ts
- accessibility-sources.ts
- sanitize
- check.cjs
- merge-summary.ts
- unsent-time.ts
- source-scan-archive.ts
- Foundation
- kernel_image.py
- office-qa-handoff.ts
- GitHubOperations
- process.ts
- admit-repair-waits.ts
- Foundation
- cpio_newc
- save-report.ts
- image-scan.ts
- common.cjs
- cpio_newc
- outbox.ts
- MachineConfiguration.swift
- claude-session-inventory.ts
- call-outcome.ts
- assignments.ts
- extract-worker.mjs
- StageResult
- validate_wiki_pr_body.cjs
- telemetry/report.ts
- push-credentials.ts
- wait-idle.ts
- ref_node_crypto
- DeviceSlice
- routing.js
- continuation-evidence.ts
- slack-supersession.ts
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- activeEffectId
- DeploymentFence
- cpio-newc.ts
- diagnostic-snapshot.ts
- incidents.ts
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- session-coverage.ts
- connectWith
- unsent-draft/resume.ts
- reuse-quality.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 640 edges
2. `TicketJob` - 388 edges
3. `digest()` - 308 edges
4. `GitHubDelivery` - 203 edges
5. `command()` - 181 edges
6. `currentAssignment()` - 179 edges
7. `holdReason()` - 175 edges
8. `artifact()` - 145 edges
9. `workKey()` - 137 edges
10. `StageResult` - 136 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/github-readiness.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/closeout/github-closeout.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/repairs/queue-repairs.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`

## Communities (227 total, 11 thin omitted)

### Community 0 - "TicketJob"
Cohesion: 0.03
Nodes (138): writerRestartInstruction(), harnessCloseout(), PASSING, verifyMergeActions(), findingsBlock(), assertDeliveryMayMutate(), retryRead(), runHarnessStage() (+130 more)

### Community 1 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (86): closeoutRequestResolved(), candidateInput(), children, oldAdoptionBasis(), SavedCandidateAdmission, savedCandidateAdmission(), metadataRequestResolved(), assertPostConflictFiles() (+78 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.05
Nodes (72): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ApprovalPreview(), loadPreview() (+64 more)

### Community 3 - "ownedPath"
Cohesion: 0.09
Nodes (35): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), absent() (+27 more)

### Community 4 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (53): assertActionableFinding(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, checkedScope (+45 more)

### Community 5 - "index.tsx"
Cohesion: 0.07
Nodes (77): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), OutboxLessonDecision(), act(), readStatus(), OutboxLessonDigest(), authors (+69 more)

### Community 6 - "artifact"
Cohesion: 0.06
Nodes (87): ownershipReadHistory(), PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+79 more)

### Community 7 - "cx"
Cohesion: 0.09
Nodes (90): Outbox(), FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups() (+82 more)

### Community 8 - "cec.ts"
Cohesion: 0.06
Nodes (51): intakeEnumeration(), intakeMembership(), cecPrompt(), cecIntakePrompt(), cecReadbackPrompt(), cecTransitionPrompt(), plainResume(), resolvedDecisionNote() (+43 more)

### Community 9 - "triage.ts"
Cohesion: 0.03
Nodes (98): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+90 more)

### Community 10 - "verifyRepairCandidate"
Cohesion: 0.07
Nodes (63): removeAdoptedClone(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), verifyDiagnosisCandidate(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion() (+55 more)

### Community 11 - "launch.mjs"
Cohesion: 0.15
Nodes (32): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+24 more)

### Community 12 - "assertDeliveryMayMutate"
Cohesion: 0.08
Nodes (70): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+62 more)

### Community 13 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (50): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+42 more)

### Community 14 - "original-git.ts"
Cohesion: 0.09
Nodes (49): readQuotaCandidate(), Classification, ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+41 more)

### Community 15 - "CommandFailure"
Cohesion: 0.07
Nodes (34): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+26 more)

### Community 16 - "publish-pr.ts"
Cohesion: 0.09
Nodes (64): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+56 more)

### Community 17 - "index.ts"
Cohesion: 0.05
Nodes (59): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), close(), config, itSpecialist, loadedRevision, offices (+51 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (61): canonical(), redactEvidence(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+53 more)

### Community 19 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (41): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+33 more)

### Community 20 - "app-config.ts"
Cohesion: 0.13
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 21 - "slack-mapping.ts"
Cohesion: 0.21
Nodes (19): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+11 more)

### Community 22 - "superseded-wiki-pr.ts"
Cohesion: 0.05
Nodes (130): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+122 more)

### Community 23 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (73): attemptKnowledge(), candidateBranchMoved(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead() (+65 more)

### Community 24 - "run-directories.ts"
Cohesion: 0.07
Nodes (56): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+48 more)

### Community 25 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 27 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (109): LedgerOptions, AttributedFailure, NotDispatched, PacketFileFacts, ScratchHandoffFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken() (+101 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.09
Nodes (60): stopReason(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem(), storeReviewBytes(), verifyReviewBytes() (+52 more)

### Community 29 - "holdReason"
Cohesion: 0.04
Nodes (123): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), handsOff(), Admission, admit(), admitReadyCards() (+115 more)

### Community 30 - "pass.ts"
Cohesion: 0.04
Nodes (131): FailureEvent, failureLine(), reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus() (+123 more)

### Community 31 - "service-ticks.ts"
Cohesion: 0.14
Nodes (30): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+22 more)

### Community 32 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+16 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.12
Nodes (55): dispatchNightly(), requestDelivery(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature() (+47 more)

### Community 34 - "currentAssignment"
Cohesion: 0.05
Nodes (86): containedFile(), currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), acceptStageResult(), StageContext, acceptConflictRepair() (+78 more)

### Community 35 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 36 - "workKey"
Cohesion: 0.05
Nodes (94): MergeNotifications, reconcileNoticeConfirmations(), ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+86 more)

### Community 37 - "credential-spans.ts"
Cohesion: 0.06
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 38 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (63): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 39 - "subjectKey"
Cohesion: 0.07
Nodes (60): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint() (+52 more)

### Community 40 - "App.tsx"
Cohesion: 0.05
Nodes (54): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish() (+46 more)

### Community 41 - "features/workflow.ts"
Cohesion: 0.08
Nodes (52): approveFeature(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath(), digest() (+44 more)

### Community 42 - "enrollment-gate.ts"
Cohesion: 0.41
Nodes (13): eligibility(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight, deliveryPreflight() (+5 more)

### Community 43 - "publish-pr.ts"
Cohesion: 0.09
Nodes (52): forwardUpdate(), hasForwardReceipt(), pushArguments(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, officePRContent() (+44 more)

### Community 44 - "marker-correction.ts"
Cohesion: 0.08
Nodes (58): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+50 more)

### Community 45 - "cec/issue-publication.ts"
Cohesion: 0.07
Nodes (27): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+19 more)

### Community 46 - "agents.ts"
Cohesion: 0.04
Nodes (81): implementationWorkerContext(), intakeLocation(), cecReconcilePrompt(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt() (+73 more)

### Community 47 - "Ticket"
Cohesion: 0.08
Nodes (38): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+30 more)

### Community 48 - "repairFreeze"
Cohesion: 0.05
Nodes (84): currentOutbox(), vendorReadbackConversationHistory(), writerOutbox(), nextAttemptAt(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+76 more)

### Community 49 - "shared.ts"
Cohesion: 0.03
Nodes (116): ContinuationIO, nativeIO, assertOwnership(), decideImplementation(), ImplementationDecision, OwnershipRead, interruptedImplementation(), assertCandidateIdle() (+108 more)

### Community 50 - "sanitizeObject"
Cohesion: 0.10
Nodes (20): sanitizeObject(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts() (+12 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (58): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+50 more)

### Community 52 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (31): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+23 more)

### Community 53 - "daily-cto.ts"
Cohesion: 0.05
Nodes (40): expireLessons(), expiring(), graduateLessons(), graduating(), retire(), DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+32 more)

### Community 54 - "sandbox-qualification.ts"
Cohesion: 0.03
Nodes (122): timeoutsValid(), ReaderRecipes, approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+114 more)

### Community 55 - "project-bindings.ts"
Cohesion: 0.07
Nodes (55): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+47 more)

### Community 56 - "deploy-journal.ts"
Cohesion: 0.29
Nodes (9): append(), DeployJournalView, DeployStepState, Entry, Header, Id, startDeployJournal(), Step (+1 more)

### Community 57 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (68): basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), DeliveryRetryDecision (+60 more)

### Community 58 - "indeterminate"
Cohesion: 0.13
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 59 - "ref_zod"
Cohesion: 0.07
Nodes (52): escaped(), IntakeBinding, intakeJql(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath(), azureSchema, deploymentSchema (+44 more)

### Community 60 - "Refused"
Cohesion: 0.09
Nodes (58): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+50 more)

### Community 61 - "release-manifest.ts"
Cohesion: 0.11
Nodes (34): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+26 more)

### Community 62 - "launcher-run.ts"
Cohesion: 0.04
Nodes (70): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+62 more)

### Community 63 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (62): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+54 more)

### Community 64 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 65 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (72): knownAmount(), claudeOutcome(), codexOutcome(), events(), LAST_MESSAGE_MAX_BYTES, parseLine(), ReaderOutcome, ROLLOUT_FILES_MAX (+64 more)

### Community 66 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 67 - ".getEffect"
Cohesion: 0.06
Nodes (69): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+61 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (30): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+22 more)

### Community 69 - "stopped-record.ts"
Cohesion: 0.08
Nodes (53): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+45 more)

### Community 70 - "record-runner-failure.ts"
Cohesion: 0.08
Nodes (37): incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration(), KEY (+29 more)

### Community 71 - "record-trigger.ts"
Cohesion: 0.10
Nodes (41): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+33 more)

### Community 72 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 73 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 74 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (77): ConversationRetry, matchingRetry(), reconcileConversation(), Covered, message(), recordKeys(), settleStaleState(), driftOf() (+69 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.09
Nodes (28): PacketInput, absent(), IncidentLedger, isOpen(), Recorded, judgeResumes(), JudgeResumesInput, Open (+20 more)

### Community 76 - "EffectIntent"
Cohesion: 0.05
Nodes (71): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+63 more)

### Community 77 - "release-marker-policy.ts"
Cohesion: 0.24
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 78 - "metadata-park-words.ts"
Cohesion: 0.29
Nodes (11): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+3 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.16
Nodes (20): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal() (+12 more)

### Community 80 - "trial-comment.ts"
Cohesion: 0.13
Nodes (34): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+26 more)

### Community 81 - "deploy-command.ts"
Cohesion: 0.08
Nodes (51): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+43 more)

### Community 82 - "knowledge.ts"
Cohesion: 0.07
Nodes (44): read(), clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip() (+36 more)

### Community 83 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 84 - "TelemetryPanel.tsx"
Cohesion: 0.19
Nodes (21): TelemetryReport, TelemetryRow, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+13 more)

### Community 85 - "builder_init.py"
Cohesion: 0.10
Nodes (18): build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main(), _pem(), record_failure() (+10 more)

### Community 86 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), Ownership (+34 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.14
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 88 - "reader_init.py"
Cohesion: 0.08
Nodes (17): main(), _octal(), packet_header(), packet_members(), provider_from_cmdline(), publish(), reader_command(), reader_environment() (+9 more)

### Community 89 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 90 - "DrawerTopic.tsx"
Cohesion: 0.06
Nodes (57): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+49 more)

### Community 91 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): systemClock, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+7 more)

### Community 92 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 93 - "WorkTime"
Cohesion: 0.09
Nodes (35): requireDeliveryAuthority(), attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+27 more)

### Community 94 - "builder-recipe.ts"
Cohesion: 0.10
Nodes (32): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, pythonTestCases() (+24 more)

### Community 95 - "stage-result-schema.ts"
Cohesion: 0.05
Nodes (52): applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate() (+44 more)

### Community 96 - "store/effects.ts"
Cohesion: 0.27
Nodes (10): CommentReceipt, AppTrialResult, nextStep(), trialResult(), SelectedWriter, EffectOperation, EffectVerification, verification() (+2 more)

### Community 97 - "brain-maintenance.ts"
Cohesion: 0.14
Nodes (18): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+10 more)

### Community 98 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 99 - "build-image.ts"
Cohesion: 0.11
Nodes (30): BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), buildGuestImage(), BuildOptions, BuildReport (+22 more)

### Community 100 - ".emit"
Cohesion: 0.11
Nodes (29): requestQAPlanRetry(), ChannelSettings, configureChannelNotices(), configureNotices(), NoticeSettings, noticeState(), retryRecipientLookup(), recoverCTOInput() (+21 more)

### Community 101 - "audit.ts"
Cohesion: 0.06
Nodes (57): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+49 more)

### Community 102 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 103 - "call-ledger.ts"
Cohesion: 0.27
Nodes (9): add(), addSource(), busiest(), Entry, sourceRows(), Sources, CallCounts, noCalls() (+1 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "apk-package.ts"
Cohesion: 0.10
Nodes (34): RFC-1952, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords() (+26 more)

### Community 106 - "deploy.ts"
Cohesion: 0.13
Nodes (42): DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), RollbackFacts, assertNext(), readDeployJournal(), recordDeployStep() (+34 more)

### Community 107 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 108 - ".transaction"
Cohesion: 0.12
Nodes (26): commandFeature(), featureById(), mutation(), reviewQuestions(), assertEnrollable(), Link, linkFeature(), publishFeature() (+18 more)

### Community 109 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 110 - "it-specialist.ts"
Cohesion: 0.13
Nodes (21): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld(), recoveryWait() (+13 more)

### Community 111 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 112 - "spawn-command.ts"
Cohesion: 0.08
Nodes (37): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+29 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 114 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 115 - "launcher-state.mjs"
Cohesion: 0.23
Nodes (23): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+15 more)

### Community 116 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 117 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (38): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), finishedSubjectResolution(), investigationFollowUps() (+30 more)

### Community 118 - "provider-observation.ts"
Cohesion: 0.08
Nodes (42): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead (+34 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 120 - "superseded-base/assess.ts"
Cohesion: 0.09
Nodes (33): historicalIdentity(), input, inspectSupersededBase(), local(), localObjects(), stable(), subjectState(), boundedOutput() (+25 more)

### Community 121 - "quota-governor.ts"
Cohesion: 0.13
Nodes (17): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaGovernor, QuotaHold (+9 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 123 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 124 - "engine.ts"
Cohesion: 0.06
Nodes (17): AzureMonitor, applyIntakeObservation(), checkMail(), drainMail(), requestMail(), enableNightly(), MISSING_INTAKE, reconcileMailbox() (+9 more)

### Community 125 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): service, claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexSessionContext() (+16 more)

### Community 126 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 127 - "common.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 128 - "Offices"
Cohesion: 0.09
Nodes (10): servedOutbox(), assertQuestionVisibility(), pendingQuestions(), QuestionNotifications, queueLessonIssueCheck(), seedOfficeLessons(), InFlightOperations, Offices (+2 more)

### Community 129 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (24): normalizeStatement(), learningMetrics(), OfficeKnowledgeStore, proposeOfficeLessons(), Input, BRAIN_SCOPE, Kind, RetrospectiveResult (+16 more)

### Community 130 - "commit-object.ts"
Cohesion: 0.35
Nodes (10): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+2 more)

### Community 131 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (61): jiraQueueProgress(), nextStage(), knowledgeOutbox(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+53 more)

### Community 132 - "features.ts"
Cohesion: 0.08
Nodes (42): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+34 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.22
Nodes (12): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+4 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 135 - "identity-runtime.ts"
Cohesion: 0.11
Nodes (21): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+13 more)

### Community 136 - "entry.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 137 - "launch.mjs"
Cohesion: 0.15
Nodes (38): LOOPBACK, officeOrigin(), passDeadline(), dispatch(), reportedOutcome(), stopOrWait(), bounded(), isObject() (+30 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 140 - "Outbox.tsx"
Cohesion: 0.05
Nodes (63): ChatMarkdown(), Conversation(), send(), ConversationDraft, SendMessage, isLessonDecision(), ChatMarkdown, MessageText() (+55 more)

### Community 141 - "plans.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 142 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 143 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 145 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 146 - "work.ts"
Cohesion: 0.08
Nodes (31): WriterEvidence, effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+23 more)

### Community 147 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 148 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 149 - "timed-statements.ts"
Cohesion: 0.33
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 150 - "pre-tool-command-inventory.py"
Cohesion: 0.22
Nodes (10): direct_commands(), inspect(), literal_shape(), parse_heredoc(), Refusal, require(), returned_comments(), Scope (+2 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.10
Nodes (14): DataPack, newc_index(), part_from_cmdline(), run(), list_disks(), prepare(), read_device(), resolve_disks() (+6 more)

### Community 152 - "app-readiness.ts"
Cohesion: 0.18
Nodes (9): AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, serviceIdentity (+1 more)

### Community 153 - "conflict-refresh-budget.ts"
Cohesion: 0.36
Nodes (8): namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 154 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 155 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (23): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+15 more)

### Community 156 - "ref_node_path"
Cohesion: 0.07
Nodes (52): MISSING_SAVED_PLAN, ctoInputIdentityMatches(), ctoInputRecovered(), verifyRetainedWorker(), workerFileDigest(), completedPreparation(), dashboardWorkers(), verifyHistoricalCandidate() (+44 more)

### Community 157 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (27): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+19 more)

### Community 158 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 159 - "provider-files.ts"
Cohesion: 0.21
Nodes (12): Admitted, admittedBinaries(), Binary, BWRAP_PATH, PINNED_DIRECTORIES, PINNED_PATHS, placeProviders(), PROVIDER_PATHS (+4 more)

### Community 160 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 161 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 162 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 163 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 164 - "reader_result.py"
Cohesion: 0.13
Nodes (10): capture(), collect(), claude_verdict(), codex_verdict(), envelope(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 165 - "maintenance/maintenance.ts"
Cohesion: 0.11
Nodes (22): maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), sourceReview(), CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), GitHubMaintenance (+14 more)

### Community 168 - "call-scope.ts"
Cohesion: 0.08
Nodes (39): CallLedger, failed(), graphqlCounts(), bindGitHubRunner(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource() (+31 more)

### Community 169 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 170 - "build-guest-image.mjs"
Cohesion: 0.13
Nodes (16): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CLAUDE_INPUTS, CODEX_EXECUTABLES, CLAUDE_PROGRAM (+8 more)

### Community 171 - "reader_result.py"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 172 - "ref_node_url"
Cohesion: 0.11
Nodes (16): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+8 more)

### Community 173 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 174 - "security.ts"
Cohesion: 0.09
Nodes (27): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+19 more)

### Community 175 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 176 - "hashlib"
Cohesion: 0.17
Nodes (4): apg_page_url(), describe(), index_links(), sha()

### Community 177 - "pr-observation-shape.ts"
Cohesion: 0.19
Nodes (21): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+13 more)

### Community 178 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (28): defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+20 more)

### Community 179 - "sanitize"
Cohesion: 0.05
Nodes (51): Digest, Evidence, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer, haltCondition(), LINE_LIMIT (+43 more)

### Community 180 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 181 - "merge-summary.ts"
Cohesion: 0.43
Nodes (6): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary()

### Community 182 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 183 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (22): CaptureRecipient, captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+14 more)

### Community 184 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 185 - "kernel_image.py"
Cohesion: 0.24
Nodes (4): build_kernel(), _gunzip(), kernel_image(), KernelImageError

### Community 186 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 187 - "GitHubOperations"
Cohesion: 0.26
Nodes (6): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint()

### Community 188 - "process.ts"
Cohesion: 0.05
Nodes (55): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), Execute, keptWork() (+47 more)

### Community 189 - "admit-repair-waits.ts"
Cohesion: 0.18
Nodes (18): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+10 more)

### Community 190 - "Foundation"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 191 - "cpio_newc"
Cohesion: 0.24
Nodes (7): build_initrd(), cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 192 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 193 - "image-scan.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 194 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 197 - "outbox.ts"
Cohesion: 0.09
Nodes (43): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), WriterReads, sameOwnerSteps() (+35 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 199 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 200 - "call-outcome.ts"
Cohesion: 0.14
Nodes (20): boardReadFailure(), githubAuthError(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), GitHubOperation, classify() (+12 more)

### Community 201 - "assignments.ts"
Cohesion: 0.08
Nodes (35): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+27 more)

### Community 203 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "StageResult"
Cohesion: 0.09
Nodes (29): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), Assessment, bindDiscoveryResume() (+21 more)

### Community 205 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 208 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 209 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 210 - "ref_node_crypto"
Cohesion: 0.11
Nodes (32): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), stageBudget(), classifyFeatureFailure(), automaticEnabled(), automaticFeature() (+24 more)

### Community 214 - "continuation-evidence.ts"
Cohesion: 0.08
Nodes (53): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+45 more)

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 223 - "activeEffectId"
Cohesion: 0.05
Nodes (131): quotaEffects(), readQuotaEffects(), recheckBasePreflight(), initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+123 more)

### Community 224 - "DeploymentFence"
Cohesion: 0.35
Nodes (4): assertToken(), Body, DeploymentFence, DeploymentFenceRouteContext

### Community 225 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 227 - "diagnostic-snapshot.ts"
Cohesion: 0.09
Nodes (30): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+22 more)

### Community 236 - "incidents.ts"
Cohesion: 0.08
Nodes (38): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+30 more)

### Community 238 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 242 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): DesktopSessions, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 246 - "connectWith"
Cohesion: 0.44
Nodes (4): connectWith(), data(), envelope(), JiraWorklogs

### Community 247 - "unsent-draft/resume.ts"
Cohesion: 0.09
Nodes (53): ref(), unsettledFor(), quotaLinkedPR(), appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), routeExisting() (+45 more)

### Community 249 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1822 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `TicketJob`, `deliveryInputSha256`, `ownedPath`, `source-review-evidence.ts`, `artifact`, `cec.ts`, `verifyRepairCandidate`, `assertDeliveryMayMutate`, `original-git.ts`, `CommandFailure`, `publish-pr.ts`, `index.ts`, `resume-arrivals.ts`, `pre-tool-vendor-readback.ts`, `slack-mapping.ts`, `superseded-wiki-pr.ts`, `ticket-stage-runner.ts`, `overseer-launch.mjs`, `holdReason`, `OfficeScene.tsx`, `currentAssignment`, `workKey`, `subjectKey`, `features/workflow.ts`, `enrollment-gate.ts`, `publish-pr.ts`, `marker-correction.ts`, `cec/issue-publication.ts`, `agents.ts`, `Ticket`, `repairFreeze`, `sanitizeObject`, `lesson-selection.ts`, `daily-cto.ts`, `project-bindings.ts`, `delivery-retry.ts`, `indeterminate`, `Refused`, `run-retrospective.ts`, `owned-artifact.ts`, `.getEffect`, `conversations/conversations.ts`, `record-trigger.ts`, `sign-in-unpark.ts`, `fact-bounds.ts`, `contracts/stale-state.ts`, `judge-resumes.ts`, `EffectIntent`, `write-boundary.ts`, `trial-comment.ts`, `knowledge.ts`, `scheduled-work.ts`, `jira-time.ts`, `scheduler.ts`, `WorkTime`, `store/effects.ts`, `brain-maintenance.ts`, `ticket-evidence.ts`, `.emit`, `.transaction`, `time-scope.ts`, `pr-observation-graphql.ts`, `route-activation.ts`, `investigations/ledger.ts`, `provider-observation.ts`, `cost-ledger.ts`, `superseded-base/assess.ts`, `quota-governor.ts`, `observe-github-merges.ts`, `engine.ts`, `session-bridge.ts`, `Offices`, `weekly-rollup.ts`, `OfficeSnapshot`, `identity-runtime.ts`, `poll-timings.ts`, `goal-reviews.ts`, `controller-runtime.ts`, `ref_node_path`, `jira-attempts.ts`, `admit-improvement.ts`, `maintenance/maintenance.ts`, `proof-comment.ts`, `accessibility-sources.ts`, `unsent-time.ts`, `GitHubOperations`, `process.ts`, `admit-repair-waits.ts`, `outbox.ts`, `assignments.ts`, `StageResult`, `telemetry/report.ts`, `push-credentials.ts`, `ref_node_crypto`, `continuation-evidence.ts`, `activeEffectId`, `diagnostic-snapshot.ts`, `unsent-draft/resume.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.03292528493035036 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `TicketJob`, `ownedPath`, `source-review-evidence.ts`, `artifact`, `identity-runtime.ts`, `verifyRepairCandidate`, `incidents/routes.ts`, `original-git.ts`, `CommandFailure`, `index.ts`, `pre-tool-vendor-readback.ts`, `poll-timings.ts`, `superseded-wiki-pr.ts`, `ticket-stage-runner.ts`, `controller-runtime.ts`, `ref_node_path`, `holdReason`, `admit-improvement.ts`, `service-ticks.ts`, `service-health.ts`, `jira-attempts.ts`, `currentAssignment`, `workKey`, `maintenance/maintenance.ts`, `call-scope.ts`, `features/workflow.ts`, `publish-pr.ts`, `cec/issue-publication.ts`, `agents.ts`, `Ticket`, `shared.ts`, `accessibility-sources.ts`, `daily-cto.ts`, `sandbox-qualification.ts`, `project-bindings.ts`, `source-scan-archive.ts`, `unsent-time.ts`, `GitHubOperations`, `release-manifest.ts`, `.getEffect`, `record-runner-failure.ts`, `assignments.ts`, `deploy-command.ts`, `ref_node_crypto`, `continuation-evidence.ts`, `cost-ledger.ts`, `jira-time.ts`, `WorkTime`, `activeEffectId`, `stage-result-schema.ts`, `brain-maintenance.ts`, `ticket-evidence.ts`, `.emit`, `deploy.ts`, `.transaction`, `provider-observation.ts`, `unsent-draft/resume.ts`, `connectWith`, `quota-governor.ts`, `engine.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `deliveryInputSha256` be split into smaller, more focused modules?**
  _Cohesion score 0.05727043292564551 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `publish-pr.ts` to `TicketJob`, `deliveryInputSha256`, `ownedPath`, `source-review-evidence.ts`, `artifact`, `verifyRepairCandidate`, `assertDeliveryMayMutate`, `pre-tool-vendor-readback.ts`, `overseer-launch.mjs`, `ref_node_path`, `holdReason`, `currentAssignment`, `publish-pr.ts`, `marker-correction.ts`, `agents.ts`, `repairFreeze`, `shared.ts`, `delivery-retry.ts`, `process.ts`, `outbox.ts`, `contracts/stale-state.ts`, `StageResult`, `release-marker-policy.ts`, `EffectIntent`, `continuation-evidence.ts`, `WorkTime`, `activeEffectId`, `.emit`, `audit.ts`, `unsent-draft/resume.ts`, `superseded-base/assess.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.052650494159928125 - nodes in this community are weakly interconnected._