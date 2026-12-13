# Graph Report - the-office  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10505 nodes · 48709 edges · 220 communities (213 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1503 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8744ac31`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- github-delivery.ts
- Store
- TicketJob
- officeTime
- digest
- index.tsx
- OfficeSnapshot
- OfficeSnapshot
- coordination.ts
- EffectIntent
- features.ts
- repair-activation.ts
- publish-pr.ts
- handsOff
- deploy.ts
- board-preflight.ts
- worker-runtime.ts
- decide-review.ts
- call-scope.ts
- request.ts
- shared.ts
- App.tsx
- MapView.tsx
- ref_node_path
- metadata-recheck-cards.ts
- record-trigger.ts
- metadata-recheck-cards.ts
- daily-cto.ts
- ref_node_util
- follow-operations.ts
- ref_zod
- OfficeScene.tsx
- ticket-stage-runner.ts
- ref_node_sqlite
- readBoundedBytesNoFollowSync
- recovery-read-scope.ts
- stopped-record.ts
- requireProof
- stopped-record.ts
- delivery-retry.ts
- follow-checkpoint.ts
- judge-resumes.ts
- .transaction
- assignment-poll.ts
- project-graphql.ts
- observed.ts
- write-boundary.ts
- investigations/ledger.ts
- agents.ts
- activeEffectId
- redactEvidence
- jira-stage.ts
- effect.ts
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- knowledge-snapshot.ts
- pre-tool-command-inventory.py
- project-bindings-config.ts
- cms-handoff/capture.ts
- .emit
- outbox.ts
- scheduled-captures.ts
- resume-arrivals.ts
- scheduled-captures.ts
- ref_node_crypto
- failed-native-archive.ts
- incidents/routes.ts
- scheduled-work.ts
- PanelHeader
- Ticket
- trial-comment.ts
- run-retrospective.ts
- cx
- incidents.ts
- state-parts.ts
- http/commands.ts
- blocker-followups.ts
- project-bindings.ts
- repair-freeze.ts
- Role
- backup-stores.ts
- OfficeProject
- trial-proof.ts
- work.ts
- office-lessons.ts
- knowledge.ts
- github.ts
- useOfficePreferences.ts
- HistoryRefusal
- source-review-evidence.ts
- it-specialist.ts
- bare-value.ts
- backlog-promotion.ts
- retire-backlogged.ts
- follow-worker.ts
- covered-alert/observe.ts
- weekly-rollup.ts
- file-lesson-issue.ts
- classify-marked-commits.ts
- intent.ts
- projectPolicy
- automated-publication.ts
- service-plist.ts
- repair-selection.ts
- readiness/failed-check-diagnosis.ts
- qa/assignment.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- routing.cjs
- cost-ledger.ts
- session-bridge.ts
- owned-artifact.ts
- telemetry.ts
- jira-time.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- observe-github-merges.ts
- provider-observation.ts
- office-time.ts
- session-context-client.ts
- session-bridge.ts
- merge-wiki-sync.cjs
- transport.ts
- ServiceHealthPanel.tsx
- setup-stop-cap.ts
- sign-in-unpark.ts
- enrollment-gate.ts
- on-merge-sync.cjs
- poll-timings.ts
- history-budget.ts
- session-bridge.ts
- harness-baseline.ts
- QuestionStepper.tsx
- original-git.ts
- accessibility-sources.ts
- project-binding-blocks.ts
- useLiveTiming.ts
- spawn-command.ts
- viewer.js
- provider-evidence.ts
- poll-timings.ts
- session-context-file.ts
- conversations/slack.ts
- TelemetryPanel.tsx
- archive-plan.cjs
- session-scope.ts
- scheduler.ts
- session-context-file.ts
- repoRoot
- plans.cjs
- GitHubOperations
- quota-writer-attribution.ts
- session-scope.ts
- timed-statements.ts
- audit.ts
- recorded-gh-command.ts
- source-scan-archive.ts
- failed-native-files.ts
- verify-retirement.ts
- candidate-workspace.ts
- unsent-time.ts
- pnpm-age-violation.ts
- plans.cjs
- contract.ts
- inspect.ts
- jira-attempts.ts
- prewriter.ts
- link-draft-issue.ts
- sha
- reconcile-merges.cjs
- repair-session-receipt.ts
- telemetry/report.ts
- original-cache.ts
- reconcile-merges.cjs
- source-observation.ts
- dependabot-tracker-timeline.ts
- pre-push-boundary.ts
- release-marker-policy.ts
- resume-control.ts
- vendor-handoff.ts
- pre-tool-command-inventory.ts
- dates.cjs
- projects.ts
- lesson-digest.ts
- DeploymentFence
- repair-tip.ts
- validate_pr_body.cjs
- compare-handoffs.ts
- workflow-log/assignment.ts
- source-comparison-packet.ts
- connectWith
- extract-worker.mjs
- serve-graph.cjs
- metadata-park-words.ts
- candidate-sandbox.ts
- command-registry.ts
- validate_pr_body.cjs
- outcomes/source-comparison.ts
- codex-rollout.ts
- claude-session-inventory.ts
- session-coverage.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 722 edges
2. `TicketJob` - 405 edges
3. `digest()` - 315 edges
4. `command()` - 223 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 187 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 156 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/github-readiness.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/closeout/github-closeout.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/repairs/queue-repairs.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (220 total, 7 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.03
Nodes (207): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+199 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.03
Nodes (163): readBoundRecovery(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds() (+155 more)

### Community 2 - "Store"
Cohesion: 0.02
Nodes (79): [id, job, ...extra], project, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+71 more)

### Community 3 - "TicketJob"
Cohesion: 0.05
Nodes (127): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+119 more)

### Community 4 - "officeTime"
Cohesion: 0.05
Nodes (121): officeTime(), ChatMarkdown(), checkpointWorkHistory(), Conversation(), send(), ConversationDraft, handoffStatusLabel, ChatMarkdown (+113 more)

### Community 5 - "digest"
Cohesion: 0.03
Nodes (105): recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter() (+97 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (98): lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+90 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (93): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+85 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (77): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+69 more)

### Community 9 - "coordination.ts"
Cohesion: 0.04
Nodes (75): reconcileNoticeConfirmations(), pendingCoveredBinding(), deliveryHumanHeld(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+67 more)

### Community 10 - "EffectIntent"
Cohesion: 0.05
Nodes (57): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+49 more)

### Community 11 - "features.ts"
Cohesion: 0.06
Nodes (84): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+76 more)

### Community 12 - "repair-activation.ts"
Cohesion: 0.05
Nodes (93): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+85 more)

### Community 13 - "publish-pr.ts"
Cohesion: 0.05
Nodes (91): readQuotaCandidate(), Classification, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts() (+83 more)

### Community 14 - "handsOff"
Cohesion: 0.07
Nodes (81): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+73 more)

### Community 15 - "deploy.ts"
Cohesion: 0.06
Nodes (81): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+73 more)

### Community 16 - "board-preflight.ts"
Cohesion: 0.07
Nodes (80): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+72 more)

### Community 17 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (68): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), contextPacket() (+60 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.07
Nodes (78): assertRecoveredImplementationApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem(), storeReviewBytes() (+70 more)

### Community 19 - "call-scope.ts"
Cohesion: 0.05
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 20 - "request.ts"
Cohesion: 0.06
Nodes (82): notOwned(), accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure() (+74 more)

### Community 21 - "shared.ts"
Cohesion: 0.05
Nodes (77): currentOutbox(), coherentSendReceipt(), Receipt, vendorReadbackConversationHistory(), itRecoveryRequest(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl() (+69 more)

### Community 22 - "App.tsx"
Cohesion: 0.04
Nodes (75): createConversationDrafts(), BrainDrawer(), keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), releaseSoundEvents (+67 more)

### Community 23 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview() (+56 more)

### Community 24 - "ref_node_path"
Cohesion: 0.05
Nodes (68): Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), HarnessControl, withHarnessWork(), harnessStageResult() (+60 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.05
Nodes (71): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), DECISION_KINDS (+63 more)

### Community 26 - "record-trigger.ts"
Cohesion: 0.06
Nodes (78): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), learningDigest(), captureLearning(), recordLearningOpportunity(), baselined(), baselineLearning() (+70 more)

### Community 27 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (80): ProjectCard, writeStatusWithReceipt(), effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE (+72 more)

### Community 28 - "daily-cto.ts"
Cohesion: 0.04
Nodes (38): QuestionNotifications, hasUnsavedOfficeMirror(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict (+30 more)

### Community 29 - "ref_node_util"
Cohesion: 0.07
Nodes (63): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+55 more)

### Community 30 - "follow-operations.ts"
Cohesion: 0.06
Nodes (68): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+60 more)

### Community 31 - "ref_zod"
Cohesion: 0.07
Nodes (67): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+59 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.05
Nodes (74): ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback, Source (+66 more)

### Community 33 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (75): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), classifyStop() (+67 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (70): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+62 more)

### Community 35 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest (+50 more)

### Community 36 - "recovery-read-scope.ts"
Cohesion: 0.06
Nodes (57): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+49 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (57): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+49 more)

### Community 38 - "requireProof"
Cohesion: 0.09
Nodes (61): OPERATOR_LOGIN, currentWriteCredential(), OFFICE_REPOSITORY, BranchQuality, branchQuality(), Candidate, completedJobs(), latest() (+53 more)

### Community 39 - "stopped-record.ts"
Cohesion: 0.07
Nodes (60): decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, MailCheckOutcome (+52 more)

### Community 40 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (64): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+56 more)

### Community 41 - "follow-checkpoint.ts"
Cohesion: 0.06
Nodes (65): displayEnabled(), stat(), RecoveryTarget, checkpoint(), remember(), exists(), observerCommand(), ObserverIO (+57 more)

### Community 42 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (52): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+44 more)

### Community 43 - ".transaction"
Cohesion: 0.08
Nodes (47): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+39 more)

### Community 44 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (52): queueMergeNotice(), requeueSpentPreflight(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls() (+44 more)

### Community 45 - "project-graphql.ts"
Cohesion: 0.10
Nodes (56): recheckBasePreflight(), resolveLane(), cardsAtStatus(), cardStatus(), cardStatusFrom(), projectCards(), projectGraphql(), SelectedFieldValue (+48 more)

### Community 46 - "observed.ts"
Cohesion: 0.06
Nodes (62): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison() (+54 more)

### Community 47 - "write-boundary.ts"
Cohesion: 0.06
Nodes (50): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppOnly, executeAppOnly() (+42 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (48): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+40 more)

### Community 49 - "agents.ts"
Cohesion: 0.05
Nodes (51): slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, featureDeliveryContext(), implementationWorkerContext() (+43 more)

### Community 50 - "activeEffectId"
Cohesion: 0.09
Nodes (54): hasLaneEffect(), readBackLegacyLane(), Route, Execute, protectedAlertOriginal(), recognized, activeEffectId(), restoreBlockedDecision() (+46 more)

### Community 51 - "redactEvidence"
Cohesion: 0.06
Nodes (61): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+53 more)

### Community 52 - "jira-stage.ts"
Cohesion: 0.06
Nodes (54): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, reviewInstructions() (+46 more)

### Community 53 - "effect.ts"
Cohesion: 0.08
Nodes (59): HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody() (+51 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (44): qualify(), maintenancePolicies(), sourceReview(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+36 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (55): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+47 more)

### Community 56 - "knowledge-snapshot.ts"
Cohesion: 0.07
Nodes (37): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+29 more)

### Community 57 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.09
Nodes (47): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+39 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 60 - ".emit"
Cohesion: 0.09
Nodes (39): channelNoticeAuthorized(), MergeNotifications, SlackMessages, resumeParked(), resolveBlockedTransition(), findComment(), readIssue(), commentDecision() (+31 more)

### Community 61 - "outbox.ts"
Cohesion: 0.08
Nodes (49): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS (+41 more)

### Community 62 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): automaticPickupStatus(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+43 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.13
Nodes (53): canonical(), DISPLAY_STAGE, DISPLAY_SUBJECT, assessResumes(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+45 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (52): knowledgeSnapshot(), LessonBrainAudit, LessonBrainOverlap, checkedProjectKey(), lessonForProject(), INSTALLED, installedLesson(), appliesAtStage() (+44 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.07
Nodes (47): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+39 more)

### Community 66 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (53): harperReviewed(), maintenanceAction(), coveredMaintenanceStop(), nativeReadbackOwner(), changed(), duringOriginalWork(), held(), isNativeRecoveryStage() (+45 more)

### Community 67 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (52): ActionStores, citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+44 more)

### Community 68 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (55): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+47 more)

### Community 69 - "PanelHeader"
Cohesion: 0.09
Nodes (39): guidanceExcerpt(), KnowledgeActivity, FeatureList(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace() (+31 more)

### Community 70 - "Ticket"
Cohesion: 0.08
Nodes (41): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+33 more)

### Community 71 - "trial-comment.ts"
Cohesion: 0.09
Nodes (54): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+46 more)

### Community 72 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (51): BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+43 more)

### Community 73 - "cx"
Cohesion: 0.10
Nodes (53): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+45 more)

### Community 74 - "incidents.ts"
Cohesion: 0.08
Nodes (44): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+36 more)

### Community 75 - "state-parts.ts"
Cohesion: 0.08
Nodes (39): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+31 more)

### Community 76 - "http/commands.ts"
Cohesion: 0.07
Nodes (45): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+37 more)

### Community 77 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoff() (+41 more)

### Community 78 - "project-bindings.ts"
Cohesion: 0.09
Nodes (39): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+31 more)

### Community 79 - "repair-freeze.ts"
Cohesion: 0.11
Nodes (38): unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+30 more)

### Community 80 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.06
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 82 - "OfficeProject"
Cohesion: 0.09
Nodes (39): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+31 more)

### Community 83 - "trial-proof.ts"
Cohesion: 0.11
Nodes (36): fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+28 more)

### Community 84 - "work.ts"
Cohesion: 0.08
Nodes (39): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+31 more)

### Community 85 - "office-lessons.ts"
Cohesion: 0.12
Nodes (40): officeKnowledgeSnapshot(), lessonInProject(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), synchronizeMethods(), unsaved, methodKey() (+32 more)

### Community 86 - "knowledge.ts"
Cohesion: 0.08
Nodes (38): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+30 more)

### Community 87 - "github.ts"
Cohesion: 0.09
Nodes (27): GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp(), ListedIssue (+19 more)

### Community 88 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (25): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SendMessage, acceptPreferences() (+17 more)

### Community 89 - "HistoryRefusal"
Cohesion: 0.12
Nodes (31): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+23 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (40): assertActionableFinding(), readRetainedSource(), matchesScannerObservation(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition() (+32 more)

### Community 91 - "it-specialist.ts"
Cohesion: 0.11
Nodes (28): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoverBoardPreflights(), ITContext, followUpPicture() (+20 more)

### Community 92 - "bare-value.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 93 - "backlog-promotion.ts"
Cohesion: 0.10
Nodes (35): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase() (+27 more)

### Community 94 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (30): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+22 more)

### Community 95 - "follow-worker.ts"
Cohesion: 0.10
Nodes (33): approvedDisplayProposal(), DISPLAY_TEST, displayProposalPrompt(), pinned(), accountHeld(), diagnosis, DiagnosisEvidence, evidenceIdentity (+25 more)

### Community 96 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (34): assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject(), pinHistory(), readFixedAlert(), targetOid(), trackingIdentity() (+26 more)

### Community 97 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (33): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+25 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.14
Nodes (35): digest(), fileLessonIssue(), find(), fresh(), verify(), verifyIdentity(), lessonIssueBody(), lessonIssueMarker() (+27 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 100 - "intent.ts"
Cohesion: 0.11
Nodes (28): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+20 more)

### Community 101 - "projectPolicy"
Cohesion: 0.11
Nodes (32): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+24 more)

### Community 102 - "automated-publication.ts"
Cohesion: 0.12
Nodes (28): keychainKeySource(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, scope (+20 more)

### Community 103 - "service-plist.ts"
Cohesion: 0.11
Nodes (29): DATA, releaseIdentity(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+21 more)

### Community 104 - "repair-selection.ts"
Cohesion: 0.11
Nodes (24): codexLogin(), evidence(), repairAvailability(), RepairQualification, ModelRoute, RepairRoute, codexArguments(), codexRepairArguments() (+16 more)

### Community 105 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (29): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+21 more)

### Community 106 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+15 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 109 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 110 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): NOT_LANDED_SETTLE_MS, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (27): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+19 more)

### Community 112 - "owned-artifact.ts"
Cohesion: 0.12
Nodes (27): BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), backfillClaudeCost(), CompletionReader (+19 more)

### Community 113 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 114 - "jira-time.ts"
Cohesion: 0.15
Nodes (31): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+23 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (21): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git() (+13 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 118 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 119 - "office-time.ts"
Cohesion: 0.12
Nodes (23): clockOptions, day, Instant, milliseconds, minutes, officeDate(), seconds, CTOReview() (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 121 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 122 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 123 - "transport.ts"
Cohesion: 0.12
Nodes (23): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+15 more)

### Community 124 - "ServiceHealthPanel.tsx"
Cohesion: 0.17
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), blockedSummary(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy() (+10 more)

### Community 125 - "setup-stop-cap.ts"
Cohesion: 0.12
Nodes (25): rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP, setupStopCapConfirmed(), setupStopOn() (+17 more)

### Community 126 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (24): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery() (+16 more)

### Community 127 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (23): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+15 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.12
Nodes (25): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses() (+17 more)

### Community 130 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.15
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+16 more)

### Community 133 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 134 - "original-git.ts"
Cohesion: 0.20
Nodes (22): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, hasCommit() (+14 more)

### Community 135 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (24): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+16 more)

### Community 136 - "project-binding-blocks.ts"
Cohesion: 0.17
Nodes (20): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+12 more)

### Community 137 - "useLiveTiming.ts"
Cohesion: 0.14
Nodes (21): labels, displayAgentTask(), githubStageLabels, LiveAgentTask(), Props, RunningTask(), text(), AzureBuild (+13 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.13
Nodes (18): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+10 more)

### Community 139 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 140 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 141 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 143 - "conversations/slack.ts"
Cohesion: 0.15
Nodes (16): comparableSlackText(), labelIsUrl(), SlackRequestSchema, SlackResultSchema, SlackVerificationSchema, interruptAdoptions(), legacy(), REMOVED_FIELDS (+8 more)

### Community 144 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 147 - "scheduler.ts"
Cohesion: 0.18
Nodes (12): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+4 more)

### Community 148 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 149 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 150 - "plans.cjs"
Cohesion: 0.21
Nodes (17): admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), distinct(), identity(), improvementIncident() (+9 more)

### Community 151 - "GitHubOperations"
Cohesion: 0.19
Nodes (13): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+5 more)

### Community 152 - "quota-writer-attribution.ts"
Cohesion: 0.19
Nodes (15): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+7 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 154 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 155 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 157 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (18): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+10 more)

### Community 158 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 159 - "verify-retirement.ts"
Cohesion: 0.24
Nodes (16): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+8 more)

### Community 160 - "candidate-workspace.ts"
Cohesion: 0.19
Nodes (17): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+9 more)

### Community 161 - "unsent-time.ts"
Cohesion: 0.18
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), readBackTime(), clearUnsent() (+7 more)

### Community 162 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 163 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 164 - "contract.ts"
Cohesion: 0.22
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 165 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 166 - "jira-attempts.ts"
Cohesion: 0.16
Nodes (18): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+10 more)

### Community 167 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 168 - "link-draft-issue.ts"
Cohesion: 0.26
Nodes (13): publicationClosingQuery, validCardRead(), assertExistingPublication(), ExistingPublicationConflict, assertDraftClaimHistory(), linkDraftIssue(), protectedOriginalClaim(), accountRead() (+5 more)

### Community 169 - "sha"
Cohesion: 0.24
Nodes (15): IssueEvidence, issueLines(), readBinding(), scannerIssueEvidence(), SourceIssue, sourceRow, SourceRow, baselineOnly() (+7 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.23
Nodes (15): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 171 - "repair-session-receipt.ts"
Cohesion: 0.25
Nodes (9): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), claudeArguments(), claudeRepairArguments(), ClaudeStream (+1 more)

### Community 172 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): CostEntry, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 173 - "original-cache.ts"
Cohesion: 0.21
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+3 more)

### Community 174 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 175 - "source-observation.ts"
Cohesion: 0.18
Nodes (12): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), ids, mode, passage, positive, reviewedSource (+4 more)

### Community 176 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 177 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 178 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 179 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 180 - "vendor-handoff.ts"
Cohesion: 0.26
Nodes (10): closingPull(), assignProducedIssue(), ProducedIssue, Result, candidateOwner(), SETTLED, handoffFinding(), handoffVendorFindings() (+2 more)

### Community 181 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 182 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 183 - "projects.ts"
Cohesion: 0.22
Nodes (11): intakeLocation(), LEGACY_JIRA_CONNECTION, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot, explicitBindingInputs() (+3 more)

### Community 184 - "lesson-digest.ts"
Cohesion: 0.24
Nodes (10): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision, PARTS (+2 more)

### Community 185 - "DeploymentFence"
Cohesion: 0.30
Nodes (4): assertToken(), DeploymentFence, Action, DeploymentFenceRouteContext

### Community 186 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.33
Nodes (7): deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), suppliedReviewHistory()

### Community 188 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 189 - "workflow-log/assignment.ts"
Cohesion: 0.38
Nodes (9): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+1 more)

### Community 190 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 191 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 192 - "extract-worker.mjs"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 194 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 195 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 196 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 198 - "outcomes/source-comparison.ts"
Cohesion: 0.28
Nodes (7): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), SourceCoverage, CheckedSourceIssue, MaintenanceResult

### Community 199 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 200 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 201 - "session-coverage.ts"
Cohesion: 0.36
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 202 - "routing.js"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 204 - "routing.js"
Cohesion: 0.38
Nodes (4): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "slack-supersession.ts"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 207 - "production.ts"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 208 - "acl_record"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 209 - "qa-case-attestation.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 210 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 213 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 214 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workKey`, `github-delivery.ts`, `TicketJob`, `digest`, `OfficeSnapshot`, `OfficeSnapshot`, `coordination.ts`, `EffectIntent`, `features.ts`, `repair-activation.ts`, `publish-pr.ts`, `handsOff`, `deploy.ts`, `board-preflight.ts`, `worker-runtime.ts`, `decide-review.ts`, `call-scope.ts`, `request.ts`, `shared.ts`, `ref_node_path`, `metadata-recheck-cards.ts`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `daily-cto.ts`, `ref_node_util`, `follow-operations.ts`, `OfficeScene.tsx`, `ticket-stage-runner.ts`, `ref_node_sqlite`, `recovery-read-scope.ts`, `stopped-record.ts`, `requireProof`, `delivery-retry.ts`, `follow-checkpoint.ts`, `judge-resumes.ts`, `.transaction`, `assignment-poll.ts`, `project-graphql.ts`, `observed.ts`, `write-boundary.ts`, `investigations/ledger.ts`, `agents.ts`, `activeEffectId`, `jira-stage.ts`, `effect.ts`, `maintenance/maintenance.ts`, `pr-observation-graphql.ts`, `knowledge-snapshot.ts`, `project-bindings-config.ts`, `cms-handoff/capture.ts`, `.emit`, `outbox.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `failed-native-archive.ts`, `scheduled-work.ts`, `Ticket`, `trial-comment.ts`, `run-retrospective.ts`, `state-parts.ts`, `http/commands.ts`, `blocker-followups.ts`, `project-bindings.ts`, `repair-freeze.ts`, `OfficeProject`, `trial-proof.ts`, `work.ts`, `office-lessons.ts`, `knowledge.ts`, `github.ts`, `source-review-evidence.ts`, `it-specialist.ts`, `backlog-promotion.ts`, `retire-backlogged.ts`, `covered-alert/observe.ts`, `weekly-rollup.ts`, `file-lesson-issue.ts`, `classify-marked-commits.ts`, `intent.ts`, `projectPolicy`, `automated-publication.ts`, `readiness/failed-check-diagnosis.ts`, `cost-ledger.ts`, `session-bridge.ts`, `owned-artifact.ts`, `jira-time.ts`, `observe-github-merges.ts`, `provider-observation.ts`, `session-bridge.ts`, `ServiceHealthPanel.tsx`, `setup-stop-cap.ts`, `sign-in-unpark.ts`, `enrollment-gate.ts`, `poll-timings.ts`, `session-bridge.ts`, `harness-baseline.ts`, `accessibility-sources.ts`, `conversations/slack.ts`, `scheduler.ts`, `plans.cjs`, `GitHubOperations`, `audit.ts`, `verify-retirement.ts`, `candidate-workspace.ts`, `unsent-time.ts`, `inspect.ts`, `jira-attempts.ts`, `prewriter.ts`, `link-draft-issue.ts`, `sha`, `reconcile-merges.cjs`, `source-observation.ts`, `dependabot-tracker-timeline.ts`, `vendor-handoff.ts`, `validate_pr_body.cjs`, `workflow-log/assignment.ts`, `source-comparison-packet.ts`, `outcomes/source-comparison.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.03328314197879415 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `workKey`, `github-delivery.ts`, `TicketJob`, `digest`, `original-git.ts`, `accessibility-sources.ts`, `coordination.ts`, `EffectIntent`, `features.ts`, `repair-activation.ts`, `publish-pr.ts`, `deploy.ts`, `board-preflight.ts`, `worker-runtime.ts`, `session-scope.ts`, `call-scope.ts`, `request.ts`, `shared.ts`, `plans.cjs`, `ref_node_path`, `metadata-recheck-cards.ts`, `source-scan-archive.ts`, `follow-operations.ts`, `ref_zod`, `candidate-workspace.ts`, `ticket-stage-runner.ts`, `OfficeScene.tsx`, `stopped-record.ts`, `requireProof`, `link-draft-issue.ts`, `sha`, `project-graphql.ts`, `observed.ts`, `source-observation.ts`, `agents.ts`, `vendor-handoff.ts`, `effect.ts`, `maintenance/maintenance.ts`, `pre-tool-command-inventory.ts`, `knowledge-snapshot.ts`, `project-bindings-config.ts`, `cms-handoff/capture.ts`, `repair-tip.ts`, `connectWith`, `ref_node_crypto`, `failed-native-archive.ts`, `incidents/routes.ts`, `candidate-sandbox.ts`, `command-registry.ts`, `Ticket`, `incidents.ts`, `http/commands.ts`, `project-bindings.ts`, `repair-freeze.ts`, `trial-proof.ts`, `github.ts`, `source-review-evidence.ts`, `retire-backlogged.ts`, `follow-worker.ts`, `weekly-rollup.ts`, `file-lesson-issue.ts`, `intent.ts`, `projectPolicy`, `automated-publication.ts`, `service-plist.ts`, `repair-selection.ts`, `backup-stores.ts`, `cost-ledger.ts`, `jira-time.ts`, `provider-observation.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.029758868142706528 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `workKey`, `github-delivery.ts`, `Store`, `session-bridge.ts`, `officeTime`, `digest`, `OfficeSnapshot`, `OfficeSnapshot`, `coordination.ts`, `publish-pr.ts`, `handsOff`, `conversations/slack.ts`, `board-preflight.ts`, `worker-runtime.ts`, `decide-review.ts`, `call-scope.ts`, `request.ts`, `shared.ts`, `ref_node_path`, `metadata-recheck-cards.ts`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `audit.ts`, `ref_node_util`, `verify-retirement.ts`, `ref_node_sqlite`, `recovery-read-scope.ts`, `inspect.ts`, `prewriter.ts`, `delivery-retry.ts`, `link-draft-issue.ts`, `stopped-record.ts`, `assignment-poll.ts`, `project-graphql.ts`, `observed.ts`, `activeEffectId`, `effect.ts`, `validate_pr_body.cjs`, `outbox.ts`, `workflow-log/assignment.ts`, `resume-arrivals.ts`, `scheduled-work.ts`, `trial-comment.ts`, `repair-freeze.ts`, `it-specialist.ts`, `backlog-promotion.ts`, `retire-backlogged.ts`, `covered-alert/observe.ts`, `readiness/failed-check-diagnosis.ts`, `observe-github-merges.ts`, `sign-in-unpark.ts`, `enrollment-gate.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.024196800645248016 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.04526660963786712 - nodes in this community are weakly interconnected._