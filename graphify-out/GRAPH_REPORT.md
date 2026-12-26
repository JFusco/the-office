# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2028 files · ~914,601 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11152 nodes · 52478 edges · 213 communities (204 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2fda04ab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- discovery-recovery.ts
- github-delivery.ts
- shared.ts
- officeTime
- StageResult
- closeout-supervision-proof.ts
- github-context.ts
- index.tsx
- resume-arrivals.ts
- observed.ts
- run-retrospective.ts
- conversations/conversations.ts
- OfficeSnapshot
- App.tsx
- delivery-retry.ts
- Ticket
- Role
- intent.ts
- metadata-recheck-cards.ts
- project-graphql.ts
- MapView.tsx
- handsOff
- .getEffect
- incidents/routes.ts
- ref_node_fs
- MapView.tsx
- source-review-evidence.ts
- judge-resumes.ts
- .save
- Conversation.tsx
- trial-comment.ts
- azure.ts
- write-boundary.ts
- deploy-command.ts
- review-dependencies.ts
- worker-runtime.ts
- LessonsPanel.tsx
- agents.ts
- conversations/conversations.ts
- queue-repairs.ts
- source-scan-archive.ts
- route-activation.ts
- retrospective-subject.ts
- readback-evidence.ts
- publish-pr.ts
- index.ts
- maintenance/maintenance.ts
- identity-runtime.ts
- retire-backlogged.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- RateLimitSamples
- config.ts
- blocker-followups.ts
- tracking-issue.ts
- metadata-context.ts
- admit-improvement.ts
- scheduled-captures.ts
- incidents.ts
- history-budget.ts
- call-scope.ts
- telemetry/subscription/boundary.ts
- statusField
- HistoryRefusal
- it-specialist.ts
- pr-observation-shape.ts
- snapshot-stores.ts
- engine.ts
- pr-observation-graphql.ts
- owner-merged-stopped.ts
- Outbox.tsx
- ITDeskBlockers.tsx
- archive-plan.cjs
- release-marker-stop.ts
- source-review-evidence.ts
- hours-history.ts
- run-accounting.ts
- delivery-task.ts
- change-scope.ts
- store.ts
- RecoveryReadEvidence
- knowledge.ts
- weekly-rollup.ts
- Goals.tsx
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- local-config.ts
- Role
- TelemetryPanel.tsx
- jiraBinding
- ref_node_path
- recover.ts
- features.ts
- promotion-pr.ts
- bound-writer.ts
- admit.ts
- covered-alert/observe.ts
- correction-checks.ts
- useLiveTiming.ts
- OfficeProject
- Offices
- time-readback.ts
- outbox.ts
- recovery-read-scope.ts
- scan.ts
- continue-access-only-plan.ts
- source-scan-archive.ts
- security.ts
- timed-statements.ts
- provider-observation.ts
- session-bridge.ts
- observe-metadata-parks.ts
- cms-handoff/ledger.ts
- indeterminate
- admit.ts
- call-ledger.ts
- original-evidence.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- refresh.cjs
- model-launches/inventory.ts
- merge-wiki-sync.cjs
- notifications.ts
- restart-writer.ts
- publish-refresh.cjs
- original-git.ts
- proof-comment.ts
- readRepo
- ref_node_util
- unsent-time.ts
- jira-time.ts
- trial-pr-edit.ts
- service-health.ts
- transport.ts
- cost-ledger.ts
- .emit
- session-context-client.ts
- connectWith
- observe-metadata-patch.ts
- exercise.cjs
- SessionBridge
- claude-session-context.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- source-comparison-packet.ts
- poll-timings.ts
- process.ts
- Store
- .read
- offices.ts
- recorded-gh-command.ts
- owned-artifact.ts
- daily-cto.ts
- plans.cjs
- coordination-pump.ts
- writerSuccessor
- work.ts
- preferences-store.ts
- session-scope.ts
- bot-redo/request.ts
- release-unpark.ts
- command-registry.ts
- session-scope.ts
- common.cjs
- handover-cms.ts
- source-review-boundary.ts
- validTicket
- record-push.ts
- session-coverage.ts
- coordination.ts
- failed-check-execution.ts
- unit-test-scope.mjs
- admit.ts
- ref_node_child_process
- workflow-audit/audit.ts
- jira-attempts.ts
- DeploymentFence
- retired-links.cjs
- install-service.mjs
- ProjectProgress
- packed-consumer-pnpm.ts
- incident-command.ts
- release-marker-policy.ts
- restoreInPlace
- failed-native-files.ts
- serve-graph.cjs
- move-aside.ts
- reuse-quality.mjs
- accessibility-sources.ts
- push-credentials.ts
- retired-links.cjs
- qa-plan-retry.ts
- windowFor
- excerpts.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- reuse-quality.mjs
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
2. `TicketJob` - 468 edges
3. `digest()` - 405 edges
4. `GitHubDelivery` - 252 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 170 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `rehearsal()` --calls--> `workerProfile()`  [EXTRACTED]
  scripts/model-launches/rehearsal.ts → server/workers/worker-profiles.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (213 total, 9 thin omitted)

### Community 0 - "discovery-recovery.ts"
Cohesion: 0.27
Nodes (10): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+2 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.03
Nodes (163): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+155 more)

### Community 2 - "shared.ts"
Cohesion: 0.03
Nodes (139): pendingQuotaWriter(), assertQuotaEffectsSettled(), unreplayableQuotaWriter(), notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), inheritedOverrides, inspectionEnv (+131 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (112): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+104 more)

### Community 4 - "StageResult"
Cohesion: 0.04
Nodes (144): reviewedImplementer(), requireDeliveryAuthority(), assertDeliveryMayMutate(), assertMayMutate(), harnessDelivers(), legacyRecovery(), AdmissionOwners, admittedOwners() (+136 more)

### Community 5 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 6 - "github-context.ts"
Cohesion: 0.04
Nodes (130): deliveryHumanHeld(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs() (+122 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (102): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+94 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (74): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+66 more)

### Community 9 - "observed.ts"
Cohesion: 0.05
Nodes (96): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+88 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (114): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+106 more)

### Community 11 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (59): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+51 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (97): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+89 more)

### Community 13 - "App.tsx"
Cohesion: 0.04
Nodes (72): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+64 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (76): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+68 more)

### Community 15 - "Ticket"
Cohesion: 0.03
Nodes (144): nextAttemptAt(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+136 more)

### Community 16 - "Role"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 17 - "intent.ts"
Cohesion: 0.06
Nodes (48): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+40 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.09
Nodes (67): laneName(), movableLane(), moveLane(), StatusWriteReceipt, advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+59 more)

### Community 19 - "project-graphql.ts"
Cohesion: 0.06
Nodes (58): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), CARD_STATUS_QUERY, cardFieldValuesFrom() (+50 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.03
Nodes (103): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+95 more)

### Community 21 - "handsOff"
Cohesion: 0.04
Nodes (132): cleanupDeliveryScratch(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+124 more)

### Community 22 - ".getEffect"
Cohesion: 0.07
Nodes (72): ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), hasLaneEffect(), readBackLegacyLane() (+64 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (126): ActionFact, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source (+118 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (62): ghConfigIsCurrent(), INVENTORY_FILE, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+54 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.07
Nodes (48): Write, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+40 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (61): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), sourceReview(), readRetainedSource(), matchesScannerObservation() (+53 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, replayed(), admitRepairWaits() (+34 more)

### Community 28 - ".save"
Cohesion: 0.08
Nodes (69): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+61 more)

### Community 29 - "Conversation.tsx"
Cohesion: 0.13
Nodes (29): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage() (+21 more)

### Community 30 - "trial-comment.ts"
Cohesion: 0.09
Nodes (49): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial() (+41 more)

### Community 31 - "azure.ts"
Cohesion: 0.09
Nodes (36): archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+28 more)

### Community 32 - "write-boundary.ts"
Cohesion: 0.10
Nodes (32): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+24 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.07
Nodes (57): readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status() (+49 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (68): assessmentDomain, assessmentSubject(), hash, payload, row, originalWriter(), privateInventory(), backupDependencies() (+60 more)

### Community 35 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (44): candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject() (+36 more)

### Community 36 - "LessonsPanel.tsx"
Cohesion: 0.13
Nodes (31): OfficeProposal, RetrospectiveRecord, WeeklyRollup, evidenceText(), field(), jsonString(), opening(), LearningCoverage() (+23 more)

### Community 37 - "agents.ts"
Cohesion: 0.04
Nodes (73): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+65 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 39 - "queue-repairs.ts"
Cohesion: 0.07
Nodes (55): CheckoutMismatch, installDependencies(), major(), removeAdoptedClone(), withHarnessWork(), Check, harnessChecks(), harnessValidate() (+47 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (20): CaptureRecipient, captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+12 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (65): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+57 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (45): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), KnowledgeContext, clip() (+37 more)

### Community 43 - "readback-evidence.ts"
Cohesion: 0.03
Nodes (258): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+250 more)

### Community 44 - "publish-pr.ts"
Cohesion: 0.13
Nodes (27): checkCompetingCheckout(), retryRead(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict, boardRecoveryDraft() (+19 more)

### Community 45 - "index.ts"
Cohesion: 0.04
Nodes (74): alertScanHealth(), incidentsRoute(), liveDisplay(), packetOf(), writeEvent(), close(), config, itSpecialist (+66 more)

### Community 46 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (46): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+38 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 48 - "retire-backlogged.ts"
Cohesion: 0.13
Nodes (24): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), removeCandidate(), cleanupDue(), retryCandidateCleanup(), attestedCloseoutCards() (+16 more)

### Community 49 - "deploy.ts"
Cohesion: 0.07
Nodes (63): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+55 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (62): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+54 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (52): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, MailCheckOutcome (+44 more)

### Community 54 - "RateLimitSamples"
Cohesion: 0.12
Nodes (8): GitHubCalls, AppPrincipals, WriteCredential, QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 55 - "config.ts"
Cohesion: 0.07
Nodes (99): automaticPickupStatus(), commandFeature(), createFeature(), reviewQuestions(), discoveryPrompt(), assertEnrollable(), assessmentSignal(), AssessmentSignals (+91 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+45 more)

### Community 57 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (51): coveredIssueReadback(), closure(), comment(), ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt() (+43 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.05
Nodes (140): runHarnessStage(), assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+132 more)

### Community 59 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (88): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+80 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (48): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), vendorReadbackConversationHistory(), deliverySlot() (+40 more)

### Community 61 - "incidents.ts"
Cohesion: 0.06
Nodes (63): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), clip(), clipLapse() (+55 more)

### Community 62 - "history-budget.ts"
Cohesion: 0.11
Nodes (17): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+9 more)

### Community 63 - "call-scope.ts"
Cohesion: 0.09
Nodes (45): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+37 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.08
Nodes (47): examples(), rehearsal(), replayTime, trace(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+39 more)

### Community 65 - "statusField"
Cohesion: 0.18
Nodes (22): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), cardStatus(), projectCards(), statusField() (+14 more)

### Community 66 - "HistoryRefusal"
Cohesion: 0.10
Nodes (43): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+35 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.13
Nodes (24): partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+16 more)

### Community 68 - "pr-observation-shape.ts"
Cohesion: 0.16
Nodes (22): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR() (+14 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.18
Nodes (22): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+14 more)

### Community 70 - "engine.ts"
Cohesion: 0.05
Nodes (31): GitHubMonitor, issueBoardValue(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS, QuotaGate (+23 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (37): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), includeBody() (+29 more)

### Community 72 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (18): mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet(), settle() (+10 more)

### Community 73 - "Outbox.tsx"
Cohesion: 0.09
Nodes (24): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+16 more)

### Community 74 - "ITDeskBlockers.tsx"
Cohesion: 0.26
Nodes (12): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+4 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (28): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+20 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+22 more)

### Community 78 - "hours-history.ts"
Cohesion: 0.19
Nodes (19): correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt(), hoursCorrectionId() (+11 more)

### Community 79 - "run-accounting.ts"
Cohesion: 0.05
Nodes (77): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+69 more)

### Community 80 - "delivery-task.ts"
Cohesion: 0.19
Nodes (14): scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps() (+6 more)

### Community 81 - "change-scope.ts"
Cohesion: 0.06
Nodes (54): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS (+46 more)

### Community 82 - "store.ts"
Cohesion: 0.06
Nodes (63): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+55 more)

### Community 84 - "knowledge.ts"
Cohesion: 0.04
Nodes (99): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+91 more)

### Community 85 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (31): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), Input, BRAIN_SCOPE, retired(), retrospectivePrompt() (+23 more)

### Community 86 - "Goals.tsx"
Cohesion: 0.20
Nodes (15): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey(), GoalList() (+7 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+11 more)

### Community 89 - "local-config.ts"
Cohesion: 0.07
Nodes (46): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath() (+38 more)

### Community 90 - "Role"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+30 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 92 - "jiraBinding"
Cohesion: 0.12
Nodes (14): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), contentSchema() (+6 more)

### Community 93 - "ref_node_path"
Cohesion: 0.05
Nodes (60): qualify(), [cmd,...rawArgs], Execute, Fetch, NpmPublication, statementSchema, runningRevision(), runningRevision() (+52 more)

### Community 94 - "recover.ts"
Cohesion: 0.18
Nodes (15): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+7 more)

### Community 95 - "features.ts"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.08
Nodes (48): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+40 more)

### Community 97 - "bound-writer.ts"
Cohesion: 0.09
Nodes (34): validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+26 more)

### Community 98 - "admit.ts"
Cohesion: 0.08
Nodes (45): Provider, challenge(), confirmSettings(), beginAttempt(), completed(), Approach, cases, excerpts (+37 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.18
Nodes (26): assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore (+18 more)

### Community 100 - "correction-checks.ts"
Cohesion: 0.20
Nodes (15): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), correctionChecks(), HISTORY_SENSITIVE (+7 more)

### Community 101 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 102 - "OfficeProject"
Cohesion: 0.05
Nodes (84): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+76 more)

### Community 103 - "Offices"
Cohesion: 0.09
Nodes (11): QuestionNotifications, connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, InFlightOperations (+3 more)

### Community 104 - "time-readback.ts"
Cohesion: 0.13
Nodes (19): Attempt, correctionAttempted(), JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, dueReadback() (+11 more)

### Community 105 - "outbox.ts"
Cohesion: 0.06
Nodes (70): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved(), projectOutbox() (+62 more)

### Community 106 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+35 more)

### Community 107 - "scan.ts"
Cohesion: 0.07
Nodes (74): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+66 more)

### Community 108 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "security.ts"
Cohesion: 0.04
Nodes (88): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+80 more)

### Community 111 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 112 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), nativeRead(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE (+18 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 114 - "observe-metadata-parks.ts"
Cohesion: 0.19
Nodes (12): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION (+4 more)

### Community 115 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 116 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 117 - "admit.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 118 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 119 - "original-evidence.ts"
Cohesion: 0.24
Nodes (11): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+3 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.21
Nodes (18): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog(), readWorkflowBinary() (+10 more)

### Community 121 - "process.ts"
Cohesion: 0.09
Nodes (32): assetDownloader(), observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno (+24 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 123 - "refresh.cjs"
Cohesion: 0.26
Nodes (12): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+4 more)

### Community 124 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "notifications.ts"
Cohesion: 0.04
Nodes (61): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+53 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.08
Nodes (52): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+44 more)

### Community 128 - "publish-refresh.cjs"
Cohesion: 0.22
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 129 - "original-git.ts"
Cohesion: 0.14
Nodes (37): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+29 more)

### Community 130 - "proof-comment.ts"
Cohesion: 0.47
Nodes (11): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+3 more)

### Community 131 - "readRepo"
Cohesion: 0.06
Nodes (68): StatusField, observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow(), adoptDependabot(), AlertIssue, alertIssueBody() (+60 more)

### Community 132 - "ref_node_util"
Cohesion: 0.05
Nodes (116): readBoundResult(), inspect(), assertOriginal(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), hasOrdinaryLaneWrite(), admitPublisherRecovery(), assessDeliveryAuthority() (+108 more)

### Community 133 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.11
Nodes (36): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+28 more)

### Community 135 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (38): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+30 more)

### Community 136 - "service-health.ts"
Cohesion: 0.09
Nodes (31): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+23 more)

### Community 137 - "transport.ts"
Cohesion: 0.08
Nodes (39): auditGhOptions, logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+31 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - ".emit"
Cohesion: 0.04
Nodes (67): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), reconcileConversation(), recoverCTOInput(), requeueWaitedImplement(), enqueueMetadataRecovery() (+59 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 142 - "observe-metadata-patch.ts"
Cohesion: 0.15
Nodes (23): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail() (+15 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "SessionBridge"
Cohesion: 0.16
Nodes (10): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+2 more)

### Community 145 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 150 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "process.ts"
Cohesion: 0.04
Nodes (60): controller, messages, [id, job, ...extra], project, Execute, Read, credentialOptions(), scope (+52 more)

### Community 153 - "Store"
Cohesion: 0.04
Nodes (110): CorrectionStep, approveFeature(), featureById(), mutation(), featureItemComplete(), reconcileFeatureCompletion(), assertFeatureDependencyOrder(), featureDependencyEdges() (+102 more)

### Community 155 - "offices.ts"
Cohesion: 0.06
Nodes (46): ConversationRetry, deliveryRetryDecisions(), Bot, assertRefusalBinding(), assertRefusalInputs(), candidateMatches(), Refusal, dependencyEligibility() (+38 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "owned-artifact.ts"
Cohesion: 0.15
Nodes (21): savedStageCompletion(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf() (+13 more)

### Community 158 - "daily-cto.ts"
Cohesion: 0.04
Nodes (87): leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), knowledgeEntries() (+79 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "coordination-pump.ts"
Cohesion: 0.05
Nodes (59): reconcileNoticeConfirmations(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+51 more)

### Community 161 - "writerSuccessor"
Cohesion: 0.28
Nodes (6): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 162 - "work.ts"
Cohesion: 0.06
Nodes (45): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+37 more)

### Community 163 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+2 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.12
Nodes (18): redactedText(), comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), withoutStartValues(), LARGE_KEY_CHARS, plain() (+10 more)

### Community 165 - "bot-redo/request.ts"
Cohesion: 0.09
Nodes (56): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), REBASE, rebaseArgs(), rebaseComment() (+48 more)

### Community 166 - "release-unpark.ts"
Cohesion: 0.31
Nodes (8): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 167 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectData()

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "record-push.ts"
Cohesion: 0.20
Nodes (13): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+5 more)

### Community 174 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "coordination.ts"
Cohesion: 0.09
Nodes (53): requeueSpentPreflight(), busy(), placedAfterStop(), requeueReturned(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate() (+45 more)

### Community 176 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 177 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 178 - "admit.ts"
Cohesion: 0.07
Nodes (41): MONTHS, providerLimit(), account(), codexRevision(), emailAddress, expiration(), admit(), active() (+33 more)

### Community 179 - "ref_node_child_process"
Cohesion: 0.22
Nodes (6): { basename }, result, { spawnSync }, { execFileSync }, mergeGh(), repositoryRead()

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 181 - "jira-attempts.ts"
Cohesion: 0.39
Nodes (8): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent()

### Community 182 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 187 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 195 - "move-aside.ts"
Cohesion: 0.16
Nodes (25): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+17 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (33): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), previouslyAssigned(), original(), actionable(), affectedScopes, assignedAsExpected() (+25 more)

### Community 200 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 205 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 210 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `discovery-recovery.ts`, `github-delivery.ts`, `shared.ts`, `StageResult`, `closeout-supervision-proof.ts`, `github-context.ts`, `resume-arrivals.ts`, `observed.ts`, `run-retrospective.ts`, `conversations/conversations.ts`, `OfficeSnapshot`, `delivery-retry.ts`, `Ticket`, `Role`, `intent.ts`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `handsOff`, `.getEffect`, `incidents/routes.ts`, `MapView.tsx`, `source-review-evidence.ts`, `judge-resumes.ts`, `.save`, `trial-comment.ts`, `azure.ts`, `write-boundary.ts`, `review-dependencies.ts`, `worker-runtime.ts`, `agents.ts`, `queue-repairs.ts`, `route-activation.ts`, `retrospective-subject.ts`, `readback-evidence.ts`, `publish-pr.ts`, `index.ts`, `maintenance/maintenance.ts`, `identity-runtime.ts`, `retire-backlogged.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `config.ts`, `blocker-followups.ts`, `tracking-issue.ts`, `metadata-context.ts`, `admit-improvement.ts`, `scheduled-captures.ts`, `history-budget.ts`, `statusField`, `HistoryRefusal`, `it-specialist.ts`, `engine.ts`, `pr-observation-graphql.ts`, `owner-merged-stopped.ts`, `ITDeskBlockers.tsx`, `release-marker-stop.ts`, `source-review-evidence.ts`, `hours-history.ts`, `run-accounting.ts`, `delivery-task.ts`, `change-scope.ts`, `store.ts`, `knowledge.ts`, `weekly-rollup.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `ref_node_path`, `recover.ts`, `promotion-pr.ts`, `bound-writer.ts`, `covered-alert/observe.ts`, `correction-checks.ts`, `OfficeProject`, `Offices`, `time-readback.ts`, `outbox.ts`, `continue-access-only-plan.ts`, `provider-observation.ts`, `session-bridge.ts`, `observe-metadata-parks.ts`, `cms-handoff/ledger.ts`, `indeterminate`, `admit.ts`, `original-evidence.ts`, `readiness/failed-check-diagnosis.ts`, `notifications.ts`, `restart-writer.ts`, `original-git.ts`, `proof-comment.ts`, `readRepo`, `ref_node_util`, `unsent-time.ts`, `jira-time.ts`, `trial-pr-edit.ts`, `transport.ts`, `.emit`, `observe-metadata-patch.ts`, `SessionBridge`, `routing.cjs`, `time-scope.ts`, `source-comparison-packet.ts`, `process.ts`, `.read`, `offices.ts`, `owned-artifact.ts`, `daily-cto.ts`, `coordination-pump.ts`, `writerSuccessor`, `session-scope.ts`, `bot-redo/request.ts`, `release-unpark.ts`, `record-push.ts`, `coordination.ts`, `workflow-audit/audit.ts`, `jira-attempts.ts`, `ProjectProgress`, `move-aside.ts`, `accessibility-sources.ts`, `push-credentials.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.027403156384505023 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `RecoveryReadEvidence` to `recovery-read-scope.ts`, `coordination.ts`, `routing.cjs`, `RateLimitSamples`, `call-scope.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.030337023850168267 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `metadata-context.ts` to `discovery-recovery.ts`, `github-delivery.ts`, `shared.ts`, `readRepo`, `ref_node_util`, `StageResult`, `proof-comment.ts`, `github-context.ts`, `original-git.ts`, `closeout-supervision-proof.ts`, `run-retrospective.ts`, `transport.ts`, `resume-arrivals.ts`, `observed.ts`, `delivery-retry.ts`, `Ticket`, `Role`, `OfficeSnapshot`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `.emit`, `handsOff`, `.getEffect`, `officeTime`, `Store`, `.read`, `offices.ts`, `daily-cto.ts`, `coordination-pump.ts`, `review-dependencies.ts`, `bot-redo/request.ts`, `release-unpark.ts`, `queue-repairs.ts`, `retrospective-subject.ts`, `readback-evidence.ts`, `publish-pr.ts`, `record-push.ts`, `coordination.ts`, `retire-backlogged.ts`, `observe-github-merges.ts`, `workflow-audit/audit.ts`, `stopped-record.ts`, `ProjectProgress`, `tracking-issue.ts`, `scheduled-captures.ts`, `incidents.ts`, `call-scope.ts`, `statusField`, `HistoryRefusal`, `move-aside.ts`, `it-specialist.ts`, `owner-merged-stopped.ts`, `release-marker-stop.ts`, `delivery-task.ts`, `change-scope.ts`, `knowledge.ts`, `ref_node_path`, `recover.ts`, `bound-writer.ts`, `covered-alert/observe.ts`, `outbox.ts`, `recovery-read-scope.ts`, `scan.ts`, `observe-metadata-parks.ts`, `original-evidence.ts`, `readiness/failed-check-diagnosis.ts`, `notifications.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06267005260293851 - nodes in this community are weakly interconnected._
- **Should `StageResult` be split into smaller, more focused modules?**
  _Cohesion score 0.03879856709837421 - nodes in this community are weakly interconnected._