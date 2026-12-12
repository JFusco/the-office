# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1723 files · ~763,580 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9386 nodes · 43181 edges · 221 communities (213 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1347 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef3c05a9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- TicketJob
- digest
- project-graphql.ts
- index.tsx
- covered-alert/observe.ts
- ref_zod
- learning-events.ts
- OfficeSnapshot
- run-retrospective.ts
- HarnessRequest
- MapView.tsx
- officeTime
- ref_node_path
- decide-review.ts
- engine.ts
- App.tsx
- index.ts
- ref_node_crypto
- repair-assignment-readback.ts
- restoreInPlace
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- backlog-promotion.ts
- features/commands.ts
- writer-admission.ts
- outbox.ts
- deploy.ts
- OfficeScene.tsx
- GitHubDelivery
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- ticket-evidence.ts
- source-review-evidence.ts
- dependabot-tracker-timeline.ts
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- time-ledger.ts
- incidents/routes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- run-accounting.ts
- EffectIntent
- assignment-poll.ts
- Store
- run.ts
- checkout-status.ts
- verify-retirement.ts
- .transaction
- call-scope.ts
- rate-limit-samples.ts
- time-scope.ts
- reconcileGitHubWrite
- service-plist.ts
- github-workflows.ts
- board-preflight.ts
- scheduled-captures.ts
- record-trigger.ts
- continue-ownership-read.ts
- dependencies.ts
- record-trigger.ts
- QuestionStepper.tsx
- TelemetryPanel.tsx
- source-scan-archive.ts
- publication.ts
- bot-redo/ledger.ts
- identity-runtime.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- deploy-plan.ts
- maintenance/maintenance.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- route-activation.ts
- controller-runtime.ts
- publish-pr.ts
- service-health.ts
- daily-cto.ts
- scheduler.ts
- OfficeSnapshot
- indeterminate
- jiraBinding
- common.cjs
- knowledge.ts
- JiraIssuePublisher
- merge-wiki-sync.cjs
- bot-redo/reconcile.ts
- app-config.ts
- write-boundary.ts
- observe-github-merges.ts
- accept-stage-result.ts
- handsOff
- conversations/slack.ts
- credential-spans.ts
- recover-it-handoff.ts
- pre-push-boundary.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- GitHubOperations
- RecoveryReadEvidence
- session-bridge.ts
- timed-statements.ts
- routing.cjs
- session-context-client.ts
- accessibility-sources.ts
- work.ts
- on-merge-sync.cjs
- demand-facts.ts
- cx
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- cms-handoff/ledger.ts
- enrollment-gate.ts
- draft-provenance.ts
- contract.ts
- shared.ts
- cost-ledger.ts
- poll-timings.ts
- redactEvidence
- session-bridge.ts
- harness-baseline.ts
- audit.ts
- agents.ts
- conversations/conversations.ts
- retire-backlogged.ts
- validate_wiki_pr_body.cjs
- json-layers.ts
- sanitize
- request.ts
- call-ledger.ts
- session-context-file.ts
- bare-value.ts
- redact-evidence.ts
- Execute
- session-scope.ts
- Library.tsx
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- statusField
- telemetry/report.ts
- pnpm-age-violation.ts
- quota-writer-attribution.ts
- transport.ts
- deliveryInputSha256
- quotedSpans
- proof-comment-qualification.ts
- command-registry.ts
- publish-refresh.cjs
- MaintenanceRun
- weekly-rollup.ts
- dates.cjs
- .getEffect
- push-destination.ts
- projects.ts
- original-cache.ts
- serve-graph.cjs
- provider-evidence.ts
- reconcile-merges.cjs
- api-routes.ts
- repoRoot
- release-marker-policy.ts
- interrupted-work-recovery.ts
- pr-body.ts
- failed-check-execution.ts
- spawn-command.ts
- queue-repairs.ts
- reader-attempts.ts
- retire-bot-closed-pr.ts
- sign-in-unpark.ts
- pre-tool-command-inventory.ts
- admit-improvement.ts
- metadata-park-words.ts
- packed-consumer-pnpm.ts
- .emit
- validate_pr_body.cjs
- claude-session-inventory.ts
- features.ts
- dependency-bots/adopt.ts
- ref_node_child_process
- extract-worker.mjs
- workflow-log/capture.ts
- launch-profile.ts
- restart-writer.ts
- unit-test-scope.mjs
- LiveSession
- lesson-selection.ts
- refresh-evidence.ts
- codex-rollout.ts
- detail-html.cjs
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- notifications.ts
- requeue-returned.ts
- save-report.ts
- session-snapshot-cleanup.ts
- source-review-boundary.ts
- http/context.ts
- DeploymentFence
- qa-case/selection.ts
- cms-handoff/selection.ts
- delivery-subject.ts
- unblock-brief.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 664 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 146 edges
9. `StageResult` - 145 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (221 total, 8 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (19): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged() (+11 more)

### Community 1 - "TicketJob"
Cohesion: 0.04
Nodes (104): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+96 more)

### Community 2 - "digest"
Cohesion: 0.06
Nodes (112): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+104 more)

### Community 3 - "project-graphql.ts"
Cohesion: 0.10
Nodes (46): resumeBasePreflightBoard(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog() (+38 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (98): FeatureRound, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+90 more)

### Community 5 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (63): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+55 more)

### Community 6 - "ref_zod"
Cohesion: 0.07
Nodes (29): declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text, Health (+21 more)

### Community 7 - "learning-events.ts"
Cohesion: 0.12
Nodes (24): improvementIntakeGate(), captureLearning(), learningDigest(), recordLearningOpportunity(), expireLearningPackets(), packetReferences(), LessonBrainAudit, LessonBrainOverlap (+16 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (85): TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+77 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (47): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+39 more)

### Community 10 - "HarnessRequest"
Cohesion: 0.09
Nodes (28): DeliveryAuthorityInput, deliveryNextStage(), enqueueMetadataRecovery(), hash, originalMetadataWorker(), PRMetadataRecoveryInput, assessment, caseAssessment (+20 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+56 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (112): OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes (+104 more)

### Community 13 - "ref_node_path"
Cohesion: 0.03
Nodes (171): ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+163 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (90): ClaimStore, originalClaimIds(), originalClaims(), retiredStageClaim(), originalAlertClaimRows(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask() (+82 more)

### Community 15 - "engine.ts"
Cohesion: 0.06
Nodes (31): ResumeProject, continueImplementation(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+23 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (69): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+61 more)

### Community 17 - "index.ts"
Cohesion: 0.10
Nodes (28): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+20 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.11
Nodes (67): coveredAuthority(), dependencyEligibility(), canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+59 more)

### Community 19 - "repair-assignment-readback.ts"
Cohesion: 0.17
Nodes (16): boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+8 more)

### Community 20 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 21 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (34): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, recordIncidentEvent(), replayed() (+26 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (53): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause() (+45 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+22 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (56): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+48 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (94): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+86 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (79): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), lessonPurpose(), catalogLine(), assertBriefingScope() (+71 more)

### Community 27 - "backlog-promotion.ts"
Cohesion: 0.10
Nodes (33): refreshBacklogPromotionOutbox(), markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore, promotionEffects() (+25 more)

### Community 28 - "features/commands.ts"
Cohesion: 0.13
Nodes (37): approveFeature(), commandFeature(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+29 more)

### Community 29 - "writer-admission.ts"
Cohesion: 0.17
Nodes (30): pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+22 more)

### Community 30 - "outbox.ts"
Cohesion: 0.11
Nodes (29): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+21 more)

### Community 31 - "deploy.ts"
Cohesion: 0.11
Nodes (44): abandon(), advance(), DEPLOY_STEPS, append(), assertNext(), DeployJournalView, DeployStepState, Entry (+36 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+52 more)

### Community 33 - "GitHubDelivery"
Cohesion: 0.04
Nodes (142): observePrerequisites(), GitHubDelivery, checkAdoption(), savedActivationFailure(), continuationScope(), brainImplementationCandidate(), BrainReadback, digest() (+134 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+41 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), Ownership (+42 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+43 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "ticket-evidence.ts"
Cohesion: 0.06
Nodes (58): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+50 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (55): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+47 more)

### Community 40 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+1 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+43 more)

### Community 42 - "intent.ts"
Cohesion: 0.10
Nodes (29): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+21 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (90): waitingStep(), afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+82 more)

### Community 44 - "time-ledger.ts"
Cohesion: 0.12
Nodes (24): JiraAttempt, JiraWorklogExpected, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Ledger, Read (+16 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (41): dismissalRequest(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS (+33 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.07
Nodes (39): [cmd,...rawArgs], AppTrialCommandIO, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+31 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (34): projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), acceptedCompletionResolution(), investigationCandidates() (+26 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.07
Nodes (49): BoundedRead, backfillClaudeCost(), CompletionReader, CodexRollout, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), CacheWriteDuration (+41 more)

### Community 50 - "EffectIntent"
Cohesion: 0.09
Nodes (40): PublicationReceipt, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher, number(), same() (+32 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (49): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), trackDependabotAlerts() (+41 more)

### Community 52 - "Store"
Cohesion: 0.03
Nodes (69): unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), readBackSavedDraftUpdates(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack() (+61 more)

### Community 53 - "run.ts"
Cohesion: 0.13
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+16 more)

### Community 54 - "checkout-status.ts"
Cohesion: 0.20
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation() (+1 more)

### Community 55 - "verify-retirement.ts"
Cohesion: 0.11
Nodes (25): matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers(), fixedHandoffObservation(), matchesFixedObservation(), coverageRows(), verifyRetirement() (+17 more)

### Community 56 - ".transaction"
Cohesion: 0.10
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), reserveReplacement(), confirmBrief(), classifyFeatureFailure() (+25 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.09
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+33 more)

### Community 58 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope (+11 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 60 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (58): coveredIssueReadback(), closure(), comment(), commentId(), CommentIntent, conversation(), exact(), findProofComment() (+50 more)

### Community 61 - "service-plist.ts"
Cohesion: 0.10
Nodes (38): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+30 more)

### Community 62 - "github-workflows.ts"
Cohesion: 0.13
Nodes (22): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+14 more)

### Community 63 - "board-preflight.ts"
Cohesion: 0.09
Nodes (63): hasOrdinaryLaneWrite(), laneEffectKey(), protectedAlertOriginal(), resolveDeliveryWork(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent() (+55 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (55): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+47 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+29 more)

### Community 66 - "continue-ownership-read.ts"
Cohesion: 0.11
Nodes (27): continueOwnershipRead(), currentEnvironmentWait(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource() (+19 more)

### Community 67 - "dependencies.ts"
Cohesion: 0.12
Nodes (26): WriterEvidence, compatible(), DependencyStores, issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites(), completedClosure() (+18 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.15
Nodes (27): clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId(), maintenanceKey(), visibleMaintenanceTriggerIds(), clip() (+19 more)

### Community 69 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (36): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+28 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+14 more)

### Community 72 - "publication.ts"
Cohesion: 0.17
Nodes (10): featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), EffectUncertainError, verification() (+2 more)

### Community 73 - "bot-redo/ledger.ts"
Cohesion: 0.30
Nodes (13): belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+5 more)

### Community 74 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (27): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+19 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.16
Nodes (22): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+14 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.13
Nodes (35): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+27 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.07
Nodes (54): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+46 more)

### Community 79 - "deploy-plan.ts"
Cohesion: 0.27
Nodes (14): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+6 more)

### Community 80 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (38): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+30 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "own-work.ts"
Cohesion: 0.09
Nodes (35): officeRefusedQA(), setupStopOn(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run (+27 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.07
Nodes (60): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+52 more)

### Community 84 - "route-activation.ts"
Cohesion: 0.13
Nodes (32): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+24 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (35): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+27 more)

### Community 86 - "publish-pr.ts"
Cohesion: 0.08
Nodes (46): activeRetry(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), runHarnessStage(), harnessStageResult() (+38 more)

### Community 87 - "service-health.ts"
Cohesion: 0.06
Nodes (52): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+44 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.14
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 90 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (33): DailyCTOSummary, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+25 more)

### Community 91 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 92 - "jiraBinding"
Cohesion: 0.09
Nodes (62): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+54 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "knowledge.ts"
Cohesion: 0.08
Nodes (26): BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema (+18 more)

### Community 95 - "JiraIssuePublisher"
Cohesion: 0.19
Nodes (5): contentSchema(), JiraIssuePublisher, descriptionPreimage(), plain(), publicationDescription()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "bot-redo/reconcile.ts"
Cohesion: 0.24
Nodes (21): observeAutomationConflict(), automationMergePolicy(), adoptionFor(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive() (+13 more)

### Community 98 - "app-config.ts"
Cohesion: 0.14
Nodes (24): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+16 more)

### Community 99 - "write-boundary.ts"
Cohesion: 0.13
Nodes (24): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+16 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (68): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), draftNoteIds() (+60 more)

### Community 102 - "handsOff"
Cohesion: 0.08
Nodes (71): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+63 more)

### Community 103 - "conversations/slack.ts"
Cohesion: 0.13
Nodes (16): channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, settleRequestedSlackReplacement(), SlackMessages (+8 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (37): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+29 more)

### Community 105 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 106 - "pre-push-boundary.ts"
Cohesion: 0.21
Nodes (12): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+4 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "GitHubOperations"
Cohesion: 0.19
Nodes (12): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+4 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.09
Nodes (12): ConversationRetry, reconcileConversation(), QuestionNotifications, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY (+4 more)

### Community 115 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (30): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+22 more)

### Community 116 - "work.ts"
Cohesion: 0.06
Nodes (49): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+41 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "demand-facts.ts"
Cohesion: 0.12
Nodes (23): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection (+15 more)

### Community 119 - "cx"
Cohesion: 0.06
Nodes (62): Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+54 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (35): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation (+27 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.14
Nodes (25): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), normalizeStatement(), baselineLearning() (+17 more)

### Community 123 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 124 - "enrollment-gate.ts"
Cohesion: 0.25
Nodes (20): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+12 more)

### Community 125 - "draft-provenance.ts"
Cohesion: 0.20
Nodes (18): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+10 more)

### Community 126 - "contract.ts"
Cohesion: 0.24
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 127 - "shared.ts"
Cohesion: 0.05
Nodes (52): bindLegacyRetries(), LEGACY_LIMIT, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, RETIRED_AUTO_ADOPT_BOTS, jiraQueueProgress(), nextStage() (+44 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "redactEvidence"
Cohesion: 0.07
Nodes (62): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+54 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 134 - "agents.ts"
Cohesion: 0.03
Nodes (111): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+103 more)

### Community 135 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (49): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+41 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.25
Nodes (12): recordCandidateCleanup(), removeCandidate(), NOT_LANDED_SETTLE_MS, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED (+4 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "json-layers.ts"
Cohesion: 0.24
Nodes (10): nonStringSpans(), decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt(), SIMPLE (+2 more)

### Community 139 - "sanitize"
Cohesion: 0.06
Nodes (64): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+56 more)

### Community 140 - "request.ts"
Cohesion: 0.14
Nodes (24): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+16 more)

### Community 141 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "bare-value.ts"
Cohesion: 0.23
Nodes (17): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+9 more)

### Community 144 - "redact-evidence.ts"
Cohesion: 0.21
Nodes (12): BARE_CREDENTIAL, URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+4 more)

### Community 145 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "Library.tsx"
Cohesion: 0.09
Nodes (35): guidanceExcerpt(), KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+27 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - "statusField"
Cohesion: 0.09
Nodes (55): recheckBasePreflight(), resolveLane(), cardStatus(), projectCards(), setCardStatus(), StatusField, statusField(), attestedCloseoutCards() (+47 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 153 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 154 - "quota-writer-attribution.ts"
Cohesion: 0.25
Nodes (13): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+5 more)

### Community 155 - "transport.ts"
Cohesion: 0.13
Nodes (13): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, file, hash, LogReceipt (+5 more)

### Community 156 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (69): findingsBlock(), OPEN_FINDINGS_STOP, observe(), settleOwnerMergedStopped(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), assertAutomationEffects() (+61 more)

### Community 157 - "quotedSpans"
Cohesion: 0.33
Nodes (6): apostropheEnd(), labelBefore(), nameEnd(), quotedEnd(), quotedSpans(), unresolvedAt()

### Community 158 - "proof-comment-qualification.ts"
Cohesion: 0.21
Nodes (13): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), AppTrialResult, nextStep() (+5 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 161 - "MaintenanceRun"
Cohesion: 0.06
Nodes (68): currentOutbox(), baselined(), LEARNING_BASELINES, maintainLearning(), vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+60 more)

### Community 162 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+22 more)

### Community 163 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 164 - ".getEffect"
Cohesion: 0.08
Nodes (49): quotaEffects(), readQuotaEffects(), placedAfter(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, originalBoardWrite() (+41 more)

### Community 165 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 166 - "projects.ts"
Cohesion: 0.05
Nodes (76): project, [projectId, jobId, ...extra], [id, job, ...extra], project, AlertContext, assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped() (+68 more)

### Community 167 - "original-cache.ts"
Cohesion: 0.22
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "api-routes.ts"
Cohesion: 0.13
Nodes (22): Link, linkFeature(), assertQuestionVisibility(), featureRoute(), diagnosticSnapshot(), goalHistory(), apiRoute(), codeGraphBlob() (+14 more)

### Community 172 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 175 - "pr-body.ts"
Cohesion: 0.29
Nodes (11): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+3 more)

### Community 176 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.16
Nodes (15): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), GIT_NETWORK (+7 more)

### Community 178 - "queue-repairs.ts"
Cohesion: 0.06
Nodes (67): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+59 more)

### Community 179 - "reader-attempts.ts"
Cohesion: 0.12
Nodes (25): document(), featureRoot(), DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand, identity (+17 more)

### Community 180 - "retire-bot-closed-pr.ts"
Cohesion: 0.33
Nodes (10): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+2 more)

### Community 181 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (16): checking, MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts(), returnSelection(), assertCurrent() (+8 more)

### Community 182 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 184 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 186 - ".emit"
Cohesion: 0.06
Nodes (39): reconcileNoticeConfirmations(), settle(), savePickup(), dependencyCompletionKey(), completeNativeCheckpoint(), BrainFollowup, Result, queueCheckpointRetry() (+31 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "features.ts"
Cohesion: 0.13
Nodes (21): normalizeRound(), pendingQuestions(), FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+13 more)

### Community 190 - "dependency-bots/adopt.ts"
Cohesion: 0.19
Nodes (19): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), adoptOne(), Guard, headGuard() (+11 more)

### Community 191 - "ref_node_child_process"
Cohesion: 0.11
Nodes (14): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), file, folder (+6 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "workflow-log/capture.ts"
Cohesion: 0.16
Nodes (17): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+9 more)

### Community 194 - "launch-profile.ts"
Cohesion: 0.40
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 195 - "restart-writer.ts"
Cohesion: 0.12
Nodes (33): nextAttemptAt(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+25 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 198 - "lesson-selection.ts"
Cohesion: 0.13
Nodes (19): officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, lessonText() (+11 more)

### Community 199 - "refresh-evidence.ts"
Cohesion: 0.19
Nodes (15): readEvidence(), canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), DELAYS, MAX_EXECUTIONS (+7 more)

### Community 200 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 201 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "notifications.ts"
Cohesion: 0.18
Nodes (14): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+6 more)

### Community 211 - "requeue-returned.ts"
Cohesion: 0.48
Nodes (6): requeueSpentPreflight(), busy(), placedAfterStop(), requeueReturned(), recheckCandidate(), requeueCandidateReview()

### Community 212 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 215 - "http/context.ts"
Cohesion: 0.19
Nodes (8): PORT, RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 216 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 217 - "qa-case/selection.ts"
Cohesion: 0.29
Nodes (7): laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha

### Community 218 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 219 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 220 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `owner-merged-stopped.ts`, `TicketJob`, `digest`, `project-graphql.ts`, `covered-alert/observe.ts`, `learning-events.ts`, `run-retrospective.ts`, `HarnessRequest`, `ref_node_path`, `decide-review.ts`, `engine.ts`, `ref_node_crypto`, `repair-assignment-readback.ts`, `judge-resumes.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `backlog-promotion.ts`, `features/commands.ts`, `writer-admission.ts`, `outbox.ts`, `GitHubDelivery`, `scheduled-work.ts`, `blocker-followups.ts`, `ticket-evidence.ts`, `source-review-evidence.ts`, `dependabot-tracker-timeline.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `time-ledger.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `run-accounting.ts`, `EffectIntent`, `assignment-poll.ts`, `run.ts`, `verify-retirement.ts`, `.transaction`, `time-scope.ts`, `reconcileGitHubWrite`, `board-preflight.ts`, `scheduled-captures.ts`, `continue-ownership-read.ts`, `dependencies.ts`, `record-trigger.ts`, `publication.ts`, `bot-redo/ledger.ts`, `identity-runtime.ts`, `readiness/failed-check-diagnosis.ts`, `trial-comment.ts`, `jira-time.ts`, `maintenance/maintenance.ts`, `own-work.ts`, `marker-correction.ts`, `route-activation.ts`, `controller-runtime.ts`, `publish-pr.ts`, `service-health.ts`, `daily-cto.ts`, `scheduler.ts`, `OfficeSnapshot`, `indeterminate`, `jiraBinding`, `bot-redo/reconcile.ts`, `write-boundary.ts`, `observe-github-merges.ts`, `accept-stage-result.ts`, `handsOff`, `conversations/slack.ts`, `recover-it-handoff.ts`, `GitHubOperations`, `session-bridge.ts`, `session-context-client.ts`, `accessibility-sources.ts`, `demand-facts.ts`, `original-git.ts`, `http/commands.ts`, `cms-handoff/ledger.ts`, `enrollment-gate.ts`, `draft-provenance.ts`, `shared.ts`, `cost-ledger.ts`, `redactEvidence`, `audit.ts`, `agents.ts`, `conversations/conversations.ts`, `retire-backlogged.ts`, `sanitize`, `request.ts`, `Execute`, `statusField`, `deliveryInputSha256`, `proof-comment-qualification.ts`, `MaintenanceRun`, `weekly-rollup.ts`, `.getEffect`, `projects.ts`, `api-routes.ts`, `interrupted-work-recovery.ts`, `pr-body.ts`, `queue-repairs.ts`, `reader-attempts.ts`, `sign-in-unpark.ts`, `admit-improvement.ts`, `.emit`, `features.ts`, `dependency-bots/adopt.ts`, `restart-writer.ts`, `lesson-selection.ts`, `refresh-evidence.ts`, `notifications.ts`, `requeue-returned.ts`, `source-review-boundary.ts`, `qa-case/selection.ts`, `delivery-subject.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.044989115536563734 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `digest`, `project-graphql.ts`, `covered-alert/observe.ts`, `audit.ts`, `conversations/conversations.ts`, `retire-backlogged.ts`, `OfficeSnapshot`, `HarnessRequest`, `sanitize`, `request.ts`, `ref_node_path`, `decide-review.ts`, `officeTime`, `ref_node_crypto`, `statusField`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `deliveryInputSha256`, `writer-admission.ts`, `outbox.ts`, `GitHubDelivery`, `MaintenanceRun`, `scheduled-work.ts`, `.getEffect`, `interrupted-work-recovery.ts`, `pr-body.ts`, `queue-repairs.ts`, `assignment-poll.ts`, `Store`, `retire-bot-closed-pr.ts`, `sign-in-unpark.ts`, `verify-retirement.ts`, `call-scope.ts`, `.emit`, `reconcileGitHubWrite`, `dependency-bots/adopt.ts`, `board-preflight.ts`, `restart-writer.ts`, `dependencies.ts`, `record-trigger.ts`, `bot-redo/ledger.ts`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `requeue-returned.ts`, `marker-correction.ts`, `publish-pr.ts`, `service-health.ts`, `scheduler.ts`, `OfficeSnapshot`, `delivery-subject.ts`, `bot-redo/reconcile.ts`, `observe-github-merges.ts`, `accept-stage-result.ts`, `handsOff`, `demand-facts.ts`, `cx`, `original-git.ts`, `enrollment-gate.ts`, `draft-provenance.ts`, `shared.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05535364830863852 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `cost-ledger.ts`, `TicketJob`, `redactEvidence`, `project-graphql.ts`, `agents.ts`, `retire-backlogged.ts`, `sanitize`, `request.ts`, `ref_node_path`, `engine.ts`, `index.ts`, `assignments.ts`, `statusField`, `worker-runtime.ts`, `features/commands.ts`, `deliveryInputSha256`, `deploy.ts`, `command-registry.ts`, `GitHubDelivery`, `weekly-rollup.ts`, `MaintenanceRun`, `projects.ts`, `ticket-evidence.ts`, `source-review-evidence.ts`, `intent.ts`, `pilot-delivery.ts`, `api-routes.ts`, `incidents/routes.ts`, `deploy-command.ts`, `pr-body.ts`, `cms-handoff/capture.ts`, `time-ledger.ts`, `queue-repairs.ts`, `reader-attempts.ts`, `assignment-poll.ts`, `EffectIntent`, `pre-tool-command-inventory.ts`, `admit-improvement.ts`, `.transaction`, `call-scope.ts`, `.emit`, `rate-limit-samples.ts`, `reconcileGitHubWrite`, `service-plist.ts`, `continue-ownership-read.ts`, `restart-writer.ts`, `dependencies.ts`, `source-scan-archive.ts`, `identity-runtime.ts`, `jira-time.ts`, `maintenance/maintenance.ts`, `notifications.ts`, `marker-correction.ts`, `controller-runtime.ts`, `publish-pr.ts`, `service-health.ts`, `jiraBinding`, `accept-stage-result.ts`, `session-bridge.ts`, `accessibility-sources.ts`, `original-git.ts`, `http/commands.ts`, `cms-handoff/ledger.ts`, `shared.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10228270412642669 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.051584547767753876 - nodes in this community are weakly interconnected._