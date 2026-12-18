# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2056 files · ~939,878 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11505 nodes · 54341 edges · 220 communities (212 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1642 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9d4fa128`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- reconcileGitHubWrite
- officeTime
- github-delivery.ts
- digest
- trial-proof.ts
- scan.ts
- Button
- run-retrospective.ts
- lesson-selection.ts
- delivery-retry.ts
- service-plist.ts
- .emit
- cx
- deploy-command.ts
- conversations/conversations.ts
- engine.ts
- decide-review.ts
- EffectIntent
- learning-packet.ts
- app-config.ts
- owned-artifact.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- hasUncertainEffects
- writer-admission.ts
- dependency-bots/adopt.ts
- ref_zod
- work.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- checkedProjectKey
- repair-activation.ts
- agents.ts
- ref_node_sqlite
- delivery-repairs.ts
- Ticket
- jira-reads.ts
- snapshot-stores.ts
- authorization.ts
- incidents.ts
- holdReason
- requireProof
- process.ts
- MapView.tsx
- command-registry.ts
- pilot-delivery.ts
- source-scan-archive.ts
- read-only-stop.ts
- project-graphql.ts
- pr-observation-graphql.ts
- outbox.ts
- publisher-wait.ts
- readiness/failed-check-diagnosis.ts
- marker-correction.ts
- store/effects.ts
- repair-session.ts
- link-draft-issue.ts
- windowFor
- park-writes.ts
- trial-pr-edit.ts
- it-specialist.ts
- OfficeScene.tsx
- quota-writer-attribution.ts
- weekly-rollup.ts
- features/workflow.ts
- Offices
- follow-office.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- stage-result-schema.ts
- brain-maintenance.ts
- GitHubDelivery
- controller-runtime.ts
- indeterminate
- OfficeProject
- MaintenanceRun
- spawn-command.ts
- investigations/ledger.ts
- replay.ts
- qa-case/selection.ts
- control-store.ts
- call-scope.ts
- GitHubOperations
- cms-handoff/selection.ts
- provider-observation.ts
- accessibility-sources.ts
- offices.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- remove-candidate.ts
- cost-ledger.ts
- OfficeSnapshot
- recorded-gh-command.ts
- push-credentials.ts
- github.ts
- investigation/wake.ts
- workflow-log/capture.ts
- dependencies.ts
- time-readback.ts
- coordination.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- queue-repairs.ts
- ServiceHealthPanel.tsx
- JiraIssuePublisher
- pnpm-age-violation.ts
- audit-plan-candidates.cjs
- tracking-issue.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- ControlStore
- write-boundary.ts
- assignment-prompt.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- bot-redo/reconcile.ts
- intent.ts
- audit.ts
- RecoveryReadEvidence
- sign-in-unpark.ts
- projects.ts
- assignment-poll.ts
- worker-runtime.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- useLiveTiming.ts
- archive-plan.cjs
- return-to-pickup.ts
- Store
- Goals.tsx
- it-request.ts
- draft-provenance.ts
- http/commands.ts
- candidate-sandbox.ts
- useOfficePreferences.ts
- recover-source-scan.ts
- ref_node_crypto
- decide-review.ts
- cms-handoff/capture.ts
- request.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- features/publication.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- pre-push-boundary.ts
- shared.ts
- model-routes.ts
- CommandFailure
- unsent-time.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- retire-backlogged.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- pr-conversation-comment.ts
- run-accounting.ts
- dependabot-tracker-timeline.ts
- repair-tip.ts
- covered-alert/observe.ts
- knowledge/routes.ts
- wait-idle.ts
- .observe
- http/context.ts
- plan-handoff.ts
- metadata-park-words.ts
- resume-control.ts
- telemetry/report.ts
- validate_pr_body.cjs
- bot-redo/ledger.ts
- time-scope.ts
- proof-comment.ts
- scoped-reads.ts
- detail-html.cjs
- wiki-check.ts
- source-comparison-packet.ts
- serve-graph.cjs
- .transaction
- DeploymentFence
- connectWith
- validate_wiki_pr_body.cjs
- provider-email.ts
- SessionBridge
- retire-bot-closed-pr.ts
- scan
- LessonReviewState.tsx
- github-check-selection.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- requeue-returned.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- Library.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- JiraWorklogTransport
- sanitize
- jira-azure/issue-publication.ts
- server/cli.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 804 edges
2. `TicketJob` - 444 edges
3. `digest()` - 379 edges
4. `command()` - 246 edges
5. `GitHubDelivery` - 236 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 179 edges
8. `workKey()` - 173 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 153 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (220 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (58): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+50 more)

### Community 1 - "Role"
Cohesion: 0.10
Nodes (43): DeliverySlot, Experience, Specialty, TeamView, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId (+35 more)

### Community 2 - "reconcileGitHubWrite"
Cohesion: 0.09
Nodes (49): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite() (+41 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (111): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, FeatureList() (+103 more)

### Community 4 - "github-delivery.ts"
Cohesion: 0.03
Nodes (153): BasePreflightBoardRetry, currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+145 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (130): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult(), retainsMetadataAdvisories() (+122 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.11
Nodes (42): keychainKeySource(), fetchTransport(), canonicalDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+34 more)

### Community 7 - "scan.ts"
Cohesion: 0.07
Nodes (70): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+62 more)

### Community 8 - "Button"
Cohesion: 0.06
Nodes (83): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), reconcile(), authors (+75 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (121): bindLegacyRetries(), LEGACY_LIMIT, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger (+113 more)

### Community 10 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (50): guidanceExcerpt(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage() (+42 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (78): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+70 more)

### Community 12 - "service-plist.ts"
Cohesion: 0.11
Nodes (28): dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease() (+20 more)

### Community 13 - ".emit"
Cohesion: 0.08
Nodes (69): retryCaseLaneReadback(), enqueueCaseReadback(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+61 more)

### Community 14 - "cx"
Cohesion: 0.05
Nodes (69): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+61 more)

### Community 15 - "deploy-command.ts"
Cohesion: 0.08
Nodes (50): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+42 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.04
Nodes (80): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+72 more)

### Community 17 - "engine.ts"
Cohesion: 0.06
Nodes (17): FeatureReviewRunner, FeatureWorkflow, noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly() (+9 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles (+92 more)

### Community 19 - "EffectIntent"
Cohesion: 0.06
Nodes (52): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+44 more)

### Community 20 - "learning-packet.ts"
Cohesion: 0.05
Nodes (67): knowledgeActivity(), assignmentKnowledge(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+59 more)

### Community 21 - "app-config.ts"
Cohesion: 0.09
Nodes (43): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+35 more)

### Community 22 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (23): savedStageCompletion(), acceptedCheckpointResult(), unassigned(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync() (+15 more)

### Community 23 - "index.ts"
Cohesion: 0.06
Nodes (58): followupAction(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+50 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (89): Admission, admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, automaticLane(), firstBacklog(), hasTriagePromotion() (+81 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 26 - "hasUncertainEffects"
Cohesion: 0.08
Nodes (43): resumeLinkedDelivery(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), METADATA_PARKS_PER_OBSERVATION (+35 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.14
Nodes (31): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+23 more)

### Community 28 - "dependency-bots/adopt.ts"
Cohesion: 0.14
Nodes (26): readBackOrThrow(), retryRead(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), adoptDependencyBot() (+18 more)

### Community 29 - "ref_zod"
Cohesion: 0.03
Nodes (110): harperReviewed(), maintenanceAction(), repairWaitFor(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+102 more)

### Community 30 - "work.ts"
Cohesion: 0.04
Nodes (83): dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded (+75 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (79): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+71 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (57): ghConfigIsCurrent(), INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (71): Body, DeploymentFenceState, fenceTokenDigest(), checkRepairTarget(), health, ControllerEffects, DEPLOY_PROJECT, abandon() (+63 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (107): unreplayableQuotaWriter(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+99 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.06
Nodes (50): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+42 more)

### Community 36 - "checkedProjectKey"
Cohesion: 0.06
Nodes (83): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+75 more)

### Community 37 - "repair-activation.ts"
Cohesion: 0.11
Nodes (43): RollbackEntry, prEditProofRefusal(), bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners, bindGitHubIdentity(), privateIdentity() (+35 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (78): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP (+70 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (61): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+53 more)

### Community 40 - "delivery-repairs.ts"
Cohesion: 0.11
Nodes (34): CheckoutMismatch, removeAdoptedClone(), namedRepairIds(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks(), CIFailure (+26 more)

### Community 41 - "Ticket"
Cohesion: 0.06
Nodes (67): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+59 more)

### Community 42 - "jira-reads.ts"
Cohesion: 0.07
Nodes (48): intakeEnumeration(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance(), historicalQAInterruptions() (+40 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 44 - "authorization.ts"
Cohesion: 0.07
Nodes (86): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), checkEmployeeTarget(), employeeTargetChanged, hasSource() (+78 more)

### Community 45 - "incidents.ts"
Cohesion: 0.04
Nodes (127): capabilityBlockedReviews(), latestReviews(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident, ObservedSubject (+119 more)

### Community 46 - "holdReason"
Cohesion: 0.03
Nodes (218): recoverCTOInput(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+210 more)

### Community 47 - "requireProof"
Cohesion: 0.05
Nodes (95): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+87 more)

### Community 48 - "process.ts"
Cohesion: 0.03
Nodes (140): [id, job, ...extra], project, credentialOptions(), actionFacts(), ActionStores, currentContract(), finding(), readback (+132 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 50 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 51 - "pilot-delivery.ts"
Cohesion: 0.09
Nodes (71): admissionBlocker(), IntakeRequest, automaticPickupStatus(), promotionWait(), createFeature(), approvedDelivery(), bindDelivery(), featureDeliveryContext() (+63 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (19): CaptureRecipient, captureRecipient(), maximumSealedCapture, payload, readPrivateKey(), recipientFingerprint(), sealed, ArchiveBinding (+11 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (31): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+23 more)

### Community 54 - "project-graphql.ts"
Cohesion: 0.10
Nodes (51): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+43 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "outbox.ts"
Cohesion: 0.07
Nodes (43): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+35 more)

### Community 57 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 58 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (28): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+20 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.06
Nodes (70): readQuotaCandidate(), notOwned(), scheduleRetiredCheckout(), readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS (+62 more)

### Community 60 - "store/effects.ts"
Cohesion: 0.12
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), TrialProvider, RepairAction, Bot (+11 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.06
Nodes (58): recoveryKey(), followPolicy(), accountHeld(), reviewTask(), workerPolicy, notify(), repairPairReady(), exclusive (+50 more)

### Community 62 - "link-draft-issue.ts"
Cohesion: 0.09
Nodes (37): Execute, installDependencies(), major(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), runHarnessStage() (+29 more)

### Community 63 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.08
Nodes (82): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+74 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (76): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, bindEditPacket() (+68 more)

### Community 66 - "it-specialist.ts"
Cohesion: 0.11
Nodes (26): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+18 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 68 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (27): files(), invalid(), priorSessions(), rollouts(), attributedThread(), add(), CodexRequest, CodexTokens (+19 more)

### Community 69 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (28): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE, retired() (+20 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.08
Nodes (60): approveFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+52 more)

### Community 71 - "Offices"
Cohesion: 0.10
Nodes (7): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 72 - "follow-office.ts"
Cohesion: 0.05
Nodes (72): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+64 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.17
Nodes (28): Finding, spentHours(), ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+20 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (58): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+50 more)

### Community 75 - "security.ts"
Cohesion: 0.04
Nodes (89): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+81 more)

### Community 76 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (26): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text (+18 more)

### Community 77 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 78 - "GitHubDelivery"
Cohesion: 0.04
Nodes (126): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota() (+118 more)

### Community 79 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (21): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+13 more)

### Community 80 - "indeterminate"
Cohesion: 0.06
Nodes (82): Classification, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF() (+74 more)

### Community 81 - "OfficeProject"
Cohesion: 0.08
Nodes (40): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+32 more)

### Community 82 - "MaintenanceRun"
Cohesion: 0.06
Nodes (64): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair (+56 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+27 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (61): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationEvidence() (+53 more)

### Community 85 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 86 - "qa-case/selection.ts"
Cohesion: 0.33
Nodes (5): laneRefusal, commit, evidence, selection, sha

### Community 87 - "control-store.ts"
Cohesion: 0.06
Nodes (31): systemClock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+23 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.05
Nodes (67): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+59 more)

### Community 89 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 90 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 91 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 92 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (23): actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+15 more)

### Community 93 - "offices.ts"
Cohesion: 0.10
Nodes (59): commandFeature(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget(), confirmBrief() (+51 more)

### Community 94 - "service-health.ts"
Cohesion: 0.15
Nodes (18): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), ProviderStatusChecks, claudeSignedOut(), claudeStatus() (+10 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (73): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource() (+65 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (38): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 97 - "remove-candidate.ts"
Cohesion: 0.22
Nodes (19): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+11 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 99 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (58): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS (+50 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 102 - "github.ts"
Cohesion: 0.07
Nodes (59): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+51 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.05
Nodes (80): planningOwner(), investigatedRecord(), nativeDeliveryResolved(), NO_RECORD, recoveryRecord(), referInvestigation(), withoutProviderOccurrence(), caseContext() (+72 more)

### Community 104 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (33): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+25 more)

### Community 105 - "dependencies.ts"
Cohesion: 0.15
Nodes (31): deliveryIntakeBlocker(), intakeControls(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites() (+23 more)

### Community 106 - "time-readback.ts"
Cohesion: 0.14
Nodes (21): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+13 more)

### Community 107 - "coordination.ts"
Cohesion: 0.06
Nodes (36): MergeNotifications, savePickup(), dependencyCompletionKey(), DependencyStores, observePrerequisites(), REFUSAL_RETRY_MS, CARD_ACTION, scheduleStoppedCards() (+28 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.24
Nodes (10): { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes(), parseArgs(), path (+2 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.14
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 110 - "common.cjs"
Cohesion: 0.12
Nodes (33): main(), parse(), connections(), fs, main(), path, fs, main() (+25 more)

### Community 111 - "routing.cjs"
Cohesion: 0.17
Nodes (22): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatGithubRef(), fs, githubRefText() (+14 more)

### Community 112 - "queue-repairs.ts"
Cohesion: 0.08
Nodes (41): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+33 more)

### Community 113 - "ServiceHealthPanel.tsx"
Cohesion: 0.10
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+24 more)

### Community 114 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 115 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 117 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (57): AlertContext, observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+49 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, LiveSession (+17 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "ControlStore"
Cohesion: 0.12
Nodes (11): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+3 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.06
Nodes (48): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppOnly, executeAppOnly() (+40 more)

### Community 123 - "assignment-prompt.ts"
Cohesion: 0.14
Nodes (18): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), contextPacket() (+10 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (62): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts(), read() (+54 more)

### Community 126 - "bot-redo/reconcile.ts"
Cohesion: 0.24
Nodes (18): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), BOT_LOGIN, closedWithRedo(), executorActive() (+10 more)

### Community 127 - "intent.ts"
Cohesion: 0.07
Nodes (49): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+41 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (42): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+34 more)

### Community 130 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (21): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 131 - "projects.ts"
Cohesion: 0.06
Nodes (65): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+57 more)

### Community 132 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (70): currentOutbox(), refreshBacklogPromotionOutbox(), recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, removeCandidate(), cleanupRetiredCheckouts(), cleanupDue() (+62 more)

### Community 133 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (34): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), assignmentLookups, sessionReceipt(), labels, toolActivity() (+26 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (31): qualify(), maintenancePolicies(), CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, easternDate() (+23 more)

### Community 139 - "useLiveTiming.ts"
Cohesion: 0.16
Nodes (18): args, build, buildDisplay, confirmed, LiveAnchor, AzureBuild, lastWall, sample() (+10 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "return-to-pickup.ts"
Cohesion: 0.20
Nodes (17): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+9 more)

### Community 142 - "Store"
Cohesion: 0.09
Nodes (50): hasLaneEffect(), readBackLegacyLane(), Route, Execute, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha() (+42 more)

### Community 143 - "Goals.tsx"
Cohesion: 0.08
Nodes (44): TelemetryReport, CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card() (+36 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "draft-provenance.ts"
Cohesion: 0.20
Nodes (18): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+10 more)

### Community 146 - "http/commands.ts"
Cohesion: 0.05
Nodes (58): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+50 more)

### Community 147 - "candidate-sandbox.ts"
Cohesion: 0.35
Nodes (9): assertionReport(), regression(), verifyCandidate(), ancestors(), candidateCheck(), literal(), testArgs(), Tool (+1 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "recover-source-scan.ts"
Cohesion: 0.19
Nodes (16): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, openSourceIssues() (+8 more)

### Community 150 - "ref_node_crypto"
Cohesion: 0.17
Nodes (15): packedConsumerPnpmRepair(), sha256(), discoveryPrompt(), planPrompt(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, ProviderEvidence (+7 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.05
Nodes (107): scratchInstructions(), assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview() (+99 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (70): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+62 more)

### Community 153 - "request.ts"
Cohesion: 0.22
Nodes (18): retirePreparation(), checkboxArgs(), renovateControl(), awaitOutcome(), requeue(), reportStop(), UNAVAILABLE(), waitingDetail() (+10 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (22): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 157 - "features/publication.ts"
Cohesion: 0.22
Nodes (8): assertEnrollable(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), EffectUncertainError, FeatureManifestItem

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+2 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 161 - "shared.ts"
Cohesion: 0.03
Nodes (126): outputs, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, hash (+118 more)

### Community 162 - "model-routes.ts"
Cohesion: 0.15
Nodes (17): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+9 more)

### Community 163 - "CommandFailure"
Cohesion: 0.10
Nodes (23): withHarnessWork(), LOCAL_BINDINGS, CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait (+15 more)

### Community 164 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), readBackTime(), dueUnsent() (+6 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (115): displayBinding(), displayBySubject(), displayFailure(), displayEnabled(), SubjectFixSchema, repairSubject(), authorizeRepair(), Check (+107 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "retire-backlogged.ts"
Cohesion: 0.21
Nodes (13): initialBacklog(), initialManualStart(), NOT_LANDED_SETTLE_MS, settleNotLanded(), needsReconciliation(), pickupLane(), placedSince(), retireBacklogged() (+5 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (39): fs, main(), path, { spawnSync }, hasSymlinkComponent(), substantive(), fieldSpan(), frontmatterProblems() (+31 more)

### Community 172 - "pr-conversation-comment.ts"
Cohesion: 0.20
Nodes (14): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkedBox(), readBackRedo(), Execute, postPrComment() (+6 more)

### Community 173 - "run-accounting.ts"
Cohesion: 0.06
Nodes (55): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+47 more)

### Community 174 - "dependabot-tracker-timeline.ts"
Cohesion: 0.16
Nodes (14): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+6 more)

### Community 175 - "repair-tip.ts"
Cohesion: 0.31
Nodes (12): repairHistory(), check(), commit(), delta(), generated(), Git, maps, pull() (+4 more)

### Community 176 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (88): assessOriginal(), privatePath(), boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit (+80 more)

### Community 177 - "knowledge/routes.ts"
Cohesion: 0.19
Nodes (5): knowledgeActivityPage(), committedNotePage(), BrainReader, CommittedBrain, knowledgeRoute()

### Community 178 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 179 - ".observe"
Cohesion: 0.19
Nodes (9): GitHubMonitor, QuotaGate, afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), Coordination, GitHubBoard (+1 more)

### Community 180 - "http/context.ts"
Cohesion: 0.16
Nodes (7): ITSpecialist, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 181 - "plan-handoff.ts"
Cohesion: 0.14
Nodes (35): assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs(), planBinding(), planningCandidate(), planWorker(), readPlanBinding() (+27 more)

### Community 182 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 183 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 184 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "bot-redo/ledger.ts"
Cohesion: 0.38
Nodes (11): assertAutomationEffects(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+3 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 188 - "proof-comment.ts"
Cohesion: 0.47
Nodes (11): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+3 more)

### Community 189 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 192 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - ".transaction"
Cohesion: 0.06
Nodes (29): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), stopReview(), Clock, OfficeCapacity (+21 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 196 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 199 - "SessionBridge"
Cohesion: 0.20
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 200 - "retire-bot-closed-pr.ts"
Cohesion: 0.36
Nodes (9): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+1 more)

### Community 201 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 202 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 203 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (76): AdmissionOwners, matchingOwner(), resumeRefusalParks(), mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue() (+68 more)

### Community 204 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 205 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 206 - "requeue-returned.ts"
Cohesion: 0.48
Nodes (6): requeueSpentPreflight(), busy(), placedAfterStop(), requeueReturned(), recheckCandidate(), requeueCandidateReview()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "Library.tsx"
Cohesion: 0.07
Nodes (42): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+34 more)

### Community 217 - "sanitize"
Cohesion: 0.08
Nodes (26): channelNoticeAuthorized(), reconcileNoticeConfirmations(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackResultSchema (+18 more)

### Community 218 - "jira-azure/issue-publication.ts"
Cohesion: 0.06
Nodes (58): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+50 more)

### Community 225 - "server/cli.ts"
Cohesion: 0.16
Nodes (8): [cmd,...rawArgs], AppTrialCommandIO, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `reconcileGitHubWrite`, `github-delivery.ts`, `digest`, `trial-proof.ts`, `run-retrospective.ts`, `lesson-selection.ts`, `delivery-retry.ts`, `service-plist.ts`, `.emit`, `conversations/conversations.ts`, `engine.ts`, `EffectIntent`, `learning-packet.ts`, `app-config.ts`, `owned-artifact.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `hasUncertainEffects`, `writer-admission.ts`, `dependency-bots/adopt.ts`, `ref_zod`, `work.ts`, `admit-improvement.ts`, `deploy.ts`, `resume-arrivals.ts`, `knowledge.ts`, `checkedProjectKey`, `repair-activation.ts`, `agents.ts`, `ref_node_sqlite`, `delivery-repairs.ts`, `Ticket`, `jira-reads.ts`, `authorization.ts`, `incidents.ts`, `holdReason`, `requireProof`, `process.ts`, `pilot-delivery.ts`, `read-only-stop.ts`, `project-graphql.ts`, `outbox.ts`, `marker-correction.ts`, `store/effects.ts`, `link-draft-issue.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `it-specialist.ts`, `weekly-rollup.ts`, `features/workflow.ts`, `Offices`, `follow-office.ts`, `hours-history.ts`, `blocker-followups.ts`, `brain-maintenance.ts`, `GitHubDelivery`, `controller-runtime.ts`, `indeterminate`, `OfficeProject`, `MaintenanceRun`, `investigations/ledger.ts`, `qa-case/selection.ts`, `control-store.ts`, `GitHubOperations`, `provider-observation.ts`, `accessibility-sources.ts`, `offices.ts`, `source-review-evidence.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `OfficeSnapshot`, `push-credentials.ts`, `github.ts`, `investigation/wake.ts`, `dependencies.ts`, `time-readback.ts`, `coordination.ts`, `jira-time.ts`, `queue-repairs.ts`, `ServiceHealthPanel.tsx`, `JiraIssuePublisher`, `tracking-issue.ts`, `session-bridge.ts`, `write-boundary.ts`, `assignment-prompt.ts`, `recovery-read-scope.ts`, `bot-redo/reconcile.ts`, `intent.ts`, `sign-in-unpark.ts`, `assignment-poll.ts`, `worker-runtime.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `return-to-pickup.ts`, `it-request.ts`, `draft-provenance.ts`, `http/commands.ts`, `recover-source-scan.ts`, `ref_node_crypto`, `decide-review.ts`, `cms-handoff/capture.ts`, `request.ts`, `features/publication.ts`, `shared.ts`, `CommandFailure`, `unsent-time.ts`, `follow-operations.ts`, `retire-backlogged.ts`, `source-review-boundary.ts`, `pr-conversation-comment.ts`, `run-accounting.ts`, `dependabot-tracker-timeline.ts`, `covered-alert/observe.ts`, `knowledge/routes.ts`, `.observe`, `plan-handoff.ts`, `resume-control.ts`, `bot-redo/ledger.ts`, `time-scope.ts`, `proof-comment.ts`, `scoped-reads.ts`, `source-comparison-packet.ts`, `.transaction`, `SessionBridge`, `github-check-selection.ts`, `requeue-returned.ts`, `sanitize`, `jira-azure/issue-publication.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05962732919254658 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `reconcileGitHubWrite`, `sign-in-unpark.ts`, `assignment-poll.ts`, `github-delivery.ts`, `digest`, `scan.ts`, `officeTime`, `run-retrospective.ts`, `delivery-retry.ts`, `return-to-pickup.ts`, `Store`, `conversations/conversations.ts`, `draft-provenance.ts`, `decide-review.ts`, `decide-review.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `hasUncertainEffects`, `writer-admission.ts`, `dependency-bots/adopt.ts`, `request.ts`, `resume-arrivals.ts`, `knowledge.ts`, `CommandFailure`, `retire-backlogged.ts`, `delivery-repairs.ts`, `authorization.ts`, `incidents.ts`, `holdReason`, `covered-alert/observe.ts`, `pilot-delivery.ts`, `plan-handoff.ts`, `project-graphql.ts`, `outbox.ts`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `proof-comment.ts`, `bot-redo/ledger.ts`, `link-draft-issue.ts`, `park-writes.ts`, `it-specialist.ts`, `.transaction`, `retire-bot-closed-pr.ts`, `github-check-selection.ts`, `GitHubDelivery`, `requeue-returned.ts`, `indeterminate`, `call-scope.ts`, `remove-candidate.ts`, `OfficeSnapshot`, `dependencies.ts`, `coordination.ts`, `queue-repairs.ts`, `tracking-issue.ts`, `recovery-read-scope.ts`, `bot-redo/reconcile.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.09728506787330317 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `digest`, `promotion-pr.ts`, `trial-proof.ts`, `worker-runtime.ts`, `service-plist.ts`, `.emit`, `conversations/conversations.ts`, `it-request.ts`, `learning-packet.ts`, `index.ts`, `linked-pickup.ts`, `shared.ts`, `resume-arrivals.ts`, `follow-operations.ts`, `agents.ts`, `Ticket`, `jira-reads.ts`, `authorization.ts`, `process.ts`, `read-only-stop.ts`, `outbox.ts`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `store/effects.ts`, `scoped-reads.ts`, `repair-session.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `blocker-followups.ts`, `security.ts`, `OfficeProject`, `MaintenanceRun`, `spawn-command.ts`, `investigations/ledger.ts`, `jira-azure/issue-publication.ts`, `provider-observation.ts`, `service-health.ts`, `investigation/wake.ts`, `pnpm-age-violation.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `reconcileGitHubWrite` be split into smaller, more focused modules?**
  _Cohesion score 0.09277389277389278 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06206896551724138 - nodes in this community are weakly interconnected._