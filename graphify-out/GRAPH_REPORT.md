# Graph Report - the-office  (2026-12-10)

## Corpus Check
- 1721 files · ~764,438 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9404 nodes · 43305 edges · 214 communities (205 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1348 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d293ed2e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- holdReason
- LoadingState
- route-activation.ts
- metadata-admission.ts
- project-graphql.ts
- officeTime
- index.tsx
- incidents/routes.ts
- handsOff
- PMQueue.tsx
- jira-stage.ts
- App.tsx
- superseded-wiki-pr.ts
- metadata-park-words.ts
- MapView.tsx
- judge-resumes.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- sanitize
- trial-comment.ts
- features.ts
- TicketJob
- features/commands.ts
- provider-observation.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- github-delivery.ts
- EffectIntent
- MaintenanceRun
- assignments.ts
- HistoryRefusal
- stopped-record.ts
- reconcileGitHubWrite
- goal-reviews.ts
- pre-tool-command-inventory.py
- producer.ts
- incidents.ts
- deploy.ts
- index.ts
- Ticket
- readiness/failed-check-diagnosis.ts
- redactEvidence
- blocker-followups.ts
- vendor-readback-action.ts
- delivery-retry.ts
- store.ts
- pr-observation-graphql.ts
- closeout-recovery.ts
- ref_zod
- Conversation.tsx
- workflow-log/capture.ts
- project-bindings.ts
- covered-alert/observe.ts
- deploy-plan.ts
- worker-runtime.ts
- shared.ts
- work.ts
- sanitizeObject
- indeterminate
- record-trigger.ts
- investigations/ledger.ts
- call-scope.ts
- retire-backlogged.ts
- audit.ts
- recovery-read-scope.ts
- assignment-poll.ts
- .emit
- coordination-pump.ts
- deploy-plan.ts
- attested-metadata-intent.ts
- rate-limit-samples.ts
- Role
- ref_node_sqlite
- knowledge.ts
- ref_node_child_process
- office-authors.ts
- ticket-evidence.ts
- own-work.ts
- common.cjs
- StateParts
- intent.ts
- .transaction
- Offices
- api-routes.ts
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- readRepo
- bound-writer.ts
- session-bridge.ts
- cms-handoff/ledger.ts
- archive-plan.cjs
- pilot-delivery.ts
- .getEffect
- cost-ledger.ts
- security.ts
- observe-github-merges.ts
- jira-time.ts
- identity-runtime.ts
- publish-metadata.ts
- telemetry.ts
- backup-stores.ts
- retry-binding.ts
- stage-result-schema.ts
- run-accounting.ts
- owner-merged-stopped.ts
- session-context-file.ts
- metadata-context.ts
- session-context-client.ts
- replay.ts
- outbox.ts
- app-config.ts
- prewriter.ts
- on-merge-sync.cjs
- daily-cto.ts
- marker-correction.ts
- TelemetryPanel.tsx
- observe-metadata-patch.ts
- DeploymentFence
- QuestionStepper.tsx
- telemetry/report.ts
- launch-profile.ts
- write-boundary.ts
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- service-plist.ts
- jira-azure/issue-publication.ts
- session-context-file.ts
- qa-case/reader.ts
- quota-writer-attribution.ts
- projects.ts
- spawn-command.ts
- operationPaths
- scheduler.ts
- on-merge-sync.cjs
- publish-pr.ts
- digest
- ref_zod
- local-history.ts
- useOfficePreferences.ts
- refresh-issue-state.cjs
- lesson-selection.ts
- codex-rollout.ts
- interrupted-work-recovery.ts
- fetch-history.ts
- deliveryInputSha256
- cms-handoff/capture.ts
- call-ledger.ts
- harness-baseline.ts
- Store
- viewer.js
- attested-metadata-advisories.ts
- session-scope.ts
- sign-in-unpark.ts
- plans.cjs
- RecoveryReadEvidence
- timed-statements.ts
- conflict-refresh-budget.ts
- it-specialist.ts
- coordination.ts
- cms-source-coverage.ts
- pr-body.ts
- reconcile-merges.cjs
- preparation-board-provenance.ts
- release-marker-policy.ts
- board-preflight.ts
- OfficeConfigView.tsx
- connectWith
- demand-facts.ts
- executable-acl.ts
- useLiveTiming.ts
- queue-repairs.ts
- resume-control.ts
- cms-handoff/selection.ts
- checkout-status.ts
- serve-graph.cjs
- project-policy-config.ts
- validate_pr_body.cjs
- transport.ts
- claude-session-inventory.ts
- pr-conversation-comment.ts
- delivery-subject.ts
- office-config.ts
- extract-worker.mjs
- merge-wiki-sync.cjs
- push-destination.ts
- LiveSession
- incident-command.ts
- reconcile-merges.cjs
- workflow-recovery-audit.ts
- history-budget.ts
- reconcile-diagnosis.ts
- packed-consumer-pnpm.ts
- session-snapshot-cleanup.ts
- verify-covered-alert.ts
- hasUncertainEffects
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- server/cli.ts
- reuse-quality.mjs
- restoreInPlace

## God Nodes (most connected - your core abstractions)
1. `Store` - 663 edges
2. `TicketJob` - 402 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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

## Communities (214 total, 9 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.05
Nodes (162): observePrerequisites(), verifyQuotaWriterReview(), partialLocalCleanupCandidate(), completedPreparation(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+154 more)

### Community 1 - "holdReason"
Cohesion: 0.06
Nodes (73): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), unreplayableQuotaWriter(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal() (+65 more)

### Community 2 - "LoadingState"
Cohesion: 0.09
Nodes (39): guidanceExcerpt(), KnowledgeActivity, FeatureDocuments(), MarkdownBody, views, Activity(), ActivityTimeline(), AssignmentKnowledge() (+31 more)

### Community 3 - "route-activation.ts"
Cohesion: 0.15
Nodes (28): RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal() (+20 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.13
Nodes (36): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), attestedDescriptionProof(), Binding, historyBeforeWrite(), matchesBoundDescription() (+28 more)

### Community 5 - "project-graphql.ts"
Cohesion: 0.07
Nodes (72): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+64 more)

### Community 6 - "officeTime"
Cohesion: 0.06
Nodes (130): marker(), clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime() (+122 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (94): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+86 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (52): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+44 more)

### Community 9 - "handsOff"
Cohesion: 0.06
Nodes (93): assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview(), compactSteps() (+85 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.07
Nodes (70): writerOutbox(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+62 more)

### Community 11 - "jira-stage.ts"
Cohesion: 0.06
Nodes (57): stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), conflictApprovalGuidance(), changeScopeNote(), movedHeadNote() (+49 more)

### Community 12 - "App.tsx"
Cohesion: 0.05
Nodes (56): OfficeProposal, RetrospectiveRecord, WeeklyRollup, keyOf(), LessonReviewProvider(), finish(), start(), sendingKey() (+48 more)

### Community 13 - "superseded-wiki-pr.ts"
Cohesion: 0.06
Nodes (104): abandon(), awaitingContainment(), CommentStep, continueSupersededWikiPR(), firstCheck(), Guard, guards(), matchesClosedIssue() (+96 more)

### Community 14 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 16 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (44): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+36 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, activeMetadataPark(), finishMetadataPark() (+68 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+63 more)

### Community 19 - "jiraBinding"
Cohesion: 0.08
Nodes (64): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+56 more)

### Community 20 - "sanitize"
Cohesion: 0.04
Nodes (69): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+61 more)

### Community 21 - "trial-comment.ts"
Cohesion: 0.10
Nodes (43): CommentReceipt, ProofComment, ActiveEntry, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState() (+35 more)

### Community 22 - "features.ts"
Cohesion: 0.07
Nodes (60): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), DiscoverySchema (+52 more)

### Community 23 - "TicketJob"
Cohesion: 0.04
Nodes (91): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readQuotaCandidate(), writerRestartInstruction(), activeRetry(), assertNoModelFallback(), enterBoundRetry() (+83 more)

### Community 24 - "features/commands.ts"
Cohesion: 0.22
Nodes (19): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction() (+11 more)

### Community 25 - "provider-observation.ts"
Cohesion: 0.07
Nodes (47): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure (+39 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.06
Nodes (67): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+59 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (47): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+39 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (44): automaticPickupStatus(), promotionWait(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+36 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.10
Nodes (71): DeliveryAuthorityInput, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+63 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): captureMaintenanceStep(), closingPull(), sourceReview(), sourceReviewFindings, assignProducedIssue(), ProducedIssue, candidateOwner(), SETTLED (+29 more)

### Community 32 - "github-delivery.ts"
Cohesion: 0.07
Nodes (66): currentBoundWorker(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+58 more)

### Community 33 - "EffectIntent"
Cohesion: 0.06
Nodes (42): Write, featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureWorkflow (+34 more)

### Community 34 - "MaintenanceRun"
Cohesion: 0.06
Nodes (66): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft (+58 more)

### Community 35 - "assignments.ts"
Cohesion: 0.08
Nodes (42): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+34 more)

### Community 36 - "HistoryRefusal"
Cohesion: 0.25
Nodes (16): HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyOid(), historyProject(), pinHistory(), readFixedAlert() (+8 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.09
Nodes (52): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause() (+44 more)

### Community 38 - "reconcileGitHubWrite"
Cohesion: 0.05
Nodes (108): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+100 more)

### Community 39 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (27): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+19 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "producer.ts"
Cohesion: 0.11
Nodes (25): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+17 more)

### Community 42 - "incidents.ts"
Cohesion: 0.08
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+45 more)

### Community 43 - "deploy.ts"
Cohesion: 0.10
Nodes (39): abandon(), advance(), Commit, DEPLOY_STEPS, DeployFacts, DeployStatus, Digest, RollbackFacts (+31 more)

### Community 44 - "index.ts"
Cohesion: 0.07
Nodes (31): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+23 more)

### Community 45 - "Ticket"
Cohesion: 0.07
Nodes (43): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+35 more)

### Community 46 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (48): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed() (+40 more)

### Community 47 - "redactEvidence"
Cohesion: 0.07
Nodes (55): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+47 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+48 more)

### Community 49 - "vendor-readback-action.ts"
Cohesion: 0.12
Nodes (29): baselined(), baselineLearning(), maintainLearning(), vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock() (+21 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.20
Nodes (23): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+15 more)

### Community 51 - "store.ts"
Cohesion: 0.04
Nodes (82): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), originalQuotaReceipts() (+74 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+45 more)

### Community 53 - "closeout-recovery.ts"
Cohesion: 0.09
Nodes (49): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+41 more)

### Community 54 - "ref_zod"
Cohesion: 0.09
Nodes (44): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+36 more)

### Community 55 - "Conversation.tsx"
Cohesion: 0.08
Nodes (40): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText() (+32 more)

### Community 56 - "workflow-log/capture.ts"
Cohesion: 0.15
Nodes (19): checkPrivateLogFile(), FileIdentity, sameFile(), UnsafeLogDirectory, inspectWorkflowLog(), readPrivateFile(), sameIdentity(), file (+11 more)

### Community 57 - "project-bindings.ts"
Cohesion: 0.09
Nodes (40): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR (+32 more)

### Community 58 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (60): notOwned(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent() (+52 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (37): runningRevision(), runningRevision(), ROOT, runtimeRevision(), ActiveRelease, BUILD_ENV, buildRelease(), BuildReleaseOptions (+29 more)

### Community 60 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (94): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+86 more)

### Community 61 - "shared.ts"
Cohesion: 0.04
Nodes (84): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), NO_RECORD (+76 more)

### Community 62 - "work.ts"
Cohesion: 0.09
Nodes (27): deliveryRetryDecisions(), WriterEvidence, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, ProjectObservation, LANES (+19 more)

### Community 63 - "sanitizeObject"
Cohesion: 0.36
Nodes (5): sanitizeObject(), comparable(), EvidenceOutcome, recordRunEvidence(), parseWorkerResult()

### Community 64 - "indeterminate"
Cohesion: 0.29
Nodes (16): hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), WalkedCommit, ancestor() (+8 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.08
Nodes (48): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), LEARNING_BASELINES, maintenanceSubject(), MaintenanceSubjectFacts, clip() (+40 more)

### Community 66 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (55): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests() (+47 more)

### Community 67 - "call-scope.ts"
Cohesion: 0.09
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+33 more)

### Community 68 - "retire-backlogged.ts"
Cohesion: 0.12
Nodes (26): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+18 more)

### Community 69 - "audit.ts"
Cohesion: 0.10
Nodes (35): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+27 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (44): readQuotaEffects(), quotaLinkedPR(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+36 more)

### Community 71 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (55): currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot(), pinCourier (+47 more)

### Community 72 - ".emit"
Cohesion: 0.06
Nodes (51): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+43 more)

### Community 73 - "coordination-pump.ts"
Cohesion: 0.19
Nodes (17): reconcileNoticeConfirmations(), dependencyCompletionKey(), BrainFollowup, reconcileContinuations(), dailyCheckpointRoute(), Project, pruneCompletedReads(), READ_OPERATIONS (+9 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (44): stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+36 more)

### Community 75 - "attested-metadata-intent.ts"
Cohesion: 0.12
Nodes (17): effectId, input, sha256, verifyOriginalLead(), enqueueMetadataRecovery(), hash, originalMetadataWorker(), readHistoryScope() (+9 more)

### Community 76 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (18): bindGitHubRunner(), Runner, GitHubCalls, WriteCredential, SelectedWriter, credentialOptions(), currentWriteCredential(), scope (+10 more)

### Community 77 - "Role"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+24 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 79 - "knowledge.ts"
Cohesion: 0.06
Nodes (40): normalizeStatement(), LessonBrainAudit, LessonBrainOverlap, decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson() (+32 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 81 - "office-authors.ts"
Cohesion: 0.25
Nodes (14): githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor(), routeCutover(), routeEntry(), routeOf() (+6 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+26 more)

### Community 83 - "own-work.ts"
Cohesion: 0.06
Nodes (52): nextAttemptAt(), finishedSubjectResolution(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT (+44 more)

### Community 84 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 85 - "StateParts"
Cohesion: 0.19
Nodes (7): joinParts(), PartRow, SavedSelection, SavedStateConflict, selectSaved(), partSize(), StateParts

### Community 86 - "intent.ts"
Cohesion: 0.13
Nodes (25): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+17 more)

### Community 87 - ".transaction"
Cohesion: 0.08
Nodes (44): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), document(), featureRoot(), manifestFromPlan() (+36 more)

### Community 88 - "Offices"
Cohesion: 0.11
Nodes (4): CommittedBrain, InFlightOperations, deliveryTeamQueue(), Offices

### Community 89 - "api-routes.ts"
Cohesion: 0.14
Nodes (22): implementationContinuationRoute(), goalHistory(), apiRoute(), preferencesRoute(), codeGraphBlob(), exec, Git, git() (+14 more)

### Community 90 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+14 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.18
Nodes (28): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+20 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.11
Nodes (35): quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+27 more)

### Community 93 - "readRepo"
Cohesion: 0.05
Nodes (95): Execute, commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+87 more)

### Community 94 - "bound-writer.ts"
Cohesion: 0.11
Nodes (28): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey(), currentSubscription() (+20 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.22
Nodes (16): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+8 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 98 - "pilot-delivery.ts"
Cohesion: 0.13
Nodes (46): deliveryIntakeBlocker(), intakeControls(), compatible(), dependencyEligibility(), issueKey(), validatePrerequisites(), approvedDelivery(), bindDelivery() (+38 more)

### Community 99 - ".getEffect"
Cohesion: 0.12
Nodes (39): activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), readParkComment(), assertReturnEffect(), attemptedReturn() (+31 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 101 - "security.ts"
Cohesion: 0.09
Nodes (27): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), BEARER_CREDENTIAL (+19 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.04
Nodes (96): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), attempted(), attemptState() (+88 more)

### Community 104 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (32): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppPrincipals (+24 more)

### Community 105 - "publish-metadata.ts"
Cohesion: 0.25
Nodes (20): assessPRMetadata(), captureAssessment(), originalProposal(), PRMetadataAssessmentSchema, savedMetadataAssessment(), validateSaved(), metadataClaim(), assertMetadataBinding() (+12 more)

### Community 106 - "telemetry.ts"
Cohesion: 0.10
Nodes (25): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+17 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 108 - "retry-binding.ts"
Cohesion: 0.16
Nodes (22): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+14 more)

### Community 109 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (21): ApproachSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema, EvidenceSchema (+13 more)

### Community 110 - "run-accounting.ts"
Cohesion: 0.14
Nodes (23): BoundedRead, backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting() (+15 more)

### Community 111 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+12 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 113 - "metadata-context.ts"
Cohesion: 0.22
Nodes (17): verifyAttestedPostWrite(), retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor(), settledEarlierMetadataRepair(), dispatchedMetadataEffect(), acceptMetadataReview(), currentMetadata() (+9 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 115 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 116 - "outbox.ts"
Cohesion: 0.12
Nodes (36): githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+28 more)

### Community 117 - "app-config.ts"
Cohesion: 0.14
Nodes (24): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+16 more)

### Community 118 - "prewriter.ts"
Cohesion: 0.23
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.10
Nodes (25): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+17 more)

### Community 120 - "daily-cto.ts"
Cohesion: 0.07
Nodes (40): expireLearningPackets(), packetReferences(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+32 more)

### Community 121 - "marker-correction.ts"
Cohesion: 0.04
Nodes (106): Classification, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+98 more)

### Community 122 - "TelemetryPanel.tsx"
Cohesion: 0.24
Nodes (17): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+9 more)

### Community 123 - "observe-metadata-patch.ts"
Cohesion: 0.18
Nodes (18): comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource, refField() (+10 more)

### Community 124 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 125 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (29): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRound, FeatureRoundAuthor, OutboxQuestionRound() (+21 more)

### Community 126 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 127 - "launch-profile.ts"
Cohesion: 0.28
Nodes (8): captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 128 - "write-boundary.ts"
Cohesion: 0.17
Nodes (18): operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), executeGitHubWrite(), Identified (+10 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "service-plist.ts"
Cohesion: 0.24
Nodes (13): bootout(), bootstrap(), Execute, serviceLoaded(), Execute, PlistSchema, scriptOf(), SERVICE_LABEL (+5 more)

### Community 133 - "jira-azure/issue-publication.ts"
Cohesion: 0.14
Nodes (11): JiraFeaturePublisher, PublicationReceipt, intakeJql(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition (+3 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 135 - "qa-case/reader.ts"
Cohesion: 0.15
Nodes (14): originalCase(), assessment, caseAssessment, commit, readCaseAssessment(), readerStage, sha, text (+6 more)

### Community 136 - "quota-writer-attribution.ts"
Cohesion: 0.27
Nodes (13): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+5 more)

### Community 137 - "projects.ts"
Cohesion: 0.06
Nodes (60): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeLocation(), projectListScope(), AlertAssessor, assertAlertAssessors() (+52 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.11
Nodes (26): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+18 more)

### Community 139 - "operationPaths"
Cohesion: 0.37
Nodes (9): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), createDeployToken(), readDeployToken(), removeDeployToken(), endDeployment() (+1 more)

### Community 140 - "scheduler.ts"
Cohesion: 0.08
Nodes (23): Clock, checkpointLabel(), PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+15 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.17
Nodes (25): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render() (+17 more)

### Community 142 - "publish-pr.ts"
Cohesion: 0.06
Nodes (51): CARD_STATUS_QUERY, retryRead(), publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead() (+43 more)

### Community 143 - "digest"
Cohesion: 0.07
Nodes (36): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, historicalPrLink(), validDraftBody(), ghLogCacheEvidence() (+28 more)

### Community 144 - "ref_zod"
Cohesion: 0.04
Nodes (116): actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+108 more)

### Community 145 - "local-history.ts"
Cohesion: 0.24
Nodes (12): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), inheritedOverrides, inspectionEnv, inspectionOverrides() (+4 more)

### Community 146 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 148 - "lesson-selection.ts"
Cohesion: 0.16
Nodes (15): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+7 more)

### Community 149 - "codex-rollout.ts"
Cohesion: 0.18
Nodes (13): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+5 more)

### Community 150 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 151 - "fetch-history.ts"
Cohesion: 0.33
Nodes (10): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryPin, HistorySource, Pull, commitPresent() (+2 more)

### Community 152 - "deliveryInputSha256"
Cohesion: 0.08
Nodes (60): queueMergeNotice(), resume(), resumeProviderReviews(), observe(), settleOwnerMergedStopped(), currentAttestedRecheck(), checkJobAgreement(), isKnownCheckStatus() (+52 more)

### Community 153 - "cms-handoff/capture.ts"
Cohesion: 0.23
Nodes (12): cmsCaptureContext(), CmsCaptureRefusal, CmsCaptureWitness, originShape, payloadShape, proofStage(), responseShape, verifyCmsCapture() (+4 more)

### Community 154 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 155 - "harness-baseline.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 156 - "Store"
Cohesion: 0.03
Nodes (72): ConversationRetry, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+64 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "attested-metadata-advisories.ts"
Cohesion: 0.37
Nodes (9): acceptedConflictUpdate(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), conflictMetadataAdvisories(), uniquelyAdvisory(), onlyMetadataAdvisories(), publishedStep() (+1 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 160 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (35): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText() (+27 more)

### Community 161 - "plans.cjs"
Cohesion: 0.13
Nodes (26): fs, main(), parse(), path, substantive(), walk(), association(), auditedDigests() (+18 more)

### Community 163 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 164 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 165 - "it-specialist.ts"
Cohesion: 0.15
Nodes (20): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot(), recoveryHeld() (+12 more)

### Community 166 - "coordination.ts"
Cohesion: 0.05
Nodes (36): savePickup(), noQuotaHold, ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly() (+28 more)

### Community 167 - "cms-source-coverage.ts"
Cohesion: 0.29
Nodes (10): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), cmsSourceCoverageMode(), CmsSourceCoverageReport (+2 more)

### Community 168 - "pr-body.ts"
Cohesion: 0.29
Nodes (9): commitlintRejection(), developerPRContent(), Execute, lintPRContent(), officePRContent(), parseDeveloperPR(), PRContent, prContent() (+1 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "preparation-board-provenance.ts"
Cohesion: 0.22
Nodes (9): claimSchema, eventSchema, PreparationBoardOrigin, timestamp, updateSchema, identity(), Kind, PreparationReceiptBinding (+1 more)

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - "board-preflight.ts"
Cohesion: 0.09
Nodes (58): settledBasePreflightWrite(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+50 more)

### Community 173 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 174 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 175 - "demand-facts.ts"
Cohesion: 0.12
Nodes (23): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+15 more)

### Community 176 - "executable-acl.ts"
Cohesion: 0.31
Nodes (7): logDestination(), directories(), aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader

### Community 177 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 178 - "queue-repairs.ts"
Cohesion: 0.15
Nodes (27): approachFingerprint(), enqueueRepairDiagnosis(), githubRepairEligible(), REPAIR_DIAGNOSIS, repairFindingIds(), reserveRepair(), retainRepairEvidence(), revisedRepair() (+19 more)

### Community 179 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 180 - "cms-handoff/selection.ts"
Cohesion: 0.31
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_COVERAGE_SOURCE

### Community 181 - "checkout-status.ts"
Cohesion: 0.16
Nodes (12): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+4 more)

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "project-policy-config.ts"
Cohesion: 0.28
Nodes (7): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, githubNodeId, githubObjectId, positiveId, parseHolds(), policySchema

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 185 - "transport.ts"
Cohesion: 0.25
Nodes (7): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "pr-conversation-comment.ts"
Cohesion: 0.39
Nodes (7): Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment(), sendPrComment()

### Community 188 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 189 - "office-config.ts"
Cohesion: 0.23
Nodes (13): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), OfficeConfigInputs, officeConfigRoute(), officeConfigSummary(), projectSettingsSummary() (+5 more)

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (25): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+17 more)

### Community 192 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 193 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 194 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 197 - "history-budget.ts"
Cohesion: 0.20
Nodes (7): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute

### Community 198 - "reconcile-diagnosis.ts"
Cohesion: 0.60
Nodes (4): reconcileDiagnosis(), diagnosisAssessment, diagnosisReaderStage, reservedDiagnosisReader()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "verify-covered-alert.ts"
Cohesion: 0.18
Nodes (9): project, [projectId, jobId, ...extra], [id, job, ...extra], project, file, project, root, projectById() (+1 more)

### Community 203 - "hasUncertainEffects"
Cohesion: 0.09
Nodes (45): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightReads(), boardOnly(), DraftAdmission (+37 more)

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 214 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 216 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workKey`, `holdReason`, `route-activation.ts`, `metadata-admission.ts`, `project-graphql.ts`, `handsOff`, `PMQueue.tsx`, `jira-stage.ts`, `superseded-wiki-pr.ts`, `judge-resumes.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `sanitize`, `trial-comment.ts`, `features.ts`, `TicketJob`, `features/commands.ts`, `provider-observation.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `github-delivery.ts`, `EffectIntent`, `MaintenanceRun`, `assignments.ts`, `HistoryRefusal`, `reconcileGitHubWrite`, `goal-reviews.ts`, `Ticket`, `redactEvidence`, `blocker-followups.ts`, `vendor-readback-action.ts`, `delivery-retry.ts`, `store.ts`, `pr-observation-graphql.ts`, `closeout-recovery.ts`, `workflow-log/capture.ts`, `project-bindings.ts`, `covered-alert/observe.ts`, `worker-runtime.ts`, `shared.ts`, `work.ts`, `sanitizeObject`, `record-trigger.ts`, `investigations/ledger.ts`, `retire-backlogged.ts`, `assignment-poll.ts`, `.emit`, `deploy-plan.ts`, `attested-metadata-intent.ts`, `knowledge.ts`, `office-authors.ts`, `ticket-evidence.ts`, `own-work.ts`, `StateParts`, `intent.ts`, `.transaction`, `Offices`, `api-routes.ts`, `writer-admission.ts`, `restart-writer.ts`, `readRepo`, `bound-writer.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `pilot-delivery.ts`, `.getEffect`, `cost-ledger.ts`, `observe-github-merges.ts`, `jira-time.ts`, `identity-runtime.ts`, `retry-binding.ts`, `run-accounting.ts`, `owner-merged-stopped.ts`, `metadata-context.ts`, `outbox.ts`, `prewriter.ts`, `on-merge-sync.cjs`, `daily-cto.ts`, `marker-correction.ts`, `observe-metadata-patch.ts`, `write-boundary.ts`, `jira-azure/issue-publication.ts`, `qa-case/reader.ts`, `scheduler.ts`, `publish-pr.ts`, `digest`, `ref_zod`, `lesson-selection.ts`, `interrupted-work-recovery.ts`, `deliveryInputSha256`, `cms-handoff/capture.ts`, `harness-baseline.ts`, `attested-metadata-advisories.ts`, `sign-in-unpark.ts`, `it-specialist.ts`, `coordination.ts`, `pr-body.ts`, `preparation-board-provenance.ts`, `board-preflight.ts`, `demand-facts.ts`, `queue-repairs.ts`, `pr-conversation-comment.ts`, `delivery-subject.ts`, `history-budget.ts`, `reconcile-diagnosis.ts`, `hasUncertainEffects`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.04533678756476684 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `workKey`, `holdReason`, `service-plist.ts`, `project-graphql.ts`, `jira-azure/issue-publication.ts`, `incidents/routes.ts`, `superseded-wiki-pr.ts`, `publish-pr.ts`, `digest`, `ref_zod`, `pilot-delivery.ts`, `jiraBinding`, `features.ts`, `cms-handoff/capture.ts`, `provider-observation.ts`, `harness-baseline.ts`, `maintenance/maintenance.ts`, `github-delivery.ts`, `EffectIntent`, `MaintenanceRun`, `assignments.ts`, `coordination.ts`, `pr-body.ts`, `producer.ts`, `board-preflight.ts`, `index.ts`, `Ticket`, `redactEvidence`, `connectWith`, `queue-repairs.ts`, `store.ts`, `resume-control.ts`, `closeout-recovery.ts`, `ref_zod`, `checkout-status.ts`, `project-bindings.ts`, `pr-conversation-comment.ts`, `worker-runtime.ts`, `deploy-plan.ts`, `indeterminate`, `call-scope.ts`, `retire-backlogged.ts`, `assignment-poll.ts`, `.emit`, `verify-covered-alert.ts`, `hasUncertainEffects`, `rate-limit-samples.ts`, `ticket-evidence.ts`, `intent.ts`, `.transaction`, `api-routes.ts`, `service-health.ts`, `restart-writer.ts`, `bound-writer.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `cost-ledger.ts`, `jira-time.ts`, `identity-runtime.ts`, `on-merge-sync.cjs`, `daily-cto.ts`, `marker-correction.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.05871980250396756 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `workKey`, `holdReason`, `metadata-admission.ts`, `qa-case/reader.ts`, `quota-writer-attribution.ts`, `handsOff`, `superseded-wiki-pr.ts`, `publish-pr.ts`, `ref_zod`, `metadata-recheck-cards.ts`, `TicketJob`, `deliveryInputSha256`, `maintenance/maintenance.ts`, `github-delivery.ts`, `MaintenanceRun`, `preparation-board-provenance.ts`, `release-marker-policy.ts`, `board-preflight.ts`, `readiness/failed-check-diagnosis.ts`, `vendor-readback-action.ts`, `queue-repairs.ts`, `store.ts`, `closeout-recovery.ts`, `covered-alert/observe.ts`, `delivery-subject.ts`, `worker-runtime.ts`, `audit.ts`, `reconcile-diagnosis.ts`, `.emit`, `hasUncertainEffects`, `attested-metadata-intent.ts`, `intent.ts`, `cms-handoff/ledger.ts`, `.getEffect`, `publish-metadata.ts`, `metadata-context.ts`, `marker-correction.ts`, `observe-metadata-patch.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `LoadingState` be split into smaller, more focused modules?**
  _Cohesion score 0.08579234972677596 - nodes in this community are weakly interconnected._
- **Should `route-activation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14623655913978495 - nodes in this community are weakly interconnected._