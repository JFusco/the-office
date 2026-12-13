# Graph Report - the-office  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10591 nodes · 49150 edges · 216 communities (206 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1514 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ac6a2615`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shared.ts
- holdReason
- github-delivery.ts
- TicketJob
- decide-review.ts
- digest
- index.tsx
- OfficeSnapshot
- index.tsx
- GitHubDelivery
- run-retrospective.ts
- features.ts
- deploy.ts
- TicketJob
- App.tsx
- deploy.ts
- daily-cto.ts
- observed.ts
- decide-review.ts
- accept-stage-result.ts
- project-graphql.ts
- repair-activation.ts
- features/workflow.ts
- MapView.tsx
- linked-pickup.ts
- MapView.tsx
- record-trigger.ts
- metadata-recheck-cards.ts
- EffectIntent
- marker-correction.ts
- write-boundary.ts
- admit-improvement.ts
- read-inventory.ts
- engine.ts
- ref_node_sqlite
- readBoundedBytesNoFollowSync
- recovery-read-scope.ts
- projects.ts
- source-review-evidence.ts
- ref_node_sqlite
- delivery-retry.ts
- ticket-stage-runner.ts
- Incident
- investigations/ledger.ts
- sanitize
- coordination.ts
- credential-spans.ts
- requireProof
- request.ts
- deploy-command.ts
- stopped-record.ts
- enrollment-gate.ts
- incidents.ts
- OfficeSnapshot
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- pre-tool-command-inventory.py
- project-bindings-config.ts
- cms-handoff/capture.ts
- Library.tsx
- repair-session.ts
- scheduled-captures.ts
- resume-arrivals.ts
- scheduled-captures.ts
- ref_node_crypto
- scheduled-features.ts
- OfficeScene.tsx
- scheduled-work.ts
- audit.ts
- Ticket
- trial-comment.ts
- readBoundedBytesNoFollowSync
- cx
- blocker-followups.ts
- state-parts.ts
- judge-resumes.ts
- blocker-followups.ts
- http/commands.ts
- worker-runtime.ts
- Role
- store/effects.ts
- run-accounting.ts
- candidate-build.ts
- resume-arrivals.ts
- delivery-retry.ts
- accessibility-sources.ts
- pre-tool-vendor-readback.ts
- workflow-log/capture.ts
- features.ts
- source-review-evidence.ts
- it-specialist.ts
- scheduler.ts
- MaintenanceRun
- outbox.ts
- source-scan-archive.ts
- service-health.ts
- cms-handoff/ledger.ts
- file-lesson-issue.ts
- classify-marked-commits.ts
- goal-reporting.ts
- projectPolicy
- pr-observation-graphql.ts
- snapshot-stores.ts
- readiness/failed-check-diagnosis.ts
- telemetry.ts
- intent.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- routing.cjs
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- jira-time.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- observe-github-merges.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- session-bridge.ts
- merge-wiki-sync.cjs
- routing.ts
- publish-refresh.cjs
- work.ts
- on-merge-sync.cjs
- owned-artifact.ts
- on-merge-sync.cjs
- github-calls.ts
- history-budget.ts
- Agents
- own-work.ts
- QuestionStepper.tsx
- poll-timings.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- ref_node_child_process
- viewer.js
- archive-plan.cjs
- poll-timings.ts
- session-context-file.ts
- source-review-boundary.ts
- repoRoot
- archive-plan.cjs
- sign-in-unpark.ts
- preferences-store.ts
- session-context-file.ts
- repoRoot
- time-readback.ts
- recovery-read-report.ts
- RecoveryReadEvidence
- session-scope.ts
- failed-native-files.ts
- session-scope.ts
- recorded-gh-command.ts
- contract.ts
- security.ts
- advance-recovery.ts
- pnpm-age-violation.ts
- follow-checkpoint.ts
- migrations.ts
- plans.cjs
- unsent-time.ts
- transport.ts
- reconcile-merges.cjs
- pre-push-boundary.ts
- npm-inventory.ts
- release-marker-policy.ts
- reconcile-merges.cjs
- recover-native.ts
- telemetry/report.ts
- model-routes.ts
- reconcile-merges.cjs
- base-preflight-read.ts
- dependabot-tracker-timeline.ts
- call-ledger.ts
- release-marker-policy.ts
- commit-object.ts
- source-comparison-packet.ts
- connectWith
- serve-graph.cjs
- DeploymentFence
- LessonReviewState.tsx
- validate_pr_body.cjs
- compare-handoffs.ts
- lesson-digest.ts
- jira-attempts.ts
- claude-session-inventory.ts
- QAResultsCard.tsx
- detail-html.cjs
- assessment.ts
- serve-graph.cjs
- salvage-worktree.ts
- unit-test-scope.mjs
- RecoveryActions
- validate_pr_body.cjs
- schema-refusal.ts
- session-snapshot-cleanup.ts
- claude-session-inventory.ts
- handover-cms.ts
- routing.js
- native-reads.ts
- wait-idle.ts
- qa-plan-retry.ts
- slack-supersession.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- session-snapshot-cleanup.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record

## God Nodes (most connected - your core abstractions)
1. `Store` - 727 edges
2. `TicketJob` - 408 edges
3. `digest()` - 323 edges
4. `command()` - 226 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 187 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 157 edges
9. `workKey()` - 157 edges
10. `StageResult` - 146 edges

## Surprising Connections (you probably didn't know these)
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/closeout/github-closeout.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/github-readiness.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/repairs/queue-repairs.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (216 total, 10 thin omitted)

### Community 0 - "shared.ts"
Cohesion: 0.02
Nodes (201): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), recoverCTOInput(), outputs, originalQuotaReceipts(), requireAssignedCandidate(), actionInventory() (+193 more)

### Community 1 - "holdReason"
Cohesion: 0.04
Nodes (164): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+156 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.03
Nodes (131): readBoundRecovery(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+123 more)

### Community 3 - "TicketJob"
Cohesion: 0.05
Nodes (130): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+122 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.04
Nodes (123): APPROACH_GUIDANCE, ApproachSchema, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, PrerequisitesSchema, SuppliedInstructions (+115 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (119): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+111 more)

### Community 6 - "index.tsx"
Cohesion: 0.03
Nodes (123): ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback, Source (+115 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (111): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), DraftAdmission, NOT_AT_TARGET, activeRetry(), inScope(), withdrawRetry() (+103 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (106): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+98 more)

### Community 9 - "GitHubDelivery"
Cohesion: 0.05
Nodes (97): readBoundResult(), inspect(), pendingQuotaWriter(), hasOrdinaryLaneWrite(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput (+89 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (114): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+106 more)

### Community 11 - "features.ts"
Cohesion: 0.06
Nodes (103): assertDeliveryMayMutate(), assertMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+95 more)

### Community 12 - "deploy.ts"
Cohesion: 0.06
Nodes (95): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, checkRepairTarget(), ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+87 more)

### Community 13 - "TicketJob"
Cohesion: 0.05
Nodes (84): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), initialBacklog(), hasLaneEffect(), readBackLegacyLane(), Route, recordCandidateCleanup() (+76 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (88): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), goalKey() (+80 more)

### Community 15 - "deploy.ts"
Cohesion: 0.05
Nodes (81): ConversationRetry, reconcileConversation(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common (+73 more)

### Community 16 - "daily-cto.ts"
Cohesion: 0.04
Nodes (73): expireLearningPackets(), packetReferences(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+65 more)

### Community 17 - "observed.ts"
Cohesion: 0.05
Nodes (97): DeclaredReviewInput, WriterHandoff, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy() (+89 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (88): jiraQueueProgress(), nextStage(), failedCheckUrl(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+80 more)

### Community 19 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (87): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), draftNoteIds() (+79 more)

### Community 20 - "project-graphql.ts"
Cohesion: 0.07
Nodes (82): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+74 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (89): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+81 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.06
Nodes (68): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+60 more)

### Community 23 - "MapView.tsx"
Cohesion: 0.05
Nodes (74): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+66 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (83): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+75 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.05
Nodes (67): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+59 more)

### Community 26 - "record-trigger.ts"
Cohesion: 0.05
Nodes (72): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+64 more)

### Community 27 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (71): ClaimStore, originalClaims(), retiredStageClaim(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+63 more)

### Community 28 - "EffectIntent"
Cohesion: 0.06
Nodes (55): Write, GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content (+47 more)

### Community 29 - "marker-correction.ts"
Cohesion: 0.07
Nodes (72): readQuotaCandidate(), readSuffix(), correctionChecks(), requiredScripts(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption() (+64 more)

### Community 30 - "write-boundary.ts"
Cohesion: 0.05
Nodes (62): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppOnly (+54 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (72): discoveredAuthor(), writerRefused(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+64 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, ActiveRelease, readActiveRelease(), writeDurableIfAbsent(), recordActive(), releasePaths(), approvedReview() (+49 more)

### Community 33 - "engine.ts"
Cohesion: 0.04
Nodes (44): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+36 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (62): restartStoppedWriters(), unchangedSinceAccepted(), writerRestarted(), canonical(), checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume() (+54 more)

### Community 35 - "readBoundedBytesNoFollowSync"
Cohesion: 0.05
Nodes (61): cleanupDue(), retryCandidateCleanup(), promotionBase(), promotionEffects(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+53 more)

### Community 36 - "recovery-read-scope.ts"
Cohesion: 0.05
Nodes (70): followupAction(), ActionStores, citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+62 more)

### Community 37 - "projects.ts"
Cohesion: 0.06
Nodes (66): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped() (+58 more)

### Community 38 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (73): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), recoverSourceScan(), IssueEvidence, issueLines() (+65 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (64): project, [projectId, jobId, ...extra], originalWriter(), privateInventory(), projectData(), backupDependencies(), record(), RecoveryDependency (+56 more)

### Community 40 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (50): MergeNotifications, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+42 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (70): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+62 more)

### Community 42 - "Incident"
Cohesion: 0.07
Nodes (54): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+46 more)

### Community 43 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (54): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+46 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (49): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+41 more)

### Community 45 - "coordination.ts"
Cohesion: 0.05
Nodes (44): reconcileNoticeConfirmations(), savePickup(), completeNativeCheckpoint(), BrainFollowup, checkpointOutcome(), Outcome, queueCheckpointRetry(), readBackCheckpoint() (+36 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "requireProof"
Cohesion: 0.09
Nodes (57): Publication, publishApproved(), branchQuality(), Candidate, completedJobs(), latest(), observedCreation(), PublicationWindow (+49 more)

### Community 48 - "request.ts"
Cohesion: 0.08
Nodes (63): accountedWrite(), publishedHead(), sha(), NOT_LANDED_SETTLE_MS, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), REBASE (+55 more)

### Community 49 - "deploy-command.ts"
Cohesion: 0.07
Nodes (58): activatedFollow(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), health, CONTROLLER_ENTRY (+50 more)

### Community 50 - "stopped-record.ts"
Cohesion: 0.08
Nodes (53): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause() (+45 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.13
Nodes (55): automaticPickupStatus(), createFeature(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+47 more)

### Community 52 - "incidents.ts"
Cohesion: 0.07
Nodes (59): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+51 more)

### Community 53 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (53): TelemetryReport, FeatureWorkspaceProps, SnapshotAcceptance, demoSnapshot(), tourStages, useOffice(), displayAgentTask(), LiveAgentTask() (+45 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (53): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs() (+45 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (55): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+47 more)

### Community 57 - "pre-tool-command-inventory.py"
Cohesion: 0.07
Nodes (45): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+37 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.10
Nodes (44): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), document() (+36 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.07
Nodes (50): knowledgeChatPrompt(), chatRecords(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, lessonRank(), priority() (+42 more)

### Community 60 - "Library.tsx"
Cohesion: 0.08
Nodes (41): guidanceExcerpt(), KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+33 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (46): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+38 more)

### Community 62 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (36): GitHubOperations, credentialOptions(), writerSuccessor(), OFFICE_REPOSITORY, Assessment, closeNativeRefresh(), fingerprint(), PublishedPR (+28 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (49): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle() (+41 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.09
Nodes (53): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+45 more)

### Community 66 - "scheduled-features.ts"
Cohesion: 0.10
Nodes (47): featureItemComplete(), reconcileFeatureCompletion(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), helperTelemetry(), reserveReplacement() (+39 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (53): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+45 more)

### Community 68 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (13): writerOutbox(), QuestionNotifications, GitHubCalls, CommittedBrain, InFlightOperations, recoveryReadProject(), deliveryTeamQueue(), officeDiagnostics() (+5 more)

### Community 69 - "audit.ts"
Cohesion: 0.07
Nodes (52): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+44 more)

### Community 70 - "Ticket"
Cohesion: 0.06
Nodes (39): runningRevision(), runningRevision(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+31 more)

### Community 71 - "trial-comment.ts"
Cohesion: 0.09
Nodes (41): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+33 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (44): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+36 more)

### Community 73 - "cx"
Cohesion: 0.10
Nodes (45): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+37 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+43 more)

### Community 75 - "state-parts.ts"
Cohesion: 0.10
Nodes (40): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+32 more)

### Community 76 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+35 more)

### Community 77 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (44): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+36 more)

### Community 78 - "http/commands.ts"
Cohesion: 0.07
Nodes (43): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+35 more)

### Community 79 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (37): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), resolveModelRoute(), labels, toolActivity(), workerActivity() (+29 more)

### Community 80 - "Role"
Cohesion: 0.10
Nodes (45): Classification, ClassifyInput, classifyMarkedCommits(), fetchMissingTips(), hasCommit(), isSha(), Options, originalGit() (+37 more)

### Community 81 - "store/effects.ts"
Cohesion: 0.09
Nodes (38): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+30 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.09
Nodes (37): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, codexHome(), createdAt(), dayDirs() (+29 more)

### Community 83 - "candidate-build.ts"
Cohesion: 0.08
Nodes (40): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+32 more)

### Community 84 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (38): DisplayReading, isDisplayRecovery(), assessResumes(), Standing, forAssignment(), forCheckpoint(), displayRecheck(), original() (+30 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (41): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+33 more)

### Community 86 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (38): captureMaintenanceStep(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding, findingFields (+30 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+32 more)

### Community 88 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (35): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+27 more)

### Community 89 - "features.ts"
Cohesion: 0.10
Nodes (36): confirmBrief(), FeaturePlanningBindings, applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), pendingQuestions(), canReleaseOrdinary() (+28 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.12
Nodes (37): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+29 more)

### Community 91 - "it-specialist.ts"
Cohesion: 0.10
Nodes (28): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot() (+20 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.09
Nodes (20): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+12 more)

### Community 93 - "MaintenanceRun"
Cohesion: 0.10
Nodes (34): CheckpointEligibility, vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun() (+26 more)

### Community 94 - "outbox.ts"
Cohesion: 0.10
Nodes (32): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved() (+24 more)

### Community 95 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 96 - "service-health.ts"
Cohesion: 0.09
Nodes (29): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+21 more)

### Community 97 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.14
Nodes (36): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+28 more)

### Community 100 - "goal-reporting.ts"
Cohesion: 0.11
Nodes (34): githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB (+26 more)

### Community 101 - "projectPolicy"
Cohesion: 0.11
Nodes (29): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+21 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (32): ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+24 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 104 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (31): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+23 more)

### Community 105 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): comparable(), EvidenceOutcome, recordRunEvidence(), CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow (+22 more)

### Community 106 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.13
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.16
Nodes (26): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 109 - "routing.cjs"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.16
Nodes (23): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+15 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.15
Nodes (7): JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 114 - "jira-time.ts"
Cohesion: 0.12
Nodes (23): assertQuestionVisibility(), implementationPreview(), implementationContinuationRoute(), goalHistory(), GoalInput, saveGoal(), apiRoute(), codeGraphBlob() (+15 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (19): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, LiveSession, ContextThread (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "session-bridge.ts"
Cohesion: 0.14
Nodes (24): comparePatchHistory(), matchesPatchTarget(), withGitHubOperation(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue() (+16 more)

### Community 122 - "merge-wiki-sync.cjs"
Cohesion: 0.14
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 123 - "routing.ts"
Cohesion: 0.11
Nodes (15): LOCAL_BINDINGS, Subscription, QuotaAssignment, QuotaObservations, attachments, classifyRefusal(), confirmedRefusal(), metadata (+7 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 126 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 127 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (24): readWriterReceipts(), read(), unassigned(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollowSync(), readOwnedSessionArtifact() (+16 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (21): FeatureQuestionProjection, FeatureRound, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound() (+13 more)

### Community 129 - "github-calls.ts"
Cohesion: 0.13
Nodes (9): bindGitHubRunner(), Runner, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples (+1 more)

### Community 130 - "history-budget.ts"
Cohesion: 0.12
Nodes (15): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+7 more)

### Community 131 - "Agents"
Cohesion: 0.09
Nodes (14): itChatPrompt(), jiraIntakePrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState() (+6 more)

### Community 132 - "own-work.ts"
Cohesion: 0.13
Nodes (24): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+16 more)

### Community 133 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (20): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+12 more)

### Community 134 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "ref_node_child_process"
Cohesion: 0.11
Nodes (16): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), file, folder (+8 more)

### Community 139 - "viewer.js"
Cohesion: 0.15
Nodes (16): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), add(), CodexRequest, CodexTokens (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "poll-timings.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.16
Nodes (17): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+9 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.14
Nodes (22): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, sourceStop(), accessibilitySources() (+14 more)

### Community 144 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.20
Nodes (18): quotaReplayBlocker(), unreplayableQuotaWriter(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+10 more)

### Community 146 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 148 - "session-context-file.ts"
Cohesion: 0.15
Nodes (16): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), probeProcessGroup() (+8 more)

### Community 149 - "repoRoot"
Cohesion: 0.19
Nodes (15): historyOid(), CoveringPull, MergeAfterAlertFix, verifyLanding(), ambiguous(), commitSeries(), LandedPull, landingBoundary() (+7 more)

### Community 150 - "time-readback.ts"
Cohesion: 0.15
Nodes (16): Attempt, JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger, dueReadback() (+8 more)

### Community 151 - "recovery-read-report.ts"
Cohesion: 0.16
Nodes (19): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit (+11 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "contract.ts"
Cohesion: 0.22
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 158 - "security.ts"
Cohesion: 0.12
Nodes (18): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+10 more)

### Community 159 - "advance-recovery.ts"
Cohesion: 0.24
Nodes (14): actions, advanceRecovery(), Commit, RecoveryCase, caseHistory(), due(), finishCases(), FollowUp (+6 more)

### Community 160 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 161 - "follow-checkpoint.ts"
Cohesion: 0.25
Nodes (14): closed(), FollowSession, followStatus(), inspect(), Policy, Session, stat(), withFollowCheckpoint() (+6 more)

### Community 162 - "migrations.ts"
Cohesion: 0.17
Nodes (12): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, CONSOLIDATED, CONSOLIDATED_AT, seedProjectLessons(), SEEDS, seedOfficeLessons() (+4 more)

### Community 163 - "plans.cjs"
Cohesion: 0.21
Nodes (15): CostEntry, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 164 - "unsent-time.ts"
Cohesion: 0.20
Nodes (15): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, dueUnsent(), releaseUnsent() (+7 more)

### Community 165 - "transport.ts"
Cohesion: 0.19
Nodes (10): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, descriptorEnd(), validExtraFields(), workflowZipEntries() (+2 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 168 - "npm-inventory.ts"
Cohesion: 0.24
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 169 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.40
Nodes (8): assignmentDiagnostics(), diagnosticContext(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps()

### Community 171 - "recover-native.ts"
Cohesion: 0.31
Nodes (13): changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion(), NativeCompletion, nativeRecoveryEvidence(), nightly() (+5 more)

### Community 172 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (12): readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent, records(), retireIncompleteHistory() (+4 more)

### Community 173 - "model-routes.ts"
Cohesion: 0.20
Nodes (12): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, qaPolicyRoute(), validModelSetting(), claudeArguments(), claudeRepairArguments() (+4 more)

### Community 174 - "reconcile-merges.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 175 - "base-preflight-read.ts"
Cohesion: 0.38
Nodes (10): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, settledBasePreflightWrite(), basePreflightReads(), ref() (+2 more)

### Community 176 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 177 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 178 - "release-marker-policy.ts"
Cohesion: 0.31
Nodes (11): coveredMaintenanceStop(), nativeRecoveryAuthority(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), failedNativeScope() (+3 more)

### Community 179 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 180 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 181 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 184 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 187 - "lesson-digest.ts"
Cohesion: 0.33
Nodes (7): DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS, pendingLessonDecisions()

### Community 188 - "jira-attempts.ts"
Cohesion: 0.39
Nodes (8): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent()

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "QAResultsCard.tsx"
Cohesion: 0.42
Nodes (6): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), Report()

### Community 191 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 192 - "assessment.ts"
Cohesion: 0.29
Nodes (7): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row

### Community 193 - "serve-graph.cjs"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 200 - "claude-session-inventory.ts"
Cohesion: 0.60
Nodes (5): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 201 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 202 - "routing.js"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 203 - "native-reads.ts"
Cohesion: 0.50
Nodes (4): decode(), Native, NativeRead, nativeReads()

### Community 204 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 206 - "slack-supersession.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `holdReason`, `github-delivery.ts`, `decide-review.ts`, `digest`, `index.tsx`, `OfficeSnapshot`, `GitHubDelivery`, `run-retrospective.ts`, `features.ts`, `deploy.ts`, `TicketJob`, `deploy.ts`, `daily-cto.ts`, `observed.ts`, `accept-stage-result.ts`, `project-graphql.ts`, `repair-activation.ts`, `features/workflow.ts`, `MapView.tsx`, `linked-pickup.ts`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `EffectIntent`, `marker-correction.ts`, `write-boundary.ts`, `admit-improvement.ts`, `engine.ts`, `ref_node_sqlite`, `readBoundedBytesNoFollowSync`, `source-review-evidence.ts`, `ref_node_sqlite`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `Incident`, `investigations/ledger.ts`, `sanitize`, `coordination.ts`, `requireProof`, `request.ts`, `enrollment-gate.ts`, `incidents.ts`, `OfficeSnapshot`, `maintenance/maintenance.ts`, `scheduled-work.ts`, `pre-tool-command-inventory.py`, `project-bindings-config.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `scheduled-features.ts`, `scheduled-work.ts`, `audit.ts`, `trial-comment.ts`, `readBoundedBytesNoFollowSync`, `cx`, `blocker-followups.ts`, `state-parts.ts`, `judge-resumes.ts`, `http/commands.ts`, `worker-runtime.ts`, `Role`, `store/effects.ts`, `run-accounting.ts`, `candidate-build.ts`, `resume-arrivals.ts`, `delivery-retry.ts`, `accessibility-sources.ts`, `pre-tool-vendor-readback.ts`, `workflow-log/capture.ts`, `features.ts`, `it-specialist.ts`, `scheduler.ts`, `MaintenanceRun`, `outbox.ts`, `cms-handoff/ledger.ts`, `file-lesson-issue.ts`, `goal-reporting.ts`, `projectPolicy`, `pr-observation-graphql.ts`, `readiness/failed-check-diagnosis.ts`, `telemetry.ts`, `intent.ts`, `backup-stores.ts`, `audit-plan-candidates.cjs`, `routing.cjs`, `JiraIssuePublisher`, `jira-time.ts`, `ref_node_child_process`, `observe-github-merges.ts`, `session-bridge.ts`, `merge-wiki-sync.cjs`, `routing.ts`, `owned-artifact.ts`, `Agents`, `own-work.ts`, `QuestionStepper.tsx`, `poll-timings.ts`, `poll-timings.ts`, `session-context-file.ts`, `source-review-boundary.ts`, `archive-plan.cjs`, `sign-in-unpark.ts`, `time-readback.ts`, `advance-recovery.ts`, `follow-checkpoint.ts`, `plans.cjs`, `unsent-time.ts`, `reconcile-merges.cjs`, `recover-native.ts`, `telemetry/report.ts`, `base-preflight-read.ts`, `dependabot-tracker-timeline.ts`, `release-marker-policy.ts`, `source-comparison-packet.ts`, `jira-attempts.ts`, `assessment.ts`, `RecoveryActions`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.023926919695753546 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `scheduled-captures.ts` to `shared.ts`, `holdReason`, `github-delivery.ts`, `Agents`, `decide-review.ts`, `QuestionStepper.tsx`, `index.tsx`, `OfficeSnapshot`, `poll-timings.ts`, `GitHubDelivery`, `viewer.js`, `deploy.ts`, `TicketJob`, `deploy.ts`, `daily-cto.ts`, `observed.ts`, `source-review-boundary.ts`, `project-graphql.ts`, `features/workflow.ts`, `MapView.tsx`, `time-readback.ts`, `metadata-recheck-cards.ts`, `EffectIntent`, `write-boundary.ts`, `admit-improvement.ts`, `engine.ts`, `recovery-read-scope.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `Incident`, `recover-native.ts`, `telemetry/report.ts`, `coordination.ts`, `requireProof`, `request.ts`, `deploy-command.ts`, `release-marker-policy.ts`, `connectWith`, `maintenance/maintenance.ts`, `pre-tool-command-inventory.py`, `project-bindings-config.ts`, `repair-session.ts`, `resume-arrivals.ts`, `salvage-worktree.ts`, `scheduled-work.ts`, `Ticket`, `trial-comment.ts`, `readBoundedBytesNoFollowSync`, `cx`, `state-parts.ts`, `blocker-followups.ts`, `http/commands.ts`, `worker-runtime.ts`, `Role`, `store/effects.ts`, `candidate-build.ts`, `accessibility-sources.ts`, `pre-tool-vendor-readback.ts`, `source-scan-archive.ts`, `service-health.ts`, `cms-handoff/ledger.ts`, `projectPolicy`, `intent.ts`, `audit-plan-candidates.cjs`, `routing.cjs`, `JiraIssuePublisher`, `jira-time.ts`, `observe-github-merges.ts`, `session-bridge.ts`, `merge-wiki-sync.cjs`, `owned-artifact.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.03593276384678975 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `shared.ts`, `holdReason`, `github-delivery.ts`, `TicketJob`, `decide-review.ts`, `digest`, `OfficeSnapshot`, `GitHubDelivery`, `run-retrospective.ts`, `features.ts`, `archive-plan.cjs`, `sign-in-unpark.ts`, `accept-stage-result.ts`, `project-graphql.ts`, `repoRoot`, `decide-review.ts`, `linked-pickup.ts`, `metadata-recheck-cards.ts`, `marker-correction.ts`, `migrations.ts`, `ref_node_sqlite`, `readBoundedBytesNoFollowSync`, `ticket-stage-runner.ts`, `coordination.ts`, `base-preflight-read.ts`, `request.ts`, `stopped-record.ts`, `incidents.ts`, `maintenance/maintenance.ts`, `scheduled-work.ts`, `QAResultsCard.tsx`, `assessment.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `scheduled-work.ts`, `audit.ts`, `cx`, `routing.js`, `blocker-followups.ts`, `Role`, `delivery-retry.ts`, `workflow-log/capture.ts`, `it-specialist.ts`, `scheduler.ts`, `MaintenanceRun`, `outbox.ts`, `classify-marked-commits.ts`, `goal-reporting.ts`, `readiness/failed-check-diagnosis.ts`, `backup-stores.ts`, `routing.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03407821229050279 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.04976413527340376 - nodes in this community are weakly interconnected._