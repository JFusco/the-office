# Graph Report - the-office  (2026-12-01)

## Corpus Check
- 1642 files · ~770,395 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9782 nodes · 41566 edges · 229 communities (220 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1309 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ce6c61c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- bound-writer.ts
- draft-provenance.ts
- digest
- cost-ledger.ts
- superseded-wiki-pr.ts
- cec-reads.ts
- cx
- features/commands.ts
- launcher-run.ts
- run-directories.ts
- outbox.ts
- pass.ts
- artifact
- constellation-runtime.ts
- sandbox-qualification.ts
- .getEffect
- ref_react
- runner-root.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- FeatureError
- assignment-poll.ts
- run-model.ts
- investigations/ledger.ts
- overseer-launch.mjs
- index.ts
- slack-mapping.ts
- stopped-record.ts
- incidents/routes.ts
- OfficeScene.tsx
- jiraBinding
- Button
- project-bindings.ts
- time-scope.ts
- worker-sandbox-run.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- requests.ts
- poll-timings.ts
- budget-ledger.ts
- EffectIntent
- blocker-followups.ts
- security.ts
- release-marker-stop.ts
- OfficeSnapshot
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- reader-profiles.ts
- agents.ts
- provider-observation.ts
- process.ts
- run-accounting.ts
- implementation-recovery.ts
- Refused
- shared.ts
- ref_node_path
- accessibility-sources.ts
- features.ts
- ref_zod
- contracts/stale-state.ts
- PeoplePanel.tsx
- conversations/conversations.ts
- local-config.ts
- worker-runtime.ts
- Store
- knowledge.ts
- incidents.ts
- guest-identity.ts
- identity-runtime.ts
- currentAssignment
- write-boundary.ts
- quota-writer-attribution.ts
- lesson-selection.ts
- release-marker-policy.ts
- jira-attempts.ts
- work.ts
- record-trigger.ts
- cases.ts
- handsOff
- cli.ts
- jira-time.ts
- outbox.ts
- marker-correction.ts
- release-identity.ts
- http/commands.ts
- credential-spans.ts
- sanitize
- backup-stores.ts
- push-destination.ts
- ref_node_crypto
- build-image.ts
- builder_init.py
- features/publication.ts
- notifications.ts
- LessonsPanel.tsx
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- service-health.ts
- observe-prs.ts
- call-scope.ts
- Offices
- common.cjs
- indeterminate
- DrawerTopic.tsx
- marker-correction-task.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- activation-recovery.ts
- session-context-client.ts
- offices.ts
- scheduled-work.ts
- ref_node_child_process
- kill-switch.ts
- LaunchDescription.swift
- marker-publication.ts
- RateLimitSamples
- install-overseer.mjs
- route-activation.ts
- officeUrl
- pr-observation-shape.ts
- TelemetryPanel.tsx
- viewer.js
- app-config.ts
- sign-in-unpark.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- remove-candidate.ts
- change-scope.ts
- deploy-context.ts
- build-guest-launcher.mjs
- follow-production.ts
- plans.cjs
- diagnostic-snapshot.ts
- launch.mjs
- refresh-issue-state.cjs
- runner-report.ts
- cec.ts
- weekly-rollup.ts
- admit-improvement.ts
- projects.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- launcher-state.ts
- .emit
- assignments.ts
- kernel-image.ts
- azure.ts
- ticket-evidence.ts
- learning-events.ts
- restart-writer.ts
- deploy-plan.ts
- goal-reviews.ts
- fact-bounds.ts
- brain-maintenance.ts
- DataPack
- Ticket
- fault
- hashlib
- original-git.ts
- reader_result.py
- reconcile-merges.cjs
- pr-discovery.ts
- session-coverage.ts
- enrollment-gate.ts
- GitHubOperations
- build-overseer-launcher.mjs
- restoreInPlace
- triage.ts
- call-ledger.ts
- inventoryFault
- resume-control.ts
- closeout-recovery.ts
- launcher-state.mjs
- telemetry/report.ts
- OfficeConfigView.tsx
- coordination.ts
- schedule.ts
- capture-session-clone.py
- Foundation
- ref_node_url
- it-specialist.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- commit-object.ts
- command-registry.ts
- MachineConfiguration.swift
- wiki-graph.cjs
- validate_pr_body.cjs
- conversations/slack.ts
- extract-worker.mjs
- controller-runtime.ts
- validate_wiki_pr_body.cjs
- holdReason
- continue-access-only-plan.ts
- index.tsx
- incident-command.ts
- session-snapshot-cleanup.ts
- derive_material
- record-push.ts
- routing.js
- parked-card-refusal.ts
- claude-session-inventory.ts
- slack-supersession.ts
- redactEvidence
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- delivery-ownership.ts
- App.tsx
- highestStableAtLeast
- qa-case-attestation.ts
- check.cjs
- MaintenanceRun
- packet-image.ts
- deploy-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 590 edges
2. `TicketJob` - 328 edges
3. `digest()` - 260 edges
4. `GitHubDelivery` - 178 edges
5. `command()` - 174 edges
6. `holdReason()` - 161 edges
7. `currentAssignment()` - 155 edges
8. `artifact()` - 141 edges
9. `StageResult` - 127 edges
10. `OfficeSnapshot` - 125 edges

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

## Communities (229 total, 9 thin omitted)

### Community 0 - "bound-writer.ts"
Cohesion: 0.10
Nodes (28): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey(), currentSubscription() (+20 more)

### Community 1 - "draft-provenance.ts"
Cohesion: 0.29
Nodes (13): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+5 more)

### Community 2 - "digest"
Cohesion: 0.04
Nodes (93): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+85 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (141): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+133 more)

### Community 5 - "cec-reads.ts"
Cohesion: 0.09
Nodes (35): cecReadbackPrompt(), cecReconcilePrompt(), plainResume(), readbackDispatchGuidance(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA() (+27 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (91): FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), ServiceHealthPanel(), followUp() (+83 more)

### Community 7 - "features/commands.ts"
Cohesion: 0.12
Nodes (39): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS (+31 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 9 - "run-directories.ts"
Cohesion: 0.08
Nodes (54): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+46 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (56): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+48 more)

### Community 11 - "pass.ts"
Cohesion: 0.08
Nodes (43): RunnerLimits, Condition, count, ForwardingSummary, Halt, Item, journalDigest(), readForwardingStatus() (+35 more)

### Community 12 - "artifact"
Cohesion: 0.06
Nodes (92): containedFile(), closeoutCheckpoint(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, closeoutRequestResolved(), coreCloseoutNative(), continuationArtifacts(), continuationNativeReview() (+84 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.08
Nodes (30): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+22 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.06
Nodes (45): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within(), ALLOW_PROBES (+37 more)

### Community 15 - ".getEffect"
Cohesion: 0.07
Nodes (81): initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+73 more)

### Community 16 - "ref_react"
Cohesion: 0.06
Nodes (56): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, authors (+48 more)

### Community 17 - "runner-root.ts"
Cohesion: 0.11
Nodes (40): overseerCommand(), reconcileArgs(), resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl(), privateDirectories(), RUNNER_DEFAULTS (+32 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.08
Nodes (63): attemptKnowledge(), candidateBranchMoved(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead() (+55 more)

### Community 19 - "digest"
Cohesion: 0.08
Nodes (64): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, Binding, historyBeforeWrite(), matchesBoundDescription() (+56 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): absent(), IncidentLedger, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names() (+40 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.10
Nodes (69): canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+61 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (71): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), REBASE, rebaseArgs() (+63 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.07
Nodes (78): ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner(), openJobOwner(), advanceMetadataPark(), Parked, releaseWords() (+70 more)

### Community 24 - "FeatureError"
Cohesion: 0.09
Nodes (20): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+12 more)

### Community 25 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (50): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED (+42 more)

### Community 26 - "run-model.ts"
Cohesion: 0.04
Nodes (116): LedgerOptions, AttributedFailure, NotDispatched, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText() (+108 more)

### Community 27 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (40): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), finishedSubjectResolution(), investigationFollowUps() (+32 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.05
Nodes (60): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), assertQuestionVisibility(), isNotice(), close(), config (+52 more)

### Community 30 - "slack-mapping.ts"
Cohesion: 0.18
Nodes (20): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+12 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+54 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (57): DISMISSAL_CITATIONS, DismissalRequest, dismissalRequest(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+49 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 34 - "jiraBinding"
Cohesion: 0.11
Nodes (38): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+30 more)

### Community 35 - "Button"
Cohesion: 0.07
Nodes (59): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+51 more)

### Community 36 - "project-bindings.ts"
Cohesion: 0.08
Nodes (44): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), postDevUpdate(), OUTCOME (+36 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.10
Nodes (42): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+34 more)

### Community 38 - "worker-sandbox-run.ts"
Cohesion: 0.08
Nodes (50): timeoutsValid(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive() (+42 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.12
Nodes (36): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+28 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.17
Nodes (13): fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied(), foreignWork() (+5 more)

### Community 41 - "deploy.ts"
Cohesion: 0.13
Nodes (38): controllerStartFailure(), abandon(), advance(), controllerOf(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+30 more)

### Community 42 - "requests.ts"
Cohesion: 0.05
Nodes (71): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), observePrerequisites(), boardPreflightCandidate(), CloseoutSupervisionProofRef, savedActivationFailure(), savedCandidateAdmission(), hasSavedPrerequisiteResult() (+63 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (60): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+52 more)

### Community 45 - "EffectIntent"
Cohesion: 0.07
Nodes (46): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), commentId(), CommentIntent, CommentReceipt, conversation(), exact() (+38 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 47 - "security.ts"
Cohesion: 0.14
Nodes (15): redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, isJsonText() (+7 more)

### Community 48 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (24): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+16 more)

### Community 49 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (49): jiraQueueProgress(), nextStage(), compactSteps(), deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance, tourStages (+41 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (49): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BlockingTrigger, blockingTrigger(), BrainOverlap, brainOverlap() (+41 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (47): dispatchNightly(), requestDelivery(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+39 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.06
Nodes (40): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+32 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 54 - "reader-profiles.ts"
Cohesion: 0.09
Nodes (30): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM (+22 more)

### Community 55 - "agents.ts"
Cohesion: 0.04
Nodes (58): implementationWorkerContext(), cecIntakePrompt(), cecTransitionPrompt(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt() (+50 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 57 - "process.ts"
Cohesion: 0.06
Nodes (67): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+59 more)

### Community 58 - "run-accounting.ts"
Cohesion: 0.05
Nodes (67): InvocationResult, ProviderAnswer, BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), comparable() (+59 more)

### Community 59 - "implementation-recovery.ts"
Cohesion: 0.07
Nodes (48): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related, requireThat() (+40 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "shared.ts"
Cohesion: 0.04
Nodes (110): readQuotaCandidate(), quotaLinkedPR(), writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), candidateIdentity(), candidateSlug() (+102 more)

### Community 62 - "ref_node_path"
Cohesion: 0.06
Nodes (92): MISSING_SAVED_PLAN, recoverCTOInput(), currentBoundWorker(), acceptStageResult(), PrerequisitesSchema, quotaWriterReview(), unresolvedWorkerFailure(), acceptCorrection() (+84 more)

### Community 63 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (56): defaultPickupStatus(), maintenancePolicies(), accessibilitySources(), actionable(), assignedAsExpected(), closingPull(), Finding, handoffIssue() (+48 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 65 - "ref_zod"
Cohesion: 0.18
Nodes (9): assertToken(), Body, DeploymentFence, DeploymentFenceState, Health, IdleObservation, IdleResult, waitIdle() (+1 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (60): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), message(), recordKeys(), settleStaleState(), lapsedIn() (+52 more)

### Community 67 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (39): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+31 more)

### Community 69 - "local-config.ts"
Cohesion: 0.09
Nodes (37): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, assertFeaturePlanningConfig(), goalEvidencePath(), officeConfigRoute() (+29 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (34): pendingQuotaWriter(), candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), catalogLine(), assertBriefingScope(), DeliverySlot (+26 more)

### Community 71 - "Store"
Cohesion: 0.07
Nodes (84): unsettledFor(), activeRetry(), deliveryAdmission(), retryRead(), Bot, hasForwardReceipt(), draftProvenanceRead(), harnessDraft() (+76 more)

### Community 72 - "knowledge.ts"
Cohesion: 0.10
Nodes (32): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+24 more)

### Community 73 - "incidents.ts"
Cohesion: 0.06
Nodes (84): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+76 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 76 - "currentAssignment"
Cohesion: 0.07
Nodes (64): consumeQAPlanRetry(), readBoundRecovery(), readBoundResult(), inspect(), withoutReviewAdvisories(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility() (+56 more)

### Community 77 - "write-boundary.ts"
Cohesion: 0.11
Nodes (27): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+19 more)

### Community 78 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (18): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+10 more)

### Community 79 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (44): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+36 more)

### Community 80 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 81 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (24): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+16 more)

### Community 82 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.09
Nodes (46): BLOCKING, isBlocking(), maintenanceSubject(), MaintenanceSubjectFacts, busyMaintenanceIds(), clip(), maintenanceBlockedId(), MaintenanceCandidate (+38 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "handsOff"
Cohesion: 0.12
Nodes (44): handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+36 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.10
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 88 - "outbox.ts"
Cohesion: 0.11
Nodes (25): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems() (+17 more)

### Community 89 - "marker-correction.ts"
Cohesion: 0.16
Nodes (26): readSuffix(), applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), originalGit(), recordReturn() (+18 more)

### Community 90 - "release-identity.ts"
Cohesion: 0.11
Nodes (36): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+28 more)

### Community 91 - "http/commands.ts"
Cohesion: 0.11
Nodes (23): requeueWaitedImplement(), saveHumanAssignee(), normalizeStatement(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson(), decideOfficeProposal() (+15 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.06
Nodes (67): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+59 more)

### Community 93 - "sanitize"
Cohesion: 0.10
Nodes (26): FailureAnswer, HaltAnswer, sanitize(), realMachine(), bodyWithin(), bounded(), Envelope, HealthReading (+18 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 96 - "ref_node_crypto"
Cohesion: 0.10
Nodes (37): RFC-1952, packedConsumerPnpmRepair(), sha256(), AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError (+29 more)

### Community 97 - "build-image.ts"
Cohesion: 0.03
Nodes (121): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, bootPart(), BUILDER_COMMAND_LINE (+113 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "features/publication.ts"
Cohesion: 0.28
Nodes (9): featureById(), Link, linkFeature(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), featureRoute() (+1 more)

### Community 100 - "notifications.ts"
Cohesion: 0.12
Nodes (22): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+14 more)

### Community 101 - "LessonsPanel.tsx"
Cohesion: 0.11
Nodes (26): OfficeProposal, RetrospectiveRecord, WeeklyRollup, act(), LearningCoverage(), lessonIssueFeedback(), LABELS, LessonReviewActions() (+18 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.13
Nodes (24): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+16 more)

### Community 105 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+16 more)

### Community 106 - "observe-prs.ts"
Cohesion: 0.11
Nodes (33): notOwned(), resumeProviderReviews(), mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge() (+25 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (51): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+43 more)

### Community 108 - "Offices"
Cohesion: 0.11
Nodes (5): QuestionNotifications, GitHubCalls, InFlightOperations, Offices, markCaptureStart()

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 111 - "DrawerTopic.tsx"
Cohesion: 0.13
Nodes (28): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry (+20 more)

### Community 112 - "marker-correction-task.ts"
Cohesion: 0.13
Nodes (19): StageContext, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), assertMappedCheckout() (+11 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): service, claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexSessionContext() (+16 more)

### Community 116 - "activation-recovery.ts"
Cohesion: 0.16
Nodes (28): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+20 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 118 - "offices.ts"
Cohesion: 0.07
Nodes (16): AzureMonitor, drainDelivery(), enableNightly(), startPilot(), FeatureWorkflow, noQuotaHold, ResumeProject, leadershipContext() (+8 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), resumingDraft() (+34 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "kill-switch.ts"
Cohesion: 0.19
Nodes (17): guardPresent(), runnerStatus(), bounded(), ControlRead, Halt, Pause, pauseRunner(), readControl() (+9 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "marker-publication.ts"
Cohesion: 0.24
Nodes (15): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+7 more)

### Community 124 - "RateLimitSamples"
Cohesion: 0.15
Nodes (6): AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 125 - "install-overseer.mjs"
Cohesion: 0.14
Nodes (36): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+28 more)

### Community 126 - "route-activation.ts"
Cohesion: 0.14
Nodes (32): ActiveEntry, GitHubAppConfig, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+24 more)

### Community 127 - "officeUrl"
Cohesion: 0.15
Nodes (23): OutboxSavedImplementation(), apply(), review(), reconcile(), FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps (+15 more)

### Community 128 - "pr-observation-shape.ts"
Cohesion: 0.23
Nodes (18): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+10 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (34): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+26 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "app-config.ts"
Cohesion: 0.13
Nodes (25): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+17 more)

### Community 132 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (23): parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), DECISION_KINDS (+15 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (12): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+4 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (21): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+13 more)

### Community 137 - "change-scope.ts"
Cohesion: 0.10
Nodes (36): applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate() (+28 more)

### Community 138 - "deploy-context.ts"
Cohesion: 0.16
Nodes (20): StoreDatabase, ControllerEffects, DEPLOY_PROJECT, ControllerMachine, DEFAULT_TIMINGS, DeployContext, DeployTimings, holdFence() (+12 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "diagnostic-snapshot.ts"
Cohesion: 0.16
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+10 more)

### Community 143 - "launch.mjs"
Cohesion: 0.15
Nodes (38): LOOPBACK, officeOrigin(), passDeadline(), dispatch(), reportedOutcome(), stopOrWait(), bounded(), isObject() (+30 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "runner-report.ts"
Cohesion: 0.07
Nodes (35): Digest, Evidence, failureDigest(), FailureEvent, failureLine(), FailureReceipt, haltCondition(), LINE_LIMIT (+27 more)

### Community 146 - "cec.ts"
Cohesion: 0.13
Nodes (22): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, waitText(), applies() (+14 more)

### Community 147 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (23): deliveryMetrics(), median(), learningMetrics(), Kind, RetrospectiveResult, RollupResult, RollupResultSchema, Stage (+15 more)

### Community 148 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 149 - "projects.ts"
Cohesion: 0.08
Nodes (40): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), azureSchema (+32 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.08
Nodes (30): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+22 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "launcher-state.ts"
Cohesion: 0.13
Nodes (17): base, count, Current, guardStanding(), iso, LAUNCH_KINDS, LauncherState, LaunchRecord (+9 more)

### Community 155 - ".emit"
Cohesion: 0.10
Nodes (37): findComment(), readIssue(), commentDecision(), commentRefused(), decisionComment(), effectFields(), moveToBlocked(), parkDecision() (+29 more)

### Community 156 - "assignments.ts"
Cohesion: 0.07
Nodes (39): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+31 more)

### Community 157 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 158 - "azure.ts"
Cohesion: 0.12
Nodes (29): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+21 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (29): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+21 more)

### Community 160 - "learning-events.ts"
Cohesion: 0.22
Nodes (13): improvementIntakeGate(), captureLearning(), learningDigest(), recordLearningOpportunity(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES (+5 more)

### Community 161 - "restart-writer.ts"
Cohesion: 0.10
Nodes (38): nextAttemptAt(), quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), read() (+30 more)

### Community 162 - "deploy-plan.ts"
Cohesion: 0.36
Nodes (12): fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable(), writeDurable() (+4 more)

### Community 163 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (18): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+10 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "Ticket"
Cohesion: 0.18
Nodes (8): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, Carried, findingsOwedToRetest(), missingRetestDispositions(), Ticket

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "original-git.ts"
Cohesion: 0.38
Nodes (13): hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), ancestor(), introduced() (+5 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "pr-discovery.ts"
Cohesion: 0.24
Nodes (10): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), discover(), hasRoutingRefs(), LinkedPickup, live() (+2 more)

### Community 174 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): DesktopSessions, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 175 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (22): eligibility(), resumeParked(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, validatePrerequisites() (+14 more)

### Community 176 - "GitHubOperations"
Cohesion: 0.33
Nodes (5): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint()

### Community 177 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "triage.ts"
Cohesion: 0.04
Nodes (101): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+93 more)

### Community 180 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "closeout-recovery.ts"
Cohesion: 0.12
Nodes (34): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutProviderEvidence() (+26 more)

### Community 184 - "launcher-state.mjs"
Cohesion: 0.26
Nodes (19): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), readOwner() (+11 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 186 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 187 - "coordination.ts"
Cohesion: 0.06
Nodes (28): reconcileNoticeConfirmations(), admitQueuedReview(), dependencyCompletionKey(), deliverySource(), captureGitHubFailures(), BrainFollowup, checkpointOutcome(), Outcome (+20 more)

### Community 188 - "schedule.ts"
Cohesion: 0.29
Nodes (12): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+4 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "ref_node_url"
Cohesion: 0.19
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), file, folder (+2 more)

### Community 192 - "it-specialist.ts"
Cohesion: 0.12
Nodes (24): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+16 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 197 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "conversations/slack.ts"
Cohesion: 0.28
Nodes (6): comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (22): projectData(), controllerEffects(), alive(), option(), realMachine(), runController(), deploy(), Commit (+14 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "holdReason"
Cohesion: 0.05
Nodes (80): applyIntakeObservation(), findingsBlock(), needsDecision(), needsReconciliation(), acceptConflictRepair(), APPROACH_GUIDANCE, nextJobStage(), recordJobApproach() (+72 more)

### Community 206 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 207 - "index.tsx"
Cohesion: 0.05
Nodes (68): ChatMarkdown(), Conversation(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS (+60 more)

### Community 208 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "record-push.ts"
Cohesion: 0.18
Nodes (17): forwardUpdate(), pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection() (+9 more)

### Community 213 - "parked-card-refusal.ts"
Cohesion: 0.73
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "redactEvidence"
Cohesion: 0.05
Nodes (76): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), BARE_CREDENTIAL (+68 more)

### Community 221 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 222 - "App.tsx"
Cohesion: 0.05
Nodes (61): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList(), card() (+53 more)

### Community 223 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 225 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 226 - "MaintenanceRun"
Cohesion: 0.09
Nodes (30): CheckpointEligibility, BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+22 more)

### Community 230 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 231 - "deploy-command.ts"
Cohesion: 0.11
Nodes (32): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), deployCommand(), report() (+24 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1705 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `bound-writer.ts`, `draft-provenance.ts`, `digest`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `cec-reads.ts`, `features/commands.ts`, `outbox.ts`, `artifact`, `.getEffect`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `FeatureError`, `assignment-poll.ts`, `investigations/ledger.ts`, `index.ts`, `slack-mapping.ts`, `stopped-record.ts`, `jiraBinding`, `project-bindings.ts`, `time-scope.ts`, `trial-comment.ts`, `scheduler.ts`, `requests.ts`, `poll-timings.ts`, `EffectIntent`, `blocker-followups.ts`, `release-marker-stop.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `agents.ts`, `provider-observation.ts`, `process.ts`, `run-accounting.ts`, `implementation-recovery.ts`, `shared.ts`, `ref_node_path`, `accessibility-sources.ts`, `contracts/stale-state.ts`, `conversations/conversations.ts`, `local-config.ts`, `worker-runtime.ts`, `knowledge.ts`, `incidents.ts`, `identity-runtime.ts`, `currentAssignment`, `write-boundary.ts`, `lesson-selection.ts`, `jira-attempts.ts`, `record-trigger.ts`, `handsOff`, `jira-time.ts`, `marker-correction.ts`, `http/commands.ts`, `features/publication.ts`, `notifications.ts`, `pr-observation-graphql.ts`, `observe-prs.ts`, `Offices`, `indeterminate`, `marker-correction-task.ts`, `session-bridge.ts`, `activation-recovery.ts`, `offices.ts`, `scheduled-work.ts`, `marker-publication.ts`, `route-activation.ts`, `sign-in-unpark.ts`, `remove-candidate.ts`, `deploy-context.ts`, `follow-production.ts`, `diagnostic-snapshot.ts`, `cec.ts`, `weekly-rollup.ts`, `admit-improvement.ts`, `state-parts.ts`, `.emit`, `assignments.ts`, `azure.ts`, `ticket-evidence.ts`, `learning-events.ts`, `restart-writer.ts`, `goal-reviews.ts`, `brain-maintenance.ts`, `Ticket`, `pr-discovery.ts`, `enrollment-gate.ts`, `GitHubOperations`, `closeout-recovery.ts`, `telemetry/report.ts`, `coordination.ts`, `schedule.ts`, `it-specialist.ts`, `conversations/slack.ts`, `controller-runtime.ts`, `holdReason`, `continue-access-only-plan.ts`, `record-push.ts`, `parked-card-refusal.ts`, `redactEvidence`, `MaintenanceRun`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `bound-writer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09840425531914894 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `bound-writer.ts`, `draft-provenance.ts`, `digest`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `cx`, `remove-candidate.ts`, `outbox.ts`, `artifact`, `.getEffect`, `pilot-delivery.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `stopped-record.ts`, `restart-writer.ts`, `fact-bounds.ts`, `scheduler.ts`, `requests.ts`, `EffectIntent`, `pr-discovery.ts`, `enrollment-gate.ts`, `release-marker-stop.ts`, `OfficeSnapshot`, `observe-github-merges.ts`, `closeout-recovery.ts`, `implementation-recovery.ts`, `schedule.ts`, `ref_node_path`, `it-specialist.ts`, `conversations/conversations.ts`, `worker-runtime.ts`, `Store`, `currentAssignment`, `holdReason`, `record-push.ts`, `record-trigger.ts`, `parked-card-refusal.ts`, `handsOff`, `outbox.ts`, `marker-correction.ts`, `App.tsx`, `MaintenanceRun`, `observe-prs.ts`, `call-scope.ts`, `marker-correction-task.ts`, `activation-recovery.ts`, `scheduled-work.ts`, `marker-publication.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.03561046511627907 - nodes in this community are weakly interconnected._
- **Why does `workKey()` connect `artifact` to `digest`, `superseded-wiki-pr.ts`, `remove-candidate.ts`, `.getEffect`, `digest`, `bot-redo/request.ts`, `assignment-poll.ts`, `.emit`, `investigations/ledger.ts`, `stopped-record.ts`, `restart-writer.ts`, `scheduler.ts`, `requests.ts`, `EffectIntent`, `enrollment-gate.ts`, `closeout-recovery.ts`, `process.ts`, `implementation-recovery.ts`, `coordination.ts`, `shared.ts`, `ref_node_path`, `accessibility-sources.ts`, `it-specialist.ts`, `Store`, `currentAssignment`, `holdReason`, `work.ts`, `marker-correction.ts`, `MaintenanceRun`, `observe-prs.ts`, `scheduled-work.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `superseded-wiki-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03577571379428965 - nodes in this community are weakly interconnected._