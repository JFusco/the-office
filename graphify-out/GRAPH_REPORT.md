# Graph Report - the-office  (2026-12-20)

## Corpus Check
- 1971 files · ~892,972 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10858 nodes · 51431 edges · 220 communities (208 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1499 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b78731e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- delivery-authority.ts
- officeTime
- request.ts
- publish-metadata.ts
- Coordinator
- TicketJob
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- knowledge.ts
- MapView.tsx
- jira-stage.ts
- App.tsx
- Library.tsx
- checkedProjectKey
- work.ts
- decide-review.ts
- jira-azure/issue-publication.ts
- retrospective-subject.ts
- app-config.ts
- blocker-followups.ts
- GitHubDelivery
- .getEffect
- .emit
- readable-jira-comment.ts
- github-delivery.ts
- Engine
- knowledge-snapshot.ts
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- admit-improvement.ts
- observed.ts
- ref_node_path
- agents.ts
- ref_node_sqlite
- server/cli.ts
- ticket-stage-runner.ts
- dependencies.ts
- state-parts.ts
- marker-correction.ts
- incidents.ts
- assignment-poll.ts
- metadata-admission.ts
- deploy-command.ts
- Offices
- holdReason
- stopped-record.ts
- it-specialist.ts
- Outbox.tsx
- installation-token.ts
- pr-observation-graphql.ts
- offices.ts
- ticket-evidence.ts
- failed-native-archive.ts
- github-readiness.ts
- metadata-context.ts
- sanitize
- checkpoint-completion.ts
- link-draft-issue.ts
- matchingOwner
- trial-comment.ts
- jiraBinding
- OfficeScene.tsx
- .transaction
- ITDeskBlockers.tsx
- process.ts
- jira-to-do.ts
- Ticket
- hours-history.ts
- .constructor
- security.ts
- qa/assignment.ts
- pre-tool-vendor-readback.ts
- activeEffectId
- DrawerTopic.tsx
- attested-description-history.ts
- MaintenanceRun
- github.ts
- route-activation.ts
- control-store.ts
- delivery-retry.ts
- original-git.ts
- move-aside.ts
- source-scan-archive.ts
- close-office-improvement.ts
- indeterminate
- poll-timings.ts
- write-boundary.ts
- scheduled-captures.ts
- service-health.ts
- accessibility-sources.ts
- QuestionStepper.tsx
- publish-pr.ts
- time-scope.ts
- run-accounting.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- queue-repairs.ts
- RecoveryReadEvidence
- common.cjs
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- store-fingerprint.ts
- recovery-read-scope.ts
- original-cache.ts
- action-facts.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- assignment-prompt.ts
- owned-artifact.ts
- investigations/ledger.ts
- publish-refresh.cjs
- resume-after-sign-in.ts
- github-workflows.ts
- landed-fix.ts
- transport.ts
- continue-unsealed-qa.ts
- release-marker-stop.ts
- projects.ts
- display-check.ts
- coordination.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- requests.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- OfficeProject
- retired-links.cjs
- telemetry.ts
- outbox.ts
- readiness/failed-check-diagnosis.ts
- digest
- enrollment-gate.ts
- preferences-store.ts
- TelemetryPanel.tsx
- vendor-issue-operator.ts
- provider-email.ts
- cms-handoff/capture.ts
- metadata-park-words.ts
- trial-packet.ts
- session-scope.ts
- recorded-gh-command.ts
- pr-metadata.ts
- unit-test-scope.mjs
- claude-session-inventory.ts
- scan
- source-comparison-packet.ts
- proof-comment-qualification.ts
- currentAssignment
- windowFor
- conversations/conversations.ts
- reconcile-merges.cjs
- QuestionNotifications
- effect.ts
- incident-command.ts
- save-report.ts
- on-merge-sync.cjs
- session-snapshot-cleanup.ts
- ref_zod
- scheduled
- scan.ts
- decide-review.ts
- goal-reviews.ts
- spawn-command.ts
- audit.ts
- incidents/routes.ts
- ControlStore
- trial-pr-edit.ts
- deploy-plan.ts
- delivery-task.ts
- validate_pr_body.cjs
- Role
- packed-consumer-pnpm.ts
- release-marker-policy.ts
- save-review-briefing.ts
- detail-html.cjs
- compare-handoffs.ts
- serve-graph.cjs
- scheduler.ts
- index.ts
- redact-evidence.ts
- validate_wiki_pr_body.cjs
- DeploymentFence
- intent.ts
- restoreInPlace
- continue-ownership-read.ts
- command-registry.ts
- daily-cto.ts
- shared.ts
- qa-plan-retry.ts
- slack-supersession.ts
- salvage-worktree.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- write-credential-scope.ts
- leadership.ts
- install-service.mjs
- jira-attempts.ts
- draft-provenance.ts
- SessionBridge
- reuse-quality.mjs
- InFlightOperations

## God Nodes (most connected - your core abstractions)
1. `Store` - 771 edges
2. `TicketJob` - 460 edges
3. `digest()` - 396 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 215 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 165 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (220 total, 12 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), stoppedDeliveryTitle(), vendorReadbackConversationHistory() (+42 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 2 - "delivery-authority.ts"
Cohesion: 0.04
Nodes (111): assessmentDomain, hash, payload, row, coveredAuthority(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareHistoryTarget() (+103 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (126): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+118 more)

### Community 4 - "request.ts"
Cohesion: 0.08
Nodes (66): accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, observeFailedMergeChecks(), AdoptionBinding, observeAutomationConflict(), assertAutomationEffects() (+58 more)

### Community 5 - "publish-metadata.ts"
Cohesion: 0.16
Nodes (32): CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush() (+24 more)

### Community 6 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 7 - "TicketJob"
Cohesion: 0.09
Nodes (54): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, originalWriterPull(), protectedAlertOriginal() (+46 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (101): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), authors, FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery() (+93 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+95 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.06
Nodes (45): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+37 more)

### Community 11 - "knowledge.ts"
Cohesion: 0.09
Nodes (39): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), learningMetrics(), learningSignals() (+31 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.05
Nodes (66): KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+58 more)

### Community 13 - "jira-stage.ts"
Cohesion: 0.04
Nodes (89): nextAttemptAt(), classifyStop(), intakeEnumeration(), intakeMembership(), movedHeadNote(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraReconcilePrompt() (+81 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (64): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction (+56 more)

### Community 15 - "Library.tsx"
Cohesion: 0.08
Nodes (41): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+33 more)

### Community 16 - "checkedProjectKey"
Cohesion: 0.06
Nodes (73): assessLessonGap(), assessment, sentence, attemptedFiling(), guidanceExcerpt(), checkExistingWork(), coverageHead(), read() (+65 more)

### Community 17 - "work.ts"
Cohesion: 0.06
Nodes (48): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+40 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (93): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+85 more)

### Community 19 - "jira-azure/issue-publication.ts"
Cohesion: 0.07
Nodes (29): assertEnrollable(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), GitHubIssuePublisher (+21 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.10
Nodes (36): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), DemandSection, withDemand() (+28 more)

### Community 21 - "app-config.ts"
Cohesion: 0.10
Nodes (31): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+23 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (50): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+42 more)

### Community 23 - "GitHubDelivery"
Cohesion: 0.07
Nodes (51): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), identity, input, publishedConflict() (+43 more)

### Community 24 - ".getEffect"
Cohesion: 0.06
Nodes (100): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+92 more)

### Community 25 - ".emit"
Cohesion: 0.04
Nodes (67): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+59 more)

### Community 26 - "readable-jira-comment.ts"
Cohesion: 0.13
Nodes (24): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+16 more)

### Community 27 - "github-delivery.ts"
Cohesion: 0.03
Nodes (150): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), assertNoModelFallback(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+142 more)

### Community 29 - "knowledge-snapshot.ts"
Cohesion: 0.05
Nodes (65): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+57 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (41): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered, COVERING (+33 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (38): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+30 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (56): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+48 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (71): Body, DeploymentFenceState, fenceTokenDigest(), absentAdmission(), AdmissionSnapshot, compareAdmissions(), abandon(), advance() (+63 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.09
Nodes (75): releaseFunds(), writerRecoveryView(), ReleasedBy, writerReleaseEvidence(), DeliveryAuthorityInput, admissible(), cachedConflict(), OWN_RECONCILIATION (+67 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (65): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+57 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (96): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+88 more)

### Community 37 - "ref_node_path"
Cohesion: 0.04
Nodes (161): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessOriginal(), privatePath(), readOriginalWriter() (+153 more)

### Community 38 - "agents.ts"
Cohesion: 0.05
Nodes (56): ctoChatPrompt(), itChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+48 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+58 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+63 more)

### Community 42 - "dependencies.ts"
Cohesion: 0.07
Nodes (45): initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), candidateDirectoryIdentity(), CandidateRemoval (+37 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 44 - "marker-correction.ts"
Cohesion: 0.09
Nodes (36): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+28 more)

### Community 45 - "incidents.ts"
Cohesion: 0.10
Nodes (39): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+31 more)

### Community 46 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (53): cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), assertMayMutate(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+45 more)

### Community 47 - "metadata-admission.ts"
Cohesion: 0.14
Nodes (29): assertParkDecision(), assertMetadataRecheckCardsCurrent(), recoverMetadataPark(), assertDescriptionScope(), reviewedDescription(), acceptedConflictUpdate(), isAttestedMetadataFinding(), conflictMetadataAdvisories() (+21 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.06
Nodes (66): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, readControllerPin() (+58 more)

### Community 49 - "Offices"
Cohesion: 0.15
Nodes (7): hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, Offices

### Community 50 - "holdReason"
Cohesion: 0.05
Nodes (102): deliveryIntakeBlocker(), idle(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+94 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.06
Nodes (79): capabilityBlockedReviews(), latestReviews(), WriterEvidence, attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), expectedWait() (+71 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.09
Nodes (34): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext (+26 more)

### Community 53 - "Outbox.tsx"
Cohesion: 0.05
Nodes (62): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+54 more)

### Community 54 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "offices.ts"
Cohesion: 0.09
Nodes (66): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), planningContext(), reserveReplacement() (+58 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+20 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (52): nativeRecoveryAuthority(), dailyCheckpointRoute(), Project, file, project, root, projectById(), checkFailedNative() (+44 more)

### Community 59 - "github-readiness.ts"
Cohesion: 0.03
Nodes (118): queueMergeNotice(), verifyMergeActions(), file, run, runs, safeComparison(), sha, time (+110 more)

### Community 60 - "metadata-context.ts"
Cohesion: 0.15
Nodes (28): runHarnessStage(), verifyAttestedPostWrite(), attestedMetadataAdvisories(), openAdvisory(), retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor(), correctionHeads() (+20 more)

### Community 61 - "sanitize"
Cohesion: 0.09
Nodes (22): comparableSlackText(), labelIsUrl(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt, settleRequestedSlackReplacement() (+14 more)

### Community 62 - "checkpoint-completion.ts"
Cohesion: 0.11
Nodes (21): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+13 more)

### Community 63 - "link-draft-issue.ts"
Cohesion: 0.11
Nodes (32): NOT_AT_TARGET, CARD_STATUS_QUERY, cardStatusFrom(), readBackSavedDraftUpdates(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues() (+24 more)

### Community 64 - "matchingOwner"
Cohesion: 0.08
Nodes (72): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+64 more)

### Community 65 - "trial-comment.ts"
Cohesion: 0.14
Nodes (32): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+24 more)

### Community 66 - "jiraBinding"
Cohesion: 0.08
Nodes (65): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+57 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+56 more)

### Community 68 - ".transaction"
Cohesion: 0.08
Nodes (21): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), wakeFeature(), recoverFeatures(), observeHelperGroups() (+13 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.22
Nodes (14): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), nativeDeliveryResolved(), deskBlockerSummary(), DeskRecord, reason(), itAgent() (+6 more)

### Community 70 - "process.ts"
Cohesion: 0.05
Nodes (83): [id, job, ...extra], project, approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+75 more)

### Community 71 - "jira-to-do.ts"
Cohesion: 0.12
Nodes (27): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), escaped(), IntakeBinding (+19 more)

### Community 72 - "Ticket"
Cohesion: 0.10
Nodes (27): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, unpack(), statusHeld(), ACTIVE, AttemptBody (+19 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.09
Nodes (38): Finding, Attempt, spentHours(), ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+30 more)

### Community 74 - ".constructor"
Cohesion: 0.10
Nodes (10): GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, view(), connectInitiative() (+2 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+32 more)

### Community 78 - "activeEffectId"
Cohesion: 0.06
Nodes (108): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightReads() (+100 more)

### Community 79 - "DrawerTopic.tsx"
Cohesion: 0.18
Nodes (22): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState() (+14 more)

### Community 80 - "attested-description-history.ts"
Cohesion: 0.15
Nodes (24): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), attestedDescriptionProof(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory (+16 more)

### Community 81 - "MaintenanceRun"
Cohesion: 0.09
Nodes (41): currentOutbox(), BacklogPromotionAction, WriterReads, BACKLOG_PROMOTION, vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+33 more)

### Community 82 - "github.ts"
Cohesion: 0.08
Nodes (34): withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option (+26 more)

### Community 83 - "route-activation.ts"
Cohesion: 0.13
Nodes (33): ActiveEntry, RouteEntry, prEditProofRefusal(), admitBound(), appHistory(), bindingMatches(), configuredBinding(), held() (+25 more)

### Community 84 - "control-store.ts"
Cohesion: 0.18
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 85 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (59): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+51 more)

### Community 86 - "original-git.ts"
Cohesion: 0.13
Nodes (42): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+34 more)

### Community 87 - "move-aside.ts"
Cohesion: 0.38
Nodes (12): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+4 more)

### Community 88 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (20): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+12 more)

### Community 89 - "close-office-improvement.ts"
Cohesion: 0.17
Nodes (19): displayDescendant(), inHistoryOf(), regression(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+11 more)

### Community 90 - "indeterminate"
Cohesion: 0.11
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.10
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+5 more)

### Community 92 - "write-boundary.ts"
Cohesion: 0.03
Nodes (99): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+91 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (54): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+46 more)

### Community 94 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+17 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (85): original(), BaselineClaim, checkSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding (+77 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 97 - "publish-pr.ts"
Cohesion: 0.16
Nodes (20): retryRead(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent (+12 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.13
Nodes (31): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+23 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.07
Nodes (53): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+45 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (36): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+28 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 103 - "queue-repairs.ts"
Cohesion: 0.07
Nodes (58): Execute, installDependencies(), major(), removeAdoptedClone(), recoverSuccessorPublication(), namedRepairIds(), assertDeliveryMayMutate(), Check (+50 more)

### Community 105 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (57): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+49 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+31 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "store-fingerprint.ts"
Cohesion: 0.13
Nodes (21): AdmissionComparison, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES (+13 more)

### Community 113 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (39): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+31 more)

### Community 114 - "original-cache.ts"
Cohesion: 0.26
Nodes (9): Original, originalCacheObservation(), attemptTimestamp(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory() (+1 more)

### Community 115 - "action-facts.ts"
Cohesion: 0.21
Nodes (12): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+4 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.08
Nodes (45): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+37 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, LiveSession (+17 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "assignment-prompt.ts"
Cohesion: 0.13
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+14 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (20): read(), acceptedCheckpointResult(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact() (+12 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (62): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+54 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 126 - "github-workflows.ts"
Cohesion: 0.14
Nodes (22): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+14 more)

### Community 127 - "landed-fix.ts"
Cohesion: 0.36
Nodes (8): compareFixedAlert(), CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 128 - "transport.ts"
Cohesion: 0.10
Nodes (25): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+17 more)

### Community 129 - "continue-unsealed-qa.ts"
Cohesion: 0.29
Nodes (9): OwnershipRead, continueUnsealedQA(), entry(), handoffOwnership(), ReadbackOwnerDecision, OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest (+1 more)

### Community 130 - "release-marker-stop.ts"
Cohesion: 0.11
Nodes (29): assertMappedCheckout(), bindCorrectionClaim(), startWorking(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections() (+21 more)

### Community 131 - "projects.ts"
Cohesion: 0.05
Nodes (79): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), githubPRDescription(), azureGoalFacts() (+71 more)

### Community 132 - "display-check.ts"
Cohesion: 0.06
Nodes (77): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+69 more)

### Community 133 - "coordination.ts"
Cohesion: 0.27
Nodes (10): checkpointWindow(), dueAt(), localDay(), ReviewResult, deferNonReady(), preparePR(), recheck(), recheckCandidate() (+2 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+7 more)

### Community 137 - "requests.ts"
Cohesion: 0.05
Nodes (79): reconcileNoticeConfirmations(), implementationLane(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+71 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (59): qualify(), ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReview(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+51 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "OfficeProject"
Cohesion: 0.09
Nodes (38): IntakeView, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR (+30 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "telemetry.ts"
Cohesion: 0.08
Nodes (38): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+30 more)

### Community 144 - "outbox.ts"
Cohesion: 0.08
Nodes (60): finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields() (+52 more)

### Community 145 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (29): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), completedPredecessors(), decodeYaml(), nativePredecessors() (+21 more)

### Community 146 - "digest"
Cohesion: 0.06
Nodes (88): unsettledFor(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), inheritedOverrides, inspectionEnv, inspectionOverrides() (+80 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.26
Nodes (18): bindDelivery(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+10 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (35): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+27 more)

### Community 150 - "vendor-issue-operator.ts"
Cohesion: 0.21
Nodes (15): hasMarker(), IncompleteIssueInventory, invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+7 more)

### Community 151 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 154 - "trial-packet.ts"
Cohesion: 0.12
Nodes (23): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, AppTrialPacket (+15 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "pr-metadata.ts"
Cohesion: 0.20
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+11 more)

### Community 158 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 161 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 162 - "proof-comment-qualification.ts"
Cohesion: 0.31
Nodes (8): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), AppTrialResult, nextStep(), trialResult()

### Community 163 - "currentAssignment"
Cohesion: 0.04
Nodes (90): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readBoundResult(), inspect(), pendingQuotaWriter(), enterBoundRetry(), parentPrerequisite() (+82 more)

### Community 164 - "windowFor"
Cohesion: 0.60
Nodes (5): windowFor(), date(), index(), invalid(), take()

### Community 165 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (51): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+43 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 168 - "effect.ts"
Cohesion: 0.07
Nodes (61): recheckBasePreflight(), initialBacklog(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), cardStatus() (+53 more)

### Community 169 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 170 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 173 - "ref_zod"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 174 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 175 - "scan.ts"
Cohesion: 0.07
Nodes (65): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+57 more)

### Community 176 - "decide-review.ts"
Cohesion: 0.06
Nodes (102): reviewedImplementer(), admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes() (+94 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.16
Nodes (19): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+11 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.06
Nodes (47): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+39 more)

### Community 179 - "audit.ts"
Cohesion: 0.11
Nodes (31): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+23 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (60): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+52 more)

### Community 181 - "ControlStore"
Cohesion: 0.18
Nodes (5): DailyCTO, EvidenceRequestConflict, queueGoalEvidenceRequest(), ControlStore, DailyCTOReport

### Community 182 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (33): PIN_COURIER_PR_QUERY, bindEditPacket(), editPatchTarget(), editPreState(), describeReads(), SCOPED_READS, ScopedRead, ScopedReadName (+25 more)

### Community 183 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (45): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+37 more)

### Community 184 - "delivery-task.ts"
Cohesion: 0.13
Nodes (22): scratchInstructions(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, Execute, readSuppliedInstructions(), runsInPrimaryCheckout(), SUPPLIED_INSTRUCTIONS_LIMIT (+14 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.06
Nodes (95): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), checkEmployeeTarget(), employeeTargetChanged, hasSource() (+87 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.14
Nodes (14): Clock, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 195 - "index.ts"
Cohesion: 0.05
Nodes (57): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+49 more)

### Community 196 - "redact-evidence.ts"
Cohesion: 0.11
Nodes (21): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), JudgeResumesInput, ResumeArrivalsInput, absent() (+13 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 199 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 200 - "intent.ts"
Cohesion: 0.12
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "continue-ownership-read.ts"
Cohesion: 0.29
Nodes (11): continueOwnershipRead(), expiredOwnershipRead(), ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate, readOwnershipCandidate(), ReadOwnershipView (+3 more)

### Community 203 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 206 - "daily-cto.ts"
Cohesion: 0.25
Nodes (10): evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), SeenReports, WAITING (+2 more)

### Community 207 - "shared.ts"
Cohesion: 0.05
Nodes (81): OwnerCloseoutBoard, coveredEffects(), ClaimStore, originalClaimIds(), originalClaims(), accounting, DeliverySubject, nonDelivery (+73 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 216 - "write-credential-scope.ts"
Cohesion: 0.11
Nodes (23): AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential (+15 more)

### Community 218 - "leadership.ts"
Cohesion: 0.25
Nodes (6): DailyCTOBriefing, DailyCTOSummary, GoalEvidenceRequest, GoalProgress, GoalStatus, HealthReport

### Community 221 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 224 - "jira-attempts.ts"
Cohesion: 0.39
Nodes (8): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent()

### Community 226 - "draft-provenance.ts"
Cohesion: 0.11
Nodes (29): maintenanceVerifiedDraft(), returnDraftToPromotion(), readRejection(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan() (+21 more)

### Community 228 - "SessionBridge"
Cohesion: 0.20
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 229 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `delivery-authority.ts`, `request.ts`, `publish-metadata.ts`, `TicketJob`, `run-retrospective.ts`, `weekly-rollup.ts`, `knowledge.ts`, `jira-stage.ts`, `checkedProjectKey`, `work.ts`, `decide-review.ts`, `jira-azure/issue-publication.ts`, `retrospective-subject.ts`, `app-config.ts`, `blocker-followups.ts`, `GitHubDelivery`, `.getEffect`, `.emit`, `readable-jira-comment.ts`, `github-delivery.ts`, `Engine`, `knowledge-snapshot.ts`, `judge-resumes.ts`, `cost-ledger.ts`, `ref_node_crypto`, `admit-improvement.ts`, `observed.ts`, `ref_node_path`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `dependencies.ts`, `state-parts.ts`, `marker-correction.ts`, `assignment-poll.ts`, `metadata-admission.ts`, `deploy-command.ts`, `Offices`, `holdReason`, `stopped-record.ts`, `it-specialist.ts`, `offices.ts`, `ticket-evidence.ts`, `failed-native-archive.ts`, `github-readiness.ts`, `metadata-context.ts`, `sanitize`, `checkpoint-completion.ts`, `link-draft-issue.ts`, `matchingOwner`, `trial-comment.ts`, `jiraBinding`, `.transaction`, `ITDeskBlockers.tsx`, `process.ts`, `Ticket`, `hours-history.ts`, `.constructor`, `pre-tool-vendor-readback.ts`, `activeEffectId`, `attested-description-history.ts`, `MaintenanceRun`, `github.ts`, `route-activation.ts`, `control-store.ts`, `delivery-retry.ts`, `original-git.ts`, `close-office-improvement.ts`, `indeterminate`, `poll-timings.ts`, `write-boundary.ts`, `scheduled-captures.ts`, `accessibility-sources.ts`, `publish-pr.ts`, `time-scope.ts`, `run-accounting.ts`, `workflow-log/capture.ts`, `pr-observation-graphql.ts`, `queue-repairs.ts`, `observe-github-merges.ts`, `jira-time.ts`, `action-facts.ts`, `session-bridge.ts`, `assignment-prompt.ts`, `owned-artifact.ts`, `investigations/ledger.ts`, `resume-after-sign-in.ts`, `github-workflows.ts`, `continue-unsealed-qa.ts`, `release-marker-stop.ts`, `projects.ts`, `coordination.ts`, `promotion-pr.ts`, `requests.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `OfficeProject`, `telemetry.ts`, `outbox.ts`, `readiness/failed-check-diagnosis.ts`, `digest`, `enrollment-gate.ts`, `cms-handoff/capture.ts`, `trial-packet.ts`, `pr-metadata.ts`, `source-comparison-packet.ts`, `proof-comment-qualification.ts`, `currentAssignment`, `conversations/conversations.ts`, `QuestionNotifications`, `effect.ts`, `ref_zod`, `decide-review.ts`, `goal-reviews.ts`, `audit.ts`, `incidents/routes.ts`, `trial-pr-edit.ts`, `delivery-task.ts`, `Role`, `scheduler.ts`, `index.ts`, `redact-evidence.ts`, `intent.ts`, `continue-ownership-read.ts`, `write-credential-scope.ts`, `jira-attempts.ts`, `draft-provenance.ts`, `SessionBridge`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06939890710382514 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `delivery-authority.ts`, `release-marker-stop.ts`, `request.ts`, `publish-metadata.ts`, `officeTime`, `index.tsx`, `run-retrospective.ts`, `requests.ts`, `App.tsx`, `outbox.ts`, `readiness/failed-check-diagnosis.ts`, `digest`, `enrollment-gate.ts`, `retrospective-subject.ts`, `decide-review.ts`, `GitHubDelivery`, `.getEffect`, `github-delivery.ts`, `knowledge-snapshot.ts`, `ref_node_crypto`, `currentAssignment`, `observed.ts`, `ref_node_path`, `conversations/conversations.ts`, `effect.ts`, `dependencies.ts`, `marker-correction.ts`, `assignment-poll.ts`, `metadata-admission.ts`, `decide-review.ts`, `scan.ts`, `holdReason`, `audit.ts`, `stopped-record.ts`, `it-specialist.ts`, `delivery-task.ts`, `Role`, `github-readiness.ts`, `metadata-context.ts`, `link-draft-issue.ts`, `matchingOwner`, `scheduler.ts`, `activeEffectId`, `shared.ts`, `attested-description-history.ts`, `MaintenanceRun`, `delivery-retry.ts`, `original-git.ts`, `write-boundary.ts`, `publish-pr.ts`, `draft-provenance.ts`, `workflow-log/capture.ts`, `queue-repairs.ts`, `observe-github-merges.ts`, `call-scope.ts`, `landed-fix.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11378353376503238 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `delivery-authority.ts`, `request.ts`, `publish-metadata.ts`, `requests.ts`, `maintenance/maintenance.ts`, `GitHubDelivery`, `.emit`, `trial-packet.ts`, `github-delivery.ts`, `pr-metadata.ts`, `currentAssignment`, `observed.ts`, `ref_node_path`, `ref_node_sqlite`, `effect.ts`, `dependencies.ts`, `marker-correction.ts`, `ref_zod`, `assignment-poll.ts`, `metadata-admission.ts`, `decide-review.ts`, `holdReason`, `audit.ts`, `trial-pr-edit.ts`, `delivery-task.ts`, `Role`, `github-readiness.ts`, `metadata-context.ts`, `release-marker-policy.ts`, `failed-native-archive.ts`, `matchingOwner`, `intent.ts`, `continue-ownership-read.ts`, `pre-tool-vendor-readback.ts`, `activeEffectId`, `shared.ts`, `attested-description-history.ts`, `MaintenanceRun`, `delivery-retry.ts`, `accessibility-sources.ts`, `publish-pr.ts`, `draft-provenance.ts`, `run-accounting.ts`, `queue-repairs.ts`, `investigations/ledger.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `delivery-authority.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04325890940317733 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05868440502586844 - nodes in this community are weakly interconnected._