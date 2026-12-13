# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1870 files · ~845,954 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10443 nodes · 48335 edges · 223 communities (213 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1503 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6696914e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- covered-alert/observe.ts
- worker-runtime.ts
- hasUncertainEffects
- currentAssignment
- follow-worker.ts
- HistoryRefusal
- writer-admission.ts
- ref_node_path
- OfficeSnapshot
- .getEffect
- MapView.tsx
- Library.tsx
- github-delivery.ts
- Ticket
- deliveryInputSha256
- fact-bounds.ts
- App.tsx
- handsOff
- dispatch-resume.ts
- resume-control.ts
- sanitize
- work.ts
- stopped-record.ts
- follow-operations.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TimeBook.tsx
- conversations/conversations.ts
- features.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- notifications.ts
- incidents.ts
- scheduled-work.ts
- project-graphql.ts
- stopped-record.ts
- provider-observation.ts
- knowledge.ts
- stage-result-schema.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- knowledge/routes.ts
- projectPolicy
- ref_zod
- cms-handoff/capture.ts
- trial-proof.ts
- dependencies.ts
- return-to-pickup.ts
- read-only-stop.ts
- time-scope.ts
- follow-checkpoint.ts
- prompts/conversations.ts
- restart-writer.ts
- board-preflight.ts
- config.ts
- ticket-evidence.ts
- repair-activation.ts
- effect.ts
- recovery-cases.ts
- run-retrospective.ts
- original-writer.ts
- scheduled-captures.ts
- Role
- retrospective-subject.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- shared.ts
- maintenance/maintenance.ts
- publish-pr.ts
- projects.ts
- jira-attempts.ts
- ControlStore
- store/effects.ts
- jira-time.ts
- data
- failed-native-archive.ts
- backup-stores.ts
- recovery-read-scope.ts
- owned-artifact.ts
- requireProof
- readBoundedBytesNoFollowSync
- pilot-delivery.ts
- candidate-build.ts
- sha
- store.ts
- index.tsx
- indeterminate
- jiraBinding
- common.cjs
- telemetry.ts
- QuotaObservation
- merge-wiki-sync.cjs
- coordination.ts
- original-cache.ts
- ref_node_crypto
- observe-github-merges.ts
- app-config.ts
- dependency-bots/adopt.ts
- QuestionStepper.tsx
- continue-access-only-plan.ts
- validate_wiki_pr_body.cjs
- weekly-rollup.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- assignment-poll.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- source-review-boundary.ts
- activeEffectId
- on-merge-sync.cjs
- source-review-evidence.ts
- office-lessons.ts
- original-git.ts
- archive-plan.cjs
- .emit
- lesson-selection.ts
- security.ts
- Conversation.tsx
- accessibility-sources.ts
- local-config.ts
- cost-ledger.ts
- poll-timings.ts
- intent.ts
- session-bridge.ts
- harness-baseline.ts
- follow-production.ts
- process.ts
- contracts/failed-check-diagnosis.ts
- daily-cto.ts
- record-push.ts
- Store
- project-bindings.ts
- request.ts
- it-specialist.ts
- session-context-file.ts
- github-check-selection.ts
- incidents/routes.ts
- advance-recovery.ts
- session-scope.ts
- JiraIssuePublisher
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- sign-in-unpark.ts
- telemetry/report.ts
- refresh-issue-state.cjs
- provider-evidence.ts
- repair-publisher.ts
- CommandFailure
- wiki-observation.ts
- write-credential-scope.ts
- ITDeskBlockers.tsx
- ref_node_child_process
- vendor-readback-action.ts
- spawn-command.ts
- SourceScanArchive
- controller-runtime.ts
- retire-backlogged.ts
- claude-session-inventory.ts
- evidence-artifacts.ts
- repoRoot
- recover-read-only.ts
- reconcile-merges.cjs
- audit.ts
- unsent-time.ts
- installation-token.ts
- jira-to-do.ts
- release-marker-policy.ts
- instruction-coverage.ts
- goal-reporting.ts
- TicketJob
- normalize-question.ts
- recover-source-scan.ts
- compare-handoffs.ts
- Execute
- service-plist.ts
- incident-command.ts
- copy.ts
- transport.ts
- validate_pr_body.cjs
- judge-resumes.ts
- assessment.ts
- inspect.ts
- call-scope.ts
- extract-worker.mjs
- wait-idle.ts
- source-comparison-packet.ts
- repair-tip.ts
- DeploymentFence
- LessonCard.tsx
- marker-correction.ts
- discovery-recovery.ts
- metadata-park-words.ts
- lesson-digest.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- LiveSession
- salvage-worktree.ts
- outcomes/source-comparison.ts
- unit-test-scope.mjs
- install-service.mjs
- binary-write-observation.ts
- live-reach.ts
- schema-refusal.ts
- session-snapshot-cleanup.ts
- InFlightOperations
- JiraWorklogTransport
- exit-failure.ts
- document.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 721 edges
2. `TicketJob` - 404 edges
3. `digest()` - 315 edges
4. `command()` - 222 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 154 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (223 total, 10 thin omitted)

### Community 0 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (40): [id, job, ...extra], project, matchesCoveredCloseIntent(), trackingIdentity(), landedFix(), AlertContext, observeCoveredAlert(), observeOriginal() (+32 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (44): candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), checkedProjectKey(), LessonSelection, AssignmentLookups, assignmentLookups (+36 more)

### Community 2 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (129): resumeLinkedDelivery(), metadataParkRecheck(), Park, parkLease(), requestPublishedMetadataRecheck(), hasUncertainEffects(), acceptedConflictUpdate(), Binding (+121 more)

### Community 3 - "currentAssignment"
Cohesion: 0.11
Nodes (37): pendingQuotaWriter(), writerRestarted(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, incompleteDeliveryWriters(), resolveDeliveryWork() (+29 more)

### Community 4 - "follow-worker.ts"
Cohesion: 0.05
Nodes (68): accountHeld(), diagnosis, DiagnosisEvidence, evidenceIdentity, evidenceResponse, followWorker(), proposal, reviewTask() (+60 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (56): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+48 more)

### Community 6 - "writer-admission.ts"
Cohesion: 0.21
Nodes (24): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+16 more)

### Community 7 - "ref_node_path"
Cohesion: 0.03
Nodes (270): qualify(), recoverCTOInput(), outputs, closeoutReceipt(), readRejection(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+262 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (92): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+84 more)

### Community 9 - ".getEffect"
Cohesion: 0.05
Nodes (69): readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), settleNotLanded(), FeaturePublisher, publishFeature(), GitHubOperations, AppOnly (+61 more)

### Community 10 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+56 more)

### Community 11 - "Library.tsx"
Cohesion: 0.08
Nodes (42): guidanceExcerpt(), KnowledgeActivity, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace(), documentText() (+34 more)

### Community 12 - "github-delivery.ts"
Cohesion: 0.05
Nodes (86): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+78 more)

### Community 13 - "Ticket"
Cohesion: 0.06
Nodes (41): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA() (+33 more)

### Community 14 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (100): RefusalPickupParkFailure, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+92 more)

### Community 15 - "fact-bounds.ts"
Cohesion: 0.21
Nodes (17): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+9 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (70): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+62 more)

### Community 17 - "handsOff"
Cohesion: 0.08
Nodes (71): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), NOT_LANDED_SETTLE_MS, handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+63 more)

### Community 18 - "dispatch-resume.ts"
Cohesion: 0.13
Nodes (53): restartStoppedWriters(), unchangedSinceAccepted(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume() (+45 more)

### Community 19 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 20 - "sanitize"
Cohesion: 0.07
Nodes (57): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), acceptedCompletionResolution() (+49 more)

### Community 21 - "work.ts"
Cohesion: 0.06
Nodes (46): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+38 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (57): boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+49 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.07
Nodes (59): OFFICE_REPOSITORY, REPAIR_WAIT_MS, authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge (+51 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (71): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+63 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (102): effectIdGuard(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+94 more)

### Community 26 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (31): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+23 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (40): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+32 more)

### Community 28 - "features.ts"
Cohesion: 0.06
Nodes (63): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+55 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+17 more)

### Community 30 - "index.ts"
Cohesion: 0.05
Nodes (68): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+60 more)

### Community 31 - "deploy.ts"
Cohesion: 0.07
Nodes (82): Body, DeploymentFenceState, fenceTokenDigest(), controllerStartFailure(), abandon(), advance(), DeployContext, DeployTimings (+74 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 33 - "notifications.ts"
Cohesion: 0.09
Nodes (31): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+23 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+47 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), Ownership (+39 more)

### Community 36 - "project-graphql.ts"
Cohesion: 0.08
Nodes (69): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+61 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.10
Nodes (32): nextAttemptAt(), correlatedBuild(), consecutiveReadOnlyStops(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+24 more)

### Community 39 - "knowledge.ts"
Cohesion: 0.06
Nodes (61): DeclaredReviewInput, clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+53 more)

### Community 40 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (36): ApproachSchema, declaredReviewInputSchema, latestQA(), QACoverage, qaCoverage(), same(), Tested, knowledgeCitationGuidance (+28 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (59): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+51 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (63): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+55 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (55): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+47 more)

### Community 44 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (27): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+19 more)

### Community 45 - "projectPolicy"
Cohesion: 0.10
Nodes (37): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+29 more)

### Community 46 - "ref_zod"
Cohesion: 0.06
Nodes (66): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+58 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.12
Nodes (41): InstallationTokens, canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+33 more)

### Community 49 - "dependencies.ts"
Cohesion: 0.09
Nodes (39): coveredAuthority(), coveringOwner(), pendingCoveredBinding(), deliveryAdmission(), deliveryHumanHeld(), assertRefusalBinding(), assertRefusalInputs(), candidateMatches() (+31 more)

### Community 50 - "return-to-pickup.ts"
Cohesion: 0.20
Nodes (17): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+9 more)

### Community 51 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (31): NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop(), readOnlyFailure(), readOnlyStop() (+23 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "follow-checkpoint.ts"
Cohesion: 0.05
Nodes (75): ActionFact, ActionFactSchema, checkIncidents(), incident, ObservedIncident, Owners, RecoveryTarget, subject (+67 more)

### Community 54 - "prompts/conversations.ts"
Cohesion: 0.07
Nodes (31): ConversationResultSchema, ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT (+23 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.14
Nodes (28): quotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+20 more)

### Community 56 - "board-preflight.ts"
Cohesion: 0.10
Nodes (58): hasOrdinaryLaneWrite(), laneEffectKey(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), assertBoardAdmissionBinding() (+50 more)

### Community 57 - "config.ts"
Cohesion: 0.15
Nodes (32): commandFeature(), featureById(), reviewQuestions(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), confirmBrief(), classifyFeatureFailure() (+24 more)

### Community 58 - "ticket-evidence.ts"
Cohesion: 0.07
Nodes (54): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+46 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.09
Nodes (53): ActiveEntry, GitHubAppConfig, RouteEntry, bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners, bindGitHubIdentity() (+45 more)

### Community 60 - "effect.ts"
Cohesion: 0.07
Nodes (63): coveredIssueReadback(), closure(), comment(), coveredSubjects(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+55 more)

### Community 61 - "recovery-cases.ts"
Cohesion: 0.20
Nodes (14): actionFacts(), currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+6 more)

### Community 62 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (79): Accepted, RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest() (+71 more)

### Community 63 - "original-writer.ts"
Cohesion: 0.08
Nodes (37): readBoundRecovery(), readBoundResult(), inspect(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+29 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (49): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+41 more)

### Community 65 - "Role"
Cohesion: 0.12
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 66 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (54): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), LEARNING_BASELINES, ownerDecision(), ARTIFACT_LIMIT, clip() (+46 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), canFileGithubIssue() (+46 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.08
Nodes (44): BoundedRead, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens, FIELDS (+36 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.05
Nodes (138): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+130 more)

### Community 71 - "shared.ts"
Cohesion: 0.07
Nodes (45): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+37 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (65): maintenancePolicies(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+57 more)

### Community 73 - "publish-pr.ts"
Cohesion: 0.10
Nodes (35): NOT_AT_TARGET, readBackSavedDraftUpdates(), retryRead(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict (+27 more)

### Community 74 - "projects.ts"
Cohesion: 0.08
Nodes (33): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, LEGACY_JIRA_CONNECTION, file (+25 more)

### Community 75 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (30): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+22 more)

### Community 76 - "ControlStore"
Cohesion: 0.13
Nodes (9): DailyCTO, reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING, waitingReport(), ControlStore (+1 more)

### Community 77 - "store/effects.ts"
Cohesion: 0.08
Nodes (60): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+52 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.12
Nodes (35): unresolvedAttempts(), bindingOf(), connectWith(), finishVerifiedEffects(), JiraWorklogs, locks, matches(), publishJiraTime() (+27 more)

### Community 79 - "data"
Cohesion: 0.67
Nodes (3): health(), data(), envelope()

### Community 80 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (51): changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion(), NativeCompletion, nativeRecoveryEvidence(), nightly() (+43 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 82 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (44): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence (+36 more)

### Community 83 - "owned-artifact.ts"
Cohesion: 0.10
Nodes (29): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+21 more)

### Community 84 - "requireProof"
Cohesion: 0.09
Nodes (64): operatorRollbackCredential(), withWriteCredential(), Publication, publishApproved(), branchQuality(), Candidate, completedJobs(), latest() (+56 more)

### Community 85 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (50): [cmd,...rawArgs], AppTrialCommandIO, approvedReview(), approvedTargets(), checked(), digest, document, evidence (+42 more)

### Community 86 - "pilot-delivery.ts"
Cohesion: 0.11
Nodes (34): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+26 more)

### Community 87 - "candidate-build.ts"
Cohesion: 0.11
Nodes (29): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+21 more)

### Community 88 - "sha"
Cohesion: 0.14
Nodes (32): original(), assertActionableFinding(), handoffFinding(), sourceHandoff(), IssueEvidence, issueLines(), issueSource(), matchesScannerObservation() (+24 more)

### Community 89 - "store.ts"
Cohesion: 0.06
Nodes (39): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), QuestionNotifications (+31 more)

### Community 90 - "index.tsx"
Cohesion: 0.06
Nodes (87): checkpointWorkHistory(), lessonDecisionState(), isLessonDecision(), outboxStop(), groups, Outbox(), ctoInputFailure(), OutboxCTOInput() (+79 more)

### Community 91 - "indeterminate"
Cohesion: 0.09
Nodes (45): ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+37 more)

### Community 92 - "jiraBinding"
Cohesion: 0.08
Nodes (68): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+60 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "telemetry.ts"
Cohesion: 0.10
Nodes (26): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+18 more)

### Community 95 - "QuotaObservation"
Cohesion: 0.19
Nodes (3): QuotaAssignment, QuotaObservations, QuotaObservation

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "coordination.ts"
Cohesion: 0.07
Nodes (27): savePickup(), dependencyCompletionKey(), BrainFollowup, reconcileContinuations(), pruneCompletedReads(), READ_OPERATIONS, RETAINED_PER_ACTION, checkpointWindow() (+19 more)

### Community 98 - "original-cache.ts"
Cohesion: 0.20
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 99 - "ref_node_crypto"
Cohesion: 0.11
Nodes (33): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+25 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "app-config.ts"
Cohesion: 0.13
Nodes (26): effectId(), entry(), fail(), KeychainKeySource, KnownProject, only(), parseGitHubApp(), positive() (+18 more)

### Community 102 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (61): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), closesIssue(), linkedBody() (+53 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 104 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 105 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 106 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (34): learningMetrics(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult, RetrospectiveResultSchema (+26 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.06
Nodes (59): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, REPAIR_DIAGNOSIS, implementationWorkerContext(), movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+51 more)

### Community 110 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (59): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot(), pinCourier (+51 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.10
Nodes (23): snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+15 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 116 - "activeEffectId"
Cohesion: 0.12
Nodes (38): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal(), recognized (+30 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-evidence.ts"
Cohesion: 0.10
Nodes (37): readRetainedSource(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod (+29 more)

### Community 119 - "office-lessons.ts"
Cohesion: 0.09
Nodes (48): knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), lessonForProject(), lessonInProject(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, synchronizeMethods() (+40 more)

### Community 120 - "original-git.ts"
Cohesion: 0.11
Nodes (48): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+40 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.06
Nodes (57): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal (+49 more)

### Community 123 - "lesson-selection.ts"
Cohesion: 0.12
Nodes (41): digest(), INSTALLED, installedLesson(), appliesAtStage(), appliesToProject(), Bucket, LESSON_LIMIT, lessonPurpose() (+33 more)

### Community 124 - "security.ts"
Cohesion: 0.04
Nodes (82): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+74 more)

### Community 125 - "Conversation.tsx"
Cohesion: 0.09
Nodes (36): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText() (+28 more)

### Community 126 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (91): defaultPickupStatus(), PublicationReceipt, Assignment, assignUnownedIssue(), retainsOwners(), HISTORICAL_ASSIGNEE, humanDefaultAssignee(), discoveredAuthor() (+83 more)

### Community 127 - "local-config.ts"
Cohesion: 0.09
Nodes (44): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath() (+36 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+21 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "intent.ts"
Cohesion: 0.12
Nodes (24): ImplementationDecision, OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+16 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 134 - "process.ts"
Cohesion: 0.05
Nodes (54): boundGitHubRunner(), ActionStores, inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+46 more)

### Community 135 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 136 - "daily-cto.ts"
Cohesion: 0.10
Nodes (26): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), queueGoalEvidenceRequest() (+18 more)

### Community 137 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 138 - "Store"
Cohesion: 0.04
Nodes (25): GitHubFeaturePublisher, JiraFeaturePublisher, FeatureReviewRunner, FeatureWorkflow, ResumeProject, OfficeCapacity, remember(), claimTrial() (+17 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.11
Nodes (32): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+24 more)

### Community 140 - "request.ts"
Cohesion: 0.09
Nodes (63): AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), REBASE, rebaseArgs() (+55 more)

### Community 141 - "it-specialist.ts"
Cohesion: 0.09
Nodes (32): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld() (+24 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (81): resumeProviderReviews(), mergedByOwner(), observeFailedMergeChecks(), observe(), mergedByOfficeBot(), ownerMerged(), actionsRunId(), CheckJobAgreement (+73 more)

### Community 144 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (78): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+70 more)

### Community 145 - "advance-recovery.ts"
Cohesion: 0.19
Nodes (15): actions, advanceRecovery(), Commit, RecoveryActions, RecoveryCase, due(), finishCases(), FollowUp (+7 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 153 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 154 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 155 - "repair-publisher.ts"
Cohesion: 0.11
Nodes (15): privateIdentity(), TrialProvider, adapters, body, branch, pr, RepairAction, repairAction() (+7 more)

### Community 156 - "CommandFailure"
Cohesion: 0.18
Nodes (18): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, recheckAccount(), requireCurrentQuota() (+10 more)

### Community 157 - "wiki-observation.ts"
Cohesion: 0.13
Nodes (22): commit(), positiveProviderId(), workflowComparison(), recordObservedAction(), wikiRepair, checks, checkWikiMerge(), earlierChecker (+14 more)

### Community 158 - "write-credential-scope.ts"
Cohesion: 0.10
Nodes (29): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential, assertPushCredential(), Execute (+21 more)

### Community 159 - "ITDeskBlockers.tsx"
Cohesion: 0.20
Nodes (16): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+8 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (53): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands() (+45 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.16
Nodes (18): childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+10 more)

### Community 163 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 164 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (17): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+9 more)

### Community 165 - "retire-backlogged.ts"
Cohesion: 0.07
Nodes (47): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+39 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+1 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "recover-read-only.ts"
Cohesion: 0.19
Nodes (17): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+9 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 172 - "unsent-time.ts"
Cohesion: 0.19
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 173 - "installation-token.ts"
Cohesion: 0.17
Nodes (14): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, HttpsTransport, InstallationToken, normalized() (+6 more)

### Community 174 - "jira-to-do.ts"
Cohesion: 0.23
Nodes (14): deliveryIntakeBlocker(), enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+6 more)

### Community 175 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 176 - "instruction-coverage.ts"
Cohesion: 0.12
Nodes (36): hasIssueBody(), find(), fresh(), checkExistingWork(), completedRepairCoverage(), ExistingWork, improvementConflict(), knownImprovement() (+28 more)

### Community 177 - "goal-reporting.ts"
Cohesion: 0.22
Nodes (14): answersGoalEvidenceRequest(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), collectAzureGoalDocuments(), EvidenceStore, acceptedGoalReport(), GOAL_REPORT_GUIDANCE (+6 more)

### Community 178 - "TicketJob"
Cohesion: 0.03
Nodes (111): BasePreflightBoardRetry, writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+103 more)

### Community 179 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 180 - "recover-source-scan.ts"
Cohesion: 0.18
Nodes (14): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, recheckProof() (+6 more)

### Community 181 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 182 - "Execute"
Cohesion: 0.29
Nodes (3): boundedOutput(), HistoryBudget, Execute

### Community 183 - "service-plist.ts"
Cohesion: 0.29
Nodes (12): Execute, releaseCommand(), releaseCommitOf(), renderPlist(), Execute, PlistSchema, readServicePlist(), RunningRelease (+4 more)

### Community 184 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 185 - "copy.ts"
Cohesion: 0.24
Nodes (14): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), absent() (+6 more)

### Community 186 - "transport.ts"
Cohesion: 0.15
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (44): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), COVERING (+36 more)

### Community 189 - "assessment.ts"
Cohesion: 0.21
Nodes (11): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+3 more)

### Community 190 - "inspect.ts"
Cohesion: 0.18
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 191 - "call-scope.ts"
Cohesion: 0.04
Nodes (64): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+56 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 194 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (11): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+3 more)

### Community 195 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 196 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 197 - "LessonCard.tsx"
Cohesion: 0.33
Nodes (9): evidenceText(), field(), jsonString(), opening(), Evidence(), LessonCard(), Actions, LessonGroup() (+1 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.08
Nodes (49): readQuotaCandidate(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+41 more)

### Community 199 - "discovery-recovery.ts"
Cohesion: 0.31
Nodes (9): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+1 more)

### Community 200 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 201 - "lesson-digest.ts"
Cohesion: 0.31
Nodes (8): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS, pendingLessonDecisions()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 211 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 212 - "outcomes/source-comparison.ts"
Cohesion: 0.38
Nodes (6): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), SourceCoverage, CheckedSourceIssue

### Community 213 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 214 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 215 - "binary-write-observation.ts"
Cohesion: 0.33
Nodes (4): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation

### Community 216 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 217 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 218 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "exit-failure.ts"
Cohesion: 0.60
Nodes (3): exitFailure(), MONTHS, providerLimit()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `covered-alert/observe.ts`, `worker-runtime.ts`, `hasUncertainEffects`, `currentAssignment`, `HistoryRefusal`, `writer-admission.ts`, `ref_node_path`, `OfficeSnapshot`, `.getEffect`, `github-delivery.ts`, `Ticket`, `deliveryInputSha256`, `handsOff`, `dispatch-resume.ts`, `sanitize`, `stopped-record.ts`, `follow-operations.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `features.ts`, `index.ts`, `notifications.ts`, `scheduled-work.ts`, `project-graphql.ts`, `provider-observation.ts`, `knowledge.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `knowledge/routes.ts`, `projectPolicy`, `cms-handoff/capture.ts`, `trial-proof.ts`, `dependencies.ts`, `return-to-pickup.ts`, `read-only-stop.ts`, `time-scope.ts`, `follow-checkpoint.ts`, `prompts/conversations.ts`, `restart-writer.ts`, `board-preflight.ts`, `config.ts`, `ticket-evidence.ts`, `repair-activation.ts`, `effect.ts`, `recovery-cases.ts`, `run-retrospective.ts`, `original-writer.ts`, `scheduled-captures.ts`, `retrospective-subject.ts`, `blocker-followups.ts`, `run-accounting.ts`, `shared.ts`, `maintenance/maintenance.ts`, `publish-pr.ts`, `jira-attempts.ts`, `store/effects.ts`, `jira-time.ts`, `failed-native-archive.ts`, `owned-artifact.ts`, `requireProof`, `pilot-delivery.ts`, `sha`, `store.ts`, `indeterminate`, `jiraBinding`, `QuotaObservation`, `coordination.ts`, `ref_node_crypto`, `observe-github-merges.ts`, `app-config.ts`, `dependency-bots/adopt.ts`, `continue-access-only-plan.ts`, `weekly-rollup.ts`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `activeEffectId`, `source-review-evidence.ts`, `office-lessons.ts`, `original-git.ts`, `.emit`, `lesson-selection.ts`, `accessibility-sources.ts`, `cost-ledger.ts`, `intent.ts`, `session-bridge.ts`, `follow-production.ts`, `process.ts`, `daily-cto.ts`, `record-push.ts`, `project-bindings.ts`, `request.ts`, `it-specialist.ts`, `github-check-selection.ts`, `incidents/routes.ts`, `advance-recovery.ts`, `JiraIssuePublisher`, `sign-in-unpark.ts`, `repair-publisher.ts`, `CommandFailure`, `wiki-observation.ts`, `write-credential-scope.ts`, `ITDeskBlockers.tsx`, `vendor-readback-action.ts`, `controller-runtime.ts`, `retire-backlogged.ts`, `evidence-artifacts.ts`, `recover-read-only.ts`, `audit.ts`, `unsent-time.ts`, `jira-to-do.ts`, `instruction-coverage.ts`, `goal-reporting.ts`, `TicketJob`, `recover-source-scan.ts`, `copy.ts`, `judge-resumes.ts`, `assessment.ts`, `inspect.ts`, `call-scope.ts`, `source-comparison-packet.ts`, `marker-correction.ts`, `discovery-recovery.ts`, `outcomes/source-comparison.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10119047619047619 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `covered-alert/observe.ts`, `hasUncertainEffects`, `currentAssignment`, `HistoryRefusal`, `writer-admission.ts`, `ref_node_path`, `OfficeSnapshot`, `.getEffect`, `record-push.ts`, `Store`, `github-delivery.ts`, `request.ts`, `deliveryInputSha256`, `github-check-selection.ts`, `it-specialist.ts`, `handsOff`, `dispatch-resume.ts`, `fact-bounds.ts`, `stopped-record.ts`, `sign-in-unpark.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `CommandFailure`, `incidents.ts`, `scheduled-work.ts`, `project-graphql.ts`, `retire-backlogged.ts`, `contracts/failed-check-diagnosis.ts`, `recover-read-only.ts`, `ticket-stage-runner.ts`, `audit.ts`, `dependencies.ts`, `return-to-pickup.ts`, `restart-writer.ts`, `board-preflight.ts`, `effect.ts`, `assessment.ts`, `inspect.ts`, `original-writer.ts`, `call-scope.ts`, `run-retrospective.ts`, `retrospective-subject.ts`, `marker-correction.ts`, `shared.ts`, `discovery-recovery.ts`, `publish-pr.ts`, `maintenance/maintenance.ts`, `officeTime`, `store/effects.ts`, `recovery-read-scope.ts`, `pilot-delivery.ts`, `store.ts`, `index.tsx`, `coordination.ts`, `observe-github-merges.ts`, `dependency-bots/adopt.ts`, `activeEffectId`, `original-git.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0635814889336016 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `covered-alert/observe.ts`, `cost-ledger.ts`, `hasUncertainEffects`, `intent.ts`, `follow-worker.ts`, `session-bridge.ts`, `worker-runtime.ts`, `ref_node_path`, `record-push.ts`, `Store`, `.getEffect`, `github-delivery.ts`, `request.ts`, `project-bindings.ts`, `Ticket`, `incidents/routes.ts`, `CommandFailure`, `JiraIssuePublisher`, `follow-operations.ts`, `repair-publisher.ts`, `features.ts`, `wiki-observation.ts`, `index.ts`, `service-health.ts`, `write-credential-scope.ts`, `notifications.ts`, `vendor-readback-action.ts`, `SourceScanArchive`, `project-graphql.ts`, `retire-backlogged.ts`, `controller-runtime.ts`, `deploy.ts`, `provider-observation.ts`, `ticket-stage-runner.ts`, `knowledge/routes.ts`, `projectPolicy`, `ref_zod`, `cms-handoff/capture.ts`, `trial-proof.ts`, `dependencies.ts`, `TicketJob`, `unsent-time.ts`, `recover-source-scan.ts`, `service-plist.ts`, `config.ts`, `ticket-evidence.ts`, `copy.ts`, `effect.ts`, `original-writer.ts`, `repair-tip.ts`, `marker-correction.ts`, `maintenance/maintenance.ts`, `publish-pr.ts`, `jira-attempts.ts`, `jira-time.ts`, `failed-native-archive.ts`, `salvage-worktree.ts`, `owned-artifact.ts`, `requireProof`, `pilot-delivery.ts`, `candidate-build.ts`, `sha`, `jiraBinding`, `coordination.ts`, `ref_node_crypto`, `app-config.ts`, `continue-access-only-plan.ts`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `source-review-evidence.ts`, `original-git.ts`, `.emit`, `accessibility-sources.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `hasUncertainEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.043603832065370524 - nodes in this community are weakly interconnected._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.10522496371552975 - nodes in this community are weakly interconnected._