# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2073 files · ~949,594 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11585 nodes · 55048 edges · 229 communities (220 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1656 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f3a0d7a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- OrgChart.tsx
- .getEffect
- officeTime
- github-readiness.ts
- EffectIntent
- trial-proof.ts
- scan.ts
- index.tsx
- run-retrospective.ts
- knowledge.ts
- shared.ts
- deploy-plan.ts
- ProjectPolicy
- App.tsx
- assignment-poll.ts
- sanitize
- recover-native.ts
- decide-review.ts
- store/effects.ts
- retrospective-subject.ts
- repair-activation.ts
- investigations/ledger.ts
- security.ts
- handsOff
- http/commands.ts
- display-slack.ts
- currentAssignment
- .transaction
- failed-native-archive.ts
- judge-resumes.ts
- .emit
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- observed.ts
- follow-office.ts
- agents.ts
- ref_node_sqlite
- validate-stage.ts
- ticket-stage-runner.ts
- resume-after-sign-in.ts
- state-parts.ts
- subjectKey
- stopped-record.ts
- ref_node_util
- requireProof
- display-recheck.ts
- Offices
- intake-owner.ts
- digest
- holdReason
- read-only-stop.ts
- write-boundary.ts
- pr-observation-graphql.ts
- request-contract.ts
- verify-retirement.ts
- source-scan-archive.ts
- marker-correction.ts
- lesson-selection.ts
- repair-session.ts
- publish-pr.ts
- DrawerTopic.tsx
- assertDeliveryMayMutate
- trial-pr-edit.ts
- project-bindings-config.ts
- OfficeScene.tsx
- quota-writer-attribution.ts
- Library.tsx
- features.ts
- ControlStore
- github.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- report-evidence.ts
- pre-tool-command-inventory.ts
- board-preflight.ts
- accessibility-sources.ts
- classify-marked-commits.ts
- history-archive.ts
- retire-backlogged.ts
- spawn-command.ts
- Coordinator
- recover-source-scan.ts
- original-git.ts
- timed-statements.ts
- call-scope.ts
- Outbox.tsx
- follow-deploy.ts
- OfficeProject
- worker-runtime.ts
- config.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- remove-candidate.ts
- cost-ledger.ts
- run-accounting.ts
- recorded-gh-command.ts
- Engine
- pr-observation-graphql.ts
- investigation/wake.ts
- workflow-log/assignment.ts
- delivery-task.ts
- observe-github-merges.ts
- rate-limit-samples.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- StageResult
- notifications.ts
- controller-runtime.ts
- redactEvidence
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- RepairAction
- recovery-route.ts
- preparation-readback.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- provider-observation.ts
- .activeClaims
- readBoundedBytesNoFollowSync
- .save
- TicketJob
- projects.ts
- assign-unowned-issue.ts
- incidents.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- readBoundedNoFollowSync
- archive-plan.cjs
- writer-admission.ts
- weekly-rollup.ts
- ref_node_crypto
- outbox.ts
- pnpm-age-violation.ts
- recover.ts
- RecoveryReadEvidence
- useOfficePreferences.ts
- TelemetryPanel.tsx
- ticket-evidence.ts
- decide-review.ts
- ref_zod
- contracts/failed-check-diagnosis.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- dependency-bots/adopt.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- time-ledger.ts
- accept-retrospective.ts
- Store
- routing.ts
- replay.ts
- follow-operations.ts
- reconcile-merges.cjs
- coordination.ts
- assignment-prompt.ts
- poll-timings.ts
- connectWith
- on-merge-sync.cjs
- it-specialist.ts
- cms-source-coverage.ts
- model-routes.ts
- repair-tip.ts
- HistoryRefusal
- checkedProjectKey
- goal-reviews.ts
- proof-comment.ts
- rejected-draft-push.ts
- work.ts
- cto-collector.ts
- candidate-workspace.ts
- telemetry/report.ts
- validate_pr_body.cjs
- Role
- time-scope.ts
- release-marker-policy.ts
- claude-session-context.ts
- detail-html.cjs
- ServiceHealthChecks
- daily-cto.ts
- serve-graph.cjs
- scheduler.ts
- DeploymentFence
- recovery-ledger.ts
- validate_wiki_pr_body.cjs
- unit-test-scope.mjs
- session-coverage.ts
- session-snapshot-cleanup.ts
- restoreInPlace
- candidate-sandbox.ts
- daily-goal-coverage.ts
- merge.ts
- it-report.ts
- goals.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- hours-approval.ts
- Ticket
- transition-readback.ts
- server/cli.ts
- harnessDelivers
- pilot-delivery.ts
- ITFollowUp
- incident-command.ts
- npm-proof.ts
- review-advisories.ts
- assignment-poll-interval.ts
- ref_node_path
- linked-pickup.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 810 edges
2. `TicketJob` - 457 edges
3. `digest()` - 403 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 246 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 190 edges
8. `workKey()` - 179 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 155 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`

## Communities (229 total, 9 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (57): currentOutbox(), BacklogPromotionAction, WriterReads, currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory() (+49 more)

### Community 1 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+24 more)

### Community 2 - ".getEffect"
Cohesion: 0.04
Nodes (140): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, MOVABLE, resolveLane() (+132 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (125): summary, clockOptions, day, Instant, milliseconds, minutes, OFFICE_TIME_ZONE, officeDate() (+117 more)

### Community 4 - "github-readiness.ts"
Cohesion: 0.06
Nodes (91): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), assessDeliveryEligibility(), deliveryHumanHeld(), subjectEffects() (+83 more)

### Community 5 - "EffectIntent"
Cohesion: 0.05
Nodes (128): runHarnessStage(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), acceptedConflictUpdate(), Binding, Content (+120 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.08
Nodes (55): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+47 more)

### Community 7 - "scan.ts"
Cohesion: 0.05
Nodes (90): checkProvenance(), carry(), RequestContext, Source, Checks, ChecksForHead, labels, Observation (+82 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (95): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+87 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (100): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning() (+92 more)

### Community 10 - "knowledge.ts"
Cohesion: 0.08
Nodes (36): learningMetrics(), learningSignals(), LookupJournal, recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation() (+28 more)

### Community 11 - "shared.ts"
Cohesion: 0.05
Nodes (99): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard() (+91 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (41): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), BUILD_ENV, buildRelease() (+33 more)

### Community 13 - "ProjectPolicy"
Cohesion: 0.19
Nodes (12): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+4 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (70): SendMessage, activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction (+62 more)

### Community 15 - "assignment-poll.ts"
Cohesion: 0.11
Nodes (24): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), dashboardBindings, withGitHubSource(), MISSING_INTAKE (+16 more)

### Community 16 - "sanitize"
Cohesion: 0.05
Nodes (57): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+49 more)

### Community 17 - "recover-native.ts"
Cohesion: 0.10
Nodes (31): acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp(), completion, digest (+23 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (108): writerOutbox(), jiraQueueProgress(), nextStage(), DailyCTOSummary, deliveryRoles, JiraQueueProgress, TicketProgress, WorkFailure (+100 more)

### Community 19 - "store/effects.ts"
Cohesion: 0.05
Nodes (61): featureById(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+53 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (47): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+39 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (77): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+69 more)

### Community 22 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (60): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+52 more)

### Community 23 - "security.ts"
Cohesion: 0.04
Nodes (79): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+71 more)

### Community 24 - "handsOff"
Cohesion: 0.10
Nodes (52): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+44 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.12
Nodes (28): configureNotices(), noticeState(), retryRecipientLookup(), admitPublisherRecovery(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, commit (+20 more)

### Community 26 - "display-slack.ts"
Cohesion: 0.20
Nodes (12): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+4 more)

### Community 27 - "currentAssignment"
Cohesion: 0.04
Nodes (106): ref(), unsettledFor(), read(), recoverSuccessorPublication(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job (+98 more)

### Community 28 - ".transaction"
Cohesion: 0.07
Nodes (30): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), recoverFeatures(), observeHelperGroups() (+22 more)

### Community 29 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (41): nativeRecoveryAuthority(), projectById(), readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent (+33 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (45): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+37 more)

### Community 31 - ".emit"
Cohesion: 0.04
Nodes (96): cleanupDeliveryScratch(), resumeLinkedDelivery(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+88 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (54): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+46 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (57): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, append() (+49 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (62): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+54 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (66): discoveredAuthor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches() (+58 more)

### Community 36 - "observed.ts"
Cohesion: 0.05
Nodes (82): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), lessonInProject(), decideOfficeProposal(), mirrorOfficeKnowledge() (+74 more)

### Community 37 - "follow-office.ts"
Cohesion: 0.06
Nodes (58): ledger, ObservedIncident, Owners, RecoveryTarget, checkpoint(), exists(), observerCommand(), ObserverIO (+50 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (69): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+61 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+51 more)

### Community 40 - "validate-stage.ts"
Cohesion: 0.19
Nodes (15): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+7 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (54): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+46 more)

### Community 42 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.08
Nodes (39): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+31 more)

### Community 44 - "subjectKey"
Cohesion: 0.09
Nodes (42): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+34 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+55 more)

### Community 46 - "ref_node_util"
Cohesion: 0.04
Nodes (128): ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), closeoutReceipt(), quotaProposal(), effectId, input, sha256 (+120 more)

### Community 47 - "requireProof"
Cohesion: 0.09
Nodes (63): operatorRollbackCredential(), OPERATOR_LOGIN, currentWriteCredential(), withWriteCredential(), OFFICE_REPOSITORY, branchQuality(), Candidate, completedJobs() (+55 more)

### Community 48 - "display-recheck.ts"
Cohesion: 0.07
Nodes (67): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+59 more)

### Community 49 - "Offices"
Cohesion: 0.12
Nodes (7): GitHubCalls, connectInitiative(), CommittedBrain, hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "intake-owner.ts"
Cohesion: 0.30
Nodes (9): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup() (+1 more)

### Community 51 - "digest"
Cohesion: 0.05
Nodes (79): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota() (+71 more)

### Community 52 - "holdReason"
Cohesion: 0.07
Nodes (74): removeAdoptedClone(), withoutReviewAdvisories(), resumeParked(), hasUncertainEffects(), resumeReviewedMerge(), queueAttestedMetadataReview(), finishVerifiedCloseout(), reconcileCloseout() (+66 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (31): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+23 more)

### Community 54 - "write-boundary.ts"
Cohesion: 0.04
Nodes (81): GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppOnly (+73 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "request-contract.ts"
Cohesion: 0.24
Nodes (11): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+3 more)

### Community 57 - "verify-retirement.ts"
Cohesion: 0.27
Nodes (14): matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers(), fixedHandoffObservation() (+6 more)

### Community 58 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.07
Nodes (66): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+58 more)

### Community 60 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (53): knowledgeChatPrompt(), chatRecords(), confirmedBy(), LessonBrainAudit, LessonBrainOverlap, lessonRank(), priority(), normal() (+45 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (43): accountHeld(), reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability() (+35 more)

### Community 62 - "publish-pr.ts"
Cohesion: 0.07
Nodes (54): CARD_STATUS_QUERY, AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), harnessStageResult(), receipt() (+46 more)

### Community 63 - "DrawerTopic.tsx"
Cohesion: 0.12
Nodes (30): createConversationDrafts(), BrainDrawer(), goalKey(), GoalList(), card(), reviewExcerpt(), DrawerHeading(), DrawerNavigation (+22 more)

### Community 64 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (101): laneName(), movableLane(), moveLane(), requireDeliveryAuthority(), assertDeliveryMayMutate(), assertMayMutate(), admittedOwners(), advanceMetadataPark() (+93 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (79): CommentReceipt, ProofComment, PIN_COURIER_PR_QUERY, botEditor(), comparePatchHistory(), matchesPatchTarget(), QualifyEntry, bindEditPacket() (+71 more)

### Community 66 - "project-bindings-config.ts"
Cohesion: 0.11
Nodes (38): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+30 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "quota-writer-attribution.ts"
Cohesion: 0.13
Nodes (26): files(), invalid(), priorSessions(), rollouts(), attributedThread(), add(), CodexRequest, CodexTokens (+18 more)

### Community 69 - "Library.tsx"
Cohesion: 0.09
Nodes (38): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace() (+30 more)

### Community 70 - "features.ts"
Cohesion: 0.05
Nodes (84): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+76 more)

### Community 71 - "ControlStore"
Cohesion: 0.17
Nodes (6): DailyCTO, EvidenceRequestConflict, Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 72 - "github.ts"
Cohesion: 0.08
Nodes (32): withGitHubOperation(), GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, closingDirectives() (+24 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.16
Nodes (29): Finding, spentHours(), ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+21 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (82): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+74 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 76 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 77 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 78 - "board-preflight.ts"
Cohesion: 0.09
Nodes (65): hasOrdinaryLaneWrite(), laneEffectKey(), guardBoardMerge(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt() (+57 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (21): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+13 more)

### Community 80 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 81 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 82 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (35): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+27 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.08
Nodes (36): NOTIFY_HELPER, BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure() (+28 more)

### Community 84 - "Coordinator"
Cohesion: 0.07
Nodes (18): savePickup(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest(), coordination() (+10 more)

### Community 85 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (25): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+17 more)

### Community 86 - "original-git.ts"
Cohesion: 0.13
Nodes (40): StageContext, Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation (+32 more)

### Community 87 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.07
Nodes (51): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+43 more)

### Community 89 - "Outbox.tsx"
Cohesion: 0.07
Nodes (38): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), send(), ConversationDraft, handoffStatusLabel (+30 more)

### Community 90 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (51): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), readActiveRelease(), checkRepairTarget(), health (+43 more)

### Community 91 - "OfficeProject"
Cohesion: 0.08
Nodes (42): IntakeView, githubPRDescription(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+34 more)

### Community 92 - "worker-runtime.ts"
Cohesion: 0.10
Nodes (23): candidateWorkspaceEnvironment(), sessionReceipt(), labels, toolActivity(), workerActivity(), boundCodexResult(), claudeArguments(), claudeDiscussionArguments() (+15 more)

### Community 93 - "config.ts"
Cohesion: 0.08
Nodes (91): automaticPickupStatus(), commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+83 more)

### Community 94 - "service-health.ts"
Cohesion: 0.16
Nodes (17): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, claudeSignedOut(), claudeStatus() (+9 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (76): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding() (+68 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "remove-candidate.ts"
Cohesion: 0.21
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.06
Nodes (52): BoundedRead, done(), readBoundedNoFollow(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome(), HELPER_STDOUT_MAX_BYTES (+44 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "Engine"
Cohesion: 0.08
Nodes (4): FeatureWorkflow, ResumeProject, Engine, OfficeEntry

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), failPRInventory() (+44 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.06
Nodes (78): draftStoppedByInvestigation(), PlanningOwner, referInvestigation(), withoutProviderOccurrence(), caseContext(), turnHistory(), investigationOwner, investigationStage (+70 more)

### Community 104 - "workflow-log/assignment.ts"
Cohesion: 0.07
Nodes (49): auditGhOptions, supportedGh, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), recoverMergeCI(), firstDiagnosticAssignment() (+41 more)

### Community 105 - "delivery-task.ts"
Cohesion: 0.20
Nodes (13): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+5 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "rate-limit-samples.ts"
Cohesion: 0.14
Nodes (9): AppPrincipals, credentialOptions(), iso(), of(), RateLimitSamples, Reading, reading(), Sample (+1 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (53): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+45 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "StageResult"
Cohesion: 0.12
Nodes (23): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+15 more)

### Community 113 - "notifications.ts"
Cohesion: 0.09
Nodes (30): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+22 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (28): StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController(), DEFAULT_TIMINGS (+20 more)

### Community 115 - "redactEvidence"
Cohesion: 0.08
Nodes (39): sourceVersions(), invalidateDismissals(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted() (+31 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (47): coveredAuthority(), assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject(), pinHistory(), readFixedAlert(), targetOid() (+39 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "RepairAction"
Cohesion: 0.13
Nodes (7): TrialProvider, FollowIO, followRepair(), RepairAction, RepairTransport, Request, EffectReadback

### Community 122 - "recovery-route.ts"
Cohesion: 0.10
Nodes (36): planningRejection(), competingPlanWork(), inspectRejectedPlan(), planningAction(), planningOwner(), actions, advanceRecovery(), Commit (+28 more)

### Community 123 - "preparation-readback.ts"
Cohesion: 0.12
Nodes (31): assertPostConflictOwnership(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation(), bindPreparationBoardOrigins(), claimSchema, eventSchema (+23 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (38): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+30 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 127 - ".activeClaims"
Cohesion: 0.06
Nodes (52): needsReconciliation(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+44 more)

### Community 128 - "readBoundedBytesNoFollowSync"
Cohesion: 0.06
Nodes (61): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+53 more)

### Community 129 - ".save"
Cohesion: 0.11
Nodes (37): resolveBlockedTransition(), jiraCollection(), findComment(), LiveIssue, readIssue(), readIssues(), jira(), commentDecision() (+29 more)

### Community 130 - "TicketJob"
Cohesion: 0.03
Nodes (145): ProjectProgress, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance(), resumeProviderReviews(), dispatchLeadAssessment() (+137 more)

### Community 131 - "projects.ts"
Cohesion: 0.06
Nodes (66): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+58 more)

### Community 132 - "assign-unowned-issue.ts"
Cohesion: 0.16
Nodes (22): boundDashboard(), dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+14 more)

### Community 133 - "incidents.ts"
Cohesion: 0.04
Nodes (114): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), finding(), readback, Source (+106 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (69): maintenancePolicies(), captureMaintenanceStep(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), BrainStatusSchema (+61 more)

### Community 139 - "readBoundedNoFollowSync"
Cohesion: 0.24
Nodes (15): unassigned(), readBoundedNoFollowSync(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "writer-admission.ts"
Cohesion: 0.17
Nodes (28): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), stop() (+20 more)

### Community 142 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (23): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+15 more)

### Community 143 - "ref_node_crypto"
Cohesion: 0.14
Nodes (14): packedConsumerPnpmRepair(), sha256(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+6 more)

### Community 144 - "outbox.ts"
Cohesion: 0.09
Nodes (55): githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), priorConversationResolution() (+47 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "recover.ts"
Cohesion: 0.18
Nodes (15): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+7 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (41): args, build, buildDisplay, confirmed, TelemetryReport, TelemetryRow, TelemetrySync, LiveAnchor (+33 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (32): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+24 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.05
Nodes (113): reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), stopReason(), byteDigest(), pathWithin(), readReviewBytes() (+105 more)

### Community 152 - "ref_zod"
Cohesion: 0.06
Nodes (58): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+50 more)

### Community 153 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "dependency-bots/adopt.ts"
Cohesion: 0.08
Nodes (47): readBackOrThrow(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+39 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "time-ledger.ts"
Cohesion: 0.14
Nodes (21): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Ledger, Read, syncing, TimeLedger (+13 more)

### Community 161 - "accept-retrospective.ts"
Cohesion: 0.17
Nodes (20): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+12 more)

### Community 162 - "Store"
Cohesion: 0.03
Nodes (58): [id, job, ...extra], project, accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), interruptAdoptions() (+50 more)

### Community 163 - "routing.ts"
Cohesion: 0.11
Nodes (24): LOCAL_BINDINGS, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+16 more)

### Community 164 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (115): displayEnabled(), parseUniqueJson(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge (+107 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "coordination.ts"
Cohesion: 0.09
Nodes (43): MergeNotifications, reconcileNoticeConfirmations(), prepareWriterAdmission(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites() (+35 more)

### Community 168 - "assignment-prompt.ts"
Cohesion: 0.14
Nodes (18): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), contextPacket() (+10 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "it-specialist.ts"
Cohesion: 0.20
Nodes (12): heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays (+4 more)

### Community 173 - "cms-source-coverage.ts"
Cohesion: 0.16
Nodes (17): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), canonicalObservationTime(), cmsSourceCoverageView() (+9 more)

### Community 174 - "model-routes.ts"
Cohesion: 0.15
Nodes (16): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+8 more)

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "HistoryRefusal"
Cohesion: 0.08
Nodes (43): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+35 more)

### Community 177 - "checkedProjectKey"
Cohesion: 0.06
Nodes (63): knowledgeActivity(), knowledgeActivityPage(), attemptedFiling(), AssignmentHints, assignmentQuery(), common, problems, products (+55 more)

### Community 178 - "goal-reviews.ts"
Cohesion: 0.20
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+8 more)

### Community 179 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 180 - "rejected-draft-push.ts"
Cohesion: 0.16
Nodes (16): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+8 more)

### Community 181 - "work.ts"
Cohesion: 0.12
Nodes (21): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+13 more)

### Community 182 - "cto-collector.ts"
Cohesion: 0.26
Nodes (14): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+6 more)

### Community 183 - "candidate-workspace.ts"
Cohesion: 0.18
Nodes (18): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), candidateWorkspace() (+10 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+81 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "ServiceHealthChecks"
Cohesion: 0.20
Nodes (8): listenerHealth(), providers, ProviderStatusChecks, summary, ServiceHealthChecks, IDLE_POLL_INTERVAL_MS, POLL_INTERVAL_MS, ServiceHealth

### Community 192 - "daily-cto.ts"
Cohesion: 0.21
Nodes (9): evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, SeenReports, WAITING (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 196 - "recovery-ledger.ts"
Cohesion: 0.31
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 199 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 203 - "daily-goal-coverage.ts"
Cohesion: 0.25
Nodes (7): dailyGoalCoverage(), repeats(), DailyCTOBriefing, DailyCTOResult, GoalEvidenceRequest, GoalProgress, GoalStatus

### Community 204 - "merge.ts"
Cohesion: 0.36
Nodes (6): inheritedOverrides, inspectionEnv, inspectionOverrides(), Selection, wikiMergeTree(), wikiOnly()

### Community 205 - "it-report.ts"
Cohesion: 0.54
Nodes (5): followUpPicture(), publishITReport(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps()

### Community 206 - "goals.ts"
Cohesion: 0.39
Nodes (5): GoalInput, saveGoal(), queueGoalNotice(), resolveProjectLabel(), ProjectGoal

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.05
Nodes (66): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+58 more)

### Community 216 - "hours-approval.ts"
Cohesion: 0.25
Nodes (7): approval, binding, commit, entry, hash, HoursReport, hoursReports

### Community 217 - "Ticket"
Cohesion: 0.04
Nodes (84): carriedNotRepeated(), changeScopeNote(), Scoped, intakeMembership(), movedHeadNote(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraReconcilePrompt() (+76 more)

### Community 218 - "transition-readback.ts"
Cohesion: 0.10
Nodes (32): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+24 more)

### Community 220 - "harnessDelivers"
Cohesion: 0.04
Nodes (102): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+94 more)

### Community 221 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (43): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+35 more)

### Community 222 - "ITFollowUp"
Cohesion: 0.48
Nodes (5): OwnerStepItem, ownerStepItems(), signIn(), OwnerSteps, ITFollowUp

### Community 223 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 224 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 225 - "review-advisories.ts"
Cohesion: 0.53
Nodes (5): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed

### Community 226 - "assignment-poll-interval.ts"
Cohesion: 0.19
Nodes (13): BACKLOG_PROMOTION, promotionBase(), promotionEffects(), BOTS, settledTrackerLink(), trackerAdoption(), TrackerStore, idleForPolling() (+5 more)

### Community 228 - "ref_node_path"
Cohesion: 0.04
Nodes (61): project, [projectId, jobId, ...extra], qualify(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+53 more)

### Community 232 - "linked-pickup.ts"
Cohesion: 0.11
Nodes (33): appendPage(), boundQuery, closesByDirective(), ClosingIssuePull, closingIssues(), publicationClosingQuery, DEPENDABOT, knownDependabotTracker() (+25 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `.getEffect`, `github-readiness.ts`, `EffectIntent`, `trial-proof.ts`, `run-retrospective.ts`, `knowledge.ts`, `shared.ts`, `assignment-poll.ts`, `sanitize`, `recover-native.ts`, `decide-review.ts`, `store/effects.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `investigations/ledger.ts`, `security.ts`, `handsOff`, `http/commands.ts`, `display-slack.ts`, `currentAssignment`, `.transaction`, `failed-native-archive.ts`, `judge-resumes.ts`, `.emit`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `observed.ts`, `follow-office.ts`, `agents.ts`, `ref_node_sqlite`, `validate-stage.ts`, `ticket-stage-runner.ts`, `resume-after-sign-in.ts`, `state-parts.ts`, `stopped-record.ts`, `ref_node_util`, `requireProof`, `display-recheck.ts`, `Offices`, `intake-owner.ts`, `digest`, `holdReason`, `read-only-stop.ts`, `write-boundary.ts`, `request-contract.ts`, `verify-retirement.ts`, `marker-correction.ts`, `lesson-selection.ts`, `publish-pr.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `project-bindings-config.ts`, `features.ts`, `github.ts`, `hours-history.ts`, `blocker-followups.ts`, `board-preflight.ts`, `accessibility-sources.ts`, `classify-marked-commits.ts`, `retire-backlogged.ts`, `spawn-command.ts`, `recover-source-scan.ts`, `original-git.ts`, `OfficeProject`, `worker-runtime.ts`, `config.ts`, `source-review-evidence.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `run-accounting.ts`, `Engine`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `workflow-log/assignment.ts`, `delivery-task.ts`, `observe-github-merges.ts`, `jira-time.ts`, `StageResult`, `notifications.ts`, `controller-runtime.ts`, `redactEvidence`, `covered-alert/observe.ts`, `session-bridge.ts`, `recovery-route.ts`, `preparation-readback.ts`, `provider-observation.ts`, `.activeClaims`, `readBoundedBytesNoFollowSync`, `.save`, `TicketJob`, `assign-unowned-issue.ts`, `incidents.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `readBoundedNoFollowSync`, `writer-admission.ts`, `weekly-rollup.ts`, `ref_node_crypto`, `outbox.ts`, `recover.ts`, `ticket-evidence.ts`, `decide-review.ts`, `ref_zod`, `dependency-bots/adopt.ts`, `time-ledger.ts`, `accept-retrospective.ts`, `routing.ts`, `follow-operations.ts`, `coordination.ts`, `assignment-prompt.ts`, `it-specialist.ts`, `checkedProjectKey`, `goal-reviews.ts`, `proof-comment.ts`, `rejected-draft-push.ts`, `Role`, `time-scope.ts`, `scheduler.ts`, `goals.ts`, `Ticket`, `transition-readback.ts`, `harnessDelivers`, `pilot-delivery.ts`, `review-advisories.ts`, `assignment-poll-interval.ts`, `ref_node_path`, `linked-pickup.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06436487638533675 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `readBoundedBytesNoFollowSync`, `scheduled-work.ts`, `.getEffect`, `officeTime`, `github-readiness.ts`, `EffectIntent`, `scan.ts`, `run-retrospective.ts`, `maintenance/maintenance.ts`, `shared.ts`, `writer-admission.ts`, `App.tsx`, `outbox.ts`, `recover.ts`, `decide-review.ts`, `retrospective-subject.ts`, `decide-review.ts`, `handsOff`, `contracts/failed-check-diagnosis.ts`, `currentAssignment`, `dependency-bots/adopt.ts`, `.emit`, `resume-arrivals.ts`, `Store`, `routing.ts`, `coordination.ts`, `validate-stage.ts`, `ticket-stage-runner.ts`, `it-specialist.ts`, `stopped-record.ts`, `ref_node_util`, `digest`, `holdReason`, `proof-comment.ts`, `rejected-draft-push.ts`, `cto-collector.ts`, `verify-retirement.ts`, `Role`, `marker-correction.ts`, `publish-pr.ts`, `assertDeliveryMayMutate`, `scheduler.ts`, `merge.ts`, `board-preflight.ts`, `retire-backlogged.ts`, `original-git.ts`, `call-scope.ts`, `Ticket`, `harnessDelivers`, `pilot-delivery.ts`, `remove-candidate.ts`, `review-advisories.ts`, `assignment-poll-interval.ts`, `ref_node_path`, `investigation/wake.ts`, `linked-pickup.ts`, `delivery-task.ts`, `observe-github-merges.ts`, `workflow-log/assignment.ts`, `StageResult`, `covered-alert/observe.ts`, `recovery-route.ts`, `preparation-readback.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `OrgChart.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12179487179487179 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `.getEffect`, `github-readiness.ts`, `trial-proof.ts`, `shared.ts`, `deploy-plan.ts`, `recover-native.ts`, `store/effects.ts`, `security.ts`, `http/commands.ts`, `.transaction`, `failed-native-archive.ts`, `.emit`, `deploy.ts`, `admit-improvement.ts`, `observed.ts`, `follow-office.ts`, `agents.ts`, `ref_node_sqlite`, `validate-stage.ts`, `ticket-stage-runner.ts`, `requireProof`, `display-recheck.ts`, `digest`, `holdReason`, `write-boundary.ts`, `source-scan-archive.ts`, `marker-correction.ts`, `repair-session.ts`, `publish-pr.ts`, `project-bindings-config.ts`, `features.ts`, `github.ts`, `hours-history.ts`, `blocker-followups.ts`, `pre-tool-command-inventory.ts`, `accessibility-sources.ts`, `retire-backlogged.ts`, `recover-source-scan.ts`, `original-git.ts`, `follow-deploy.ts`, `OfficeProject`, `worker-runtime.ts`, `service-health.ts`, `source-review-evidence.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `investigation/wake.ts`, `rate-limit-samples.ts`, `jira-time.ts`, `StageResult`, `notifications.ts`, `controller-runtime.ts`, `redactEvidence`, `session-bridge.ts`, `provider-observation.ts`, `.activeClaims`, `TicketJob`, `incidents.ts`, `maintenance/maintenance.ts`, `ref_node_crypto`, `ticket-evidence.ts`, `ref_zod`, `time-ledger.ts`, `routing.ts`, `follow-operations.ts`, `coordination.ts`, `connectWith`, `repair-tip.ts`, `checkedProjectKey`, `rejected-draft-push.ts`, `candidate-workspace.ts`, `Role`, `ServiceHealthChecks`, `candidate-sandbox.ts`, `transition-readback.ts`, `harnessDelivers`, `pilot-delivery.ts`, `ref_node_path`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.044045770800989016 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.059044551798174985 - nodes in this community are weakly interconnected._