# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1723 files · ~763,040 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9383 nodes · 43160 edges · 211 communities (201 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d6394dd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- workKey
- hasUncertainEffects
- ownedPath
- index.tsx
- HistoryRefusal
- agents.ts
- knowledge.ts
- OfficeSnapshot
- run-retrospective.ts
- effect.ts
- MapView.tsx
- officeTime
- ref_node_path
- decide-review.ts
- team-conversation-pump.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- project-bindings-config.ts
- ref_node_crypto
- retired-completion.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- ref_node_util
- process.ts
- coordination-pump.ts
- accept-stage-result.ts
- deploy-journal.ts
- OfficeScene.tsx
- artifact
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- closeout-recovery.ts
- source-review-evidence.ts
- dependabot-tracker-timeline.ts
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- packed-consumer-pnpm.ts
- incidents/routes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- run-accounting.ts
- .transaction
- assignment-poll.ts
- StageResult
- vendor-review-readback.ts
- Conversation.tsx
- ref_node_sqlite
- dependencies.ts
- call-scope.ts
- identity-runtime.ts
- time-scope.ts
- .getEffect
- deploy-plan.ts
- provider-observation.ts
- holdReason
- scheduled-captures.ts
- record-trigger.ts
- Store
- accessibility-sources.ts
- record-trigger.ts
- features.ts
- TelemetryPanel.tsx
- SourceScanArchive
- ticket-evidence.ts
- setup-stop-cap.ts
- selectGitHubWriter
- recover-it-handoff.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- DeploymentFence
- continuation-evidence.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- app-config.ts
- deploy.ts
- routing.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- Outbox.tsx
- classify-marked-commits.ts
- .save
- common.cjs
- weekly-rollup.ts
- jira-azure/issue-publication.ts
- merge-wiki-sync.cjs
- delivery-authority.ts
- follow-up-alerts.ts
- production-status.ts
- observe-github-merges.ts
- TicketJob
- handsOff
- service-health.ts
- security.ts
- stage-result-schema.ts
- pre-push-boundary.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- file-lesson-issue.ts
- RecoveryReadEvidence
- session-bridge.ts
- push-destination.ts
- routing.cjs
- session-context-client.ts
- ref_zod
- work.ts
- on-merge-sync.cjs
- digest
- retry-entry.ts
- original-git.ts
- archive-plan.cjs
- notifications.ts
- office-config.ts
- resume-control.ts
- sanitize
- lesson-selection.ts
- resume-after-sign-in.ts
- cost-ledger.ts
- poll-timings.ts
- redactEvidence
- session-bridge.ts
- harness-baseline.ts
- audit.ts
- jiraBinding
- change-scope.ts
- .emit
- validate_wiki_pr_body.cjs
- canonical
- conversations/conversations.ts
- proof-comment.ts
- local-history.ts
- session-context-file.ts
- launch-profile.ts
- azure.ts
- Execute
- session-scope.ts
- source-comparison.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- create-candidate.ts
- telemetry/report.ts
- redact-evidence.ts
- bound-writer.ts
- scope-repair-resume.ts
- github-check-selection.ts
- route-activation.ts
- source-review-boundary.ts
- command
- ref_node_child_process
- call-ledger.ts
- indeterminate
- writer-recovery-view.ts
- interrupted-work-recovery.ts
- publish-pr.ts
- cms-handoff/ledger.ts
- transport.ts
- serve-graph.cjs
- provider-evidence.ts
- reconcile-merges.cjs
- unsent-time.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- controller-runtime.ts
- proof-comment-qualification.ts
- source-scan-archive.ts
- spawn-command.ts
- conflict-refresh-budget.ts
- original-evidence.ts
- Effects
- LiveSession
- pre-tool-vendor-readback.ts
- admit-improvement.ts
- judge-resumes.ts
- wait-idle.ts
- coordination.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- WorkClaim
- retire-backlogged.ts
- reuse-quality.mjs
- extract-worker.mjs
- workflow-log/capture.ts
- bounded-diagnostics.ts
- shared.ts
- unit-test-scope.mjs
- github-backlog.ts
- readOwnedSessionArtifact
- evidence-text.ts
- JiraWorklogTransport
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- highestStableAtLeast
- session-snapshot-cleanup.ts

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

## Communities (211 total, 10 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 1 - "workKey"
Cohesion: 0.07
Nodes (62): continuationScope(), continuationWorktree(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput (+54 more)

### Community 2 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (119): Park, hasUncertainEffects(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+111 more)

### Community 3 - "ownedPath"
Cohesion: 0.07
Nodes (50): project, [projectId, jobId, ...extra], [id, job, ...extra], project, readBoundRecovery(), readBoundResult(), inspect(), actionInventory() (+42 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (96): lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+88 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.10
Nodes (42): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryLimits, historyLimits, HistoryRefusal, MiB (+34 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (78): slackSendPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+70 more)

### Community 7 - "knowledge.ts"
Cohesion: 0.05
Nodes (46): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, clip(), MISSED_QUERY_LIMIT (+38 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (111): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+103 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (58): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+50 more)

### Community 10 - "effect.ts"
Cohesion: 0.05
Nodes (109): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+101 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.03
Nodes (97): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+89 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (125): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+117 more)

### Community 13 - "ref_node_path"
Cohesion: 0.05
Nodes (59): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), verifyQuotaWriterReview() (+51 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.08
Nodes (69): needsDecision(), assertRecoveredImplementationApproach(), recordJobApproach(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem() (+61 more)

### Community 15 - "team-conversation-pump.ts"
Cohesion: 0.14
Nodes (29): assertConversationReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+21 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (67): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+59 more)

### Community 17 - "index.ts"
Cohesion: 0.06
Nodes (53): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+45 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (69): outputs, quotaObserver(), writer(), restartStoppedWriters(), writerRestarted(), canonical(), assessResumes(), Standing (+61 more)

### Community 19 - "project-bindings-config.ts"
Cohesion: 0.14
Nodes (28): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), document() (+20 more)

### Community 20 - "ref_node_crypto"
Cohesion: 0.08
Nodes (56): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+48 more)

### Community 21 - "retired-completion.ts"
Cohesion: 0.12
Nodes (19): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+11 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.09
Nodes (49): boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector, improvements(), itInvestigations() (+41 more)

### Community 23 - "assignments.ts"
Cohesion: 0.06
Nodes (51): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), clip(), fits() (+43 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (61): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+53 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (92): ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+84 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (61): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), LessonSelection, catalogLine(), assertBriefingScope(), clearUnblockBrief(), key() (+53 more)

### Community 27 - "ref_node_util"
Cohesion: 0.09
Nodes (30): DeliveryAuthorityInput, readAttestedLeadResult(), assertUnpublishedEffects(), casePacket(), originalCase(), refusal, assessment, caseAssessment (+22 more)

### Community 28 - "process.ts"
Cohesion: 0.07
Nodes (67): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+59 more)

### Community 29 - "coordination-pump.ts"
Cohesion: 0.12
Nodes (37): automaticPickupStatus(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+29 more)

### Community 30 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (63): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+55 more)

### Community 31 - "deploy-journal.ts"
Cohesion: 0.19
Nodes (16): append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header, Id, readDeployJournal() (+8 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (66): itAgent(), itDiagnostics(), outstandingFollowUps(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask() (+58 more)

### Community 33 - "artifact"
Cohesion: 0.08
Nodes (71): verifyOriginalLead(), savedActivationFailure(), continuationWorkerProof(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts() (+63 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+44 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (46): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), Ownership (+38 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+47 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (46): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+38 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.13
Nodes (25): original(), readRetainedSource(), IssueEvidence, readBinding(), scannerIssueEvidence(), SourceIssue, readCapturedVersion(), archiveBinding (+17 more)

### Community 40 - "dependabot-tracker-timeline.ts"
Cohesion: 0.16
Nodes (15): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+7 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+43 more)

### Community 42 - "intent.ts"
Cohesion: 0.13
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (71): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+63 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.09
Nodes (37): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+29 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (51): ControllerEffects, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME (+43 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.14
Nodes (25): diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+17 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.05
Nodes (71): BoundedRead, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens (+63 more)

### Community 50 - ".transaction"
Cohesion: 0.06
Nodes (46): GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), changeDigest() (+38 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (62): currentOutbox(), refreshBacklogPromotionOutbox(), promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions(), confirmedGone(), goneQuery(), STOPPED (+54 more)

### Community 52 - "StageResult"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 53 - "vendor-review-readback.ts"
Cohesion: 0.09
Nodes (33): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+25 more)

### Community 54 - "Conversation.tsx"
Cohesion: 0.11
Nodes (33): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+25 more)

### Community 55 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (29): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+21 more)

### Community 56 - "dependencies.ts"
Cohesion: 0.14
Nodes (39): deliveryIntakeBlocker(), admissionBlocker(), intakeControls(), compatible(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema (+31 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+34 more)

### Community 58 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (29): bindGitHubRunner(), GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential(), ChildCredential (+21 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 60 - ".getEffect"
Cohesion: 0.05
Nodes (91): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, OwnerCloseoutBoard, coveredAuthority() (+83 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (44): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+36 more)

### Community 62 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+20 more)

### Community 63 - "holdReason"
Cohesion: 0.05
Nodes (106): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+98 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (39): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+31 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (33): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+25 more)

### Community 66 - "Store"
Cohesion: 0.05
Nodes (37): ConversationRetry, accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), IntakeView, gateFeatureWork() (+29 more)

### Community 67 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (82): disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), maintenancePolicies(), GitHubOperations, executeGitHubWrite(), writerRefused(), writerSuccessor() (+74 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (38): FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 71 - "SourceScanArchive"
Cohesion: 0.22
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 73 - "setup-stop-cap.ts"
Cohesion: 0.10
Nodes (31): waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA() (+23 more)

### Community 74 - "selectGitHubWriter"
Cohesion: 0.09
Nodes (26): appJwt(), base64url(), signingKey(), AppKeySource, operatorRollbackCredential(), GitHubIdentityRuntime, API_VERSION, fetchTransport() (+18 more)

### Community 75 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (39): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+31 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.11
Nodes (39): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+31 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.09
Nodes (46): twgProfile(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+38 more)

### Community 80 - "continuation-evidence.ts"
Cohesion: 0.13
Nodes (34): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+26 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "own-work.ts"
Cohesion: 0.08
Nodes (37): nextAttemptAt(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+29 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (58): classifyMarkedCommits(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+50 more)

### Community 84 - "app-config.ts"
Cohesion: 0.14
Nodes (22): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+14 more)

### Community 85 - "deploy.ts"
Cohesion: 0.12
Nodes (40): Body, DeploymentFenceState, fenceTokenDigest(), DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings (+32 more)

### Community 86 - "routing.ts"
Cohesion: 0.10
Nodes (19): qaPolicyRoute(), validModelSetting(), accountKey(), currentSubscription(), Subscription, QuotaAssignment, QuotaObservations, attachments (+11 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.08
Nodes (37): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), assignmentDiagnostics(), ITContext, diagnosticContext() (+29 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (35): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+27 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.12
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 90 - "Outbox.tsx"
Cohesion: 0.08
Nodes (33): OwnerStepItem, ownerStepItems(), signIn(), knowledgeOutbox(), OwnerSteps, checkpointWorkHistory(), runStatusLabels, DAYS (+25 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.13
Nodes (22): Classification, ClassifyInput, WalkedCommit, Change, commitChanges(), Impact, Inventories, namedEntries() (+14 more)

### Community 92 - ".save"
Cohesion: 0.17
Nodes (30): resolveBlockedTransition(), jiraCollection(), findComment(), LiveIssue, readIssue(), readIssues(), jira(), commentDecision() (+22 more)

### Community 93 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (32): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+24 more)

### Community 95 - "jira-azure/issue-publication.ts"
Cohesion: 0.16
Nodes (8): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "delivery-authority.ts"
Cohesion: 0.06
Nodes (84): pendingQuotaWriter(), accountedWrite(), publishedHead(), sha(), adoptedQuotaWriter(), assessDeliveryEligibility(), deliveryHumanHeld(), incompleteDeliveryWriters() (+76 more)

### Community 98 - "follow-up-alerts.ts"
Cohesion: 0.14
Nodes (21): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns() (+13 more)

### Community 99 - "production-status.ts"
Cohesion: 0.12
Nodes (29): jiraResponse(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure (+21 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "TicketJob"
Cohesion: 0.03
Nodes (140): BasePreflightBoardRetry, writerRestartInstruction(), removeAdoptedClone(), pendingCoveredBinding(), assertDeliveryMayMutate(), harnessDelivers(), legacyRecovery(), BOARD_RULE (+132 more)

### Community 102 - "handsOff"
Cohesion: 0.07
Nodes (89): handsOff(), Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+81 more)

### Community 103 - "service-health.ts"
Cohesion: 0.09
Nodes (26): legacyPRInventoryCountError, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers (+18 more)

### Community 104 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 105 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): ApproachSchema, PrerequisitesSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 106 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "file-lesson-issue.ts"
Cohesion: 0.39
Nodes (8): fileLessonIssue(), find(), verify(), verifyIdentity(), lessonIssueBody(), lessonIssueMarker(), tryReadyLessonIssue(), Wait

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "push-destination.ts"
Cohesion: 0.22
Nodes (11): KeychainKeySource, Execute, keychainKeySource(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.07
Nodes (11): QuestionNotifications, CommittedBrain, file, project, root, InFlightOperations, recoveryReadProject(), projectById() (+3 more)

### Community 115 - "ref_zod"
Cohesion: 0.07
Nodes (50): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath(), AlertAssessor (+42 more)

### Community 116 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 118 - "digest"
Cohesion: 0.12
Nodes (28): recoverCTOInput(), verifiedCloseoutCleanupRequest(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership() (+20 more)

### Community 119 - "retry-entry.ts"
Cohesion: 0.23
Nodes (18): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+10 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (37): fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+29 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - "notifications.ts"
Cohesion: 0.09
Nodes (29): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+21 more)

### Community 123 - "office-config.ts"
Cohesion: 0.10
Nodes (20): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, ITSpecialist, ServiceContext, OfficeConfigInputs (+12 more)

### Community 124 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 125 - "sanitize"
Cohesion: 0.20
Nodes (12): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint() (+4 more)

### Community 126 - "lesson-selection.ts"
Cohesion: 0.18
Nodes (15): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), lessonText(), MAINTENANCE, MAX_LESSONS (+7 more)

### Community 127 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "redactEvidence"
Cohesion: 0.06
Nodes (67): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+59 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 134 - "jiraBinding"
Cohesion: 0.06
Nodes (27): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail() (+19 more)

### Community 135 - "change-scope.ts"
Cohesion: 0.09
Nodes (40): stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), heldApproachLevels(), LEVELS, applyChangeScope() (+32 more)

### Community 136 - ".emit"
Cohesion: 0.08
Nodes (44): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal, retryCaseLaneReadback() (+36 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "canonical"
Cohesion: 0.19
Nodes (17): assertActionableFinding(), matchesScannerObservation(), compareSource(), canonical(), missingSourceKey(), observationMarker(), scopeContains(), assertCurrentSourceAcceptance() (+9 more)

### Community 139 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (26): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+18 more)

### Community 140 - "proof-comment.ts"
Cohesion: 0.25
Nodes (17): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+9 more)

### Community 141 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "launch-profile.ts"
Cohesion: 0.21
Nodes (11): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader, config(), ghLaunchProfile(), verify() (+3 more)

### Community 144 - "azure.ts"
Cohesion: 0.10
Nodes (34): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+26 more)

### Community 145 - "Execute"
Cohesion: 0.33
Nodes (3): boundedOutput(), HistoryBudget, Execute

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "source-comparison.ts"
Cohesion: 0.16
Nodes (14): checkedScope, comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead, readPublisherVersion() (+6 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 151 - "create-candidate.ts"
Cohesion: 0.31
Nodes (9): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+1 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 153 - "redact-evidence.ts"
Cohesion: 0.17
Nodes (14): FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, LANES, observeProjects(), Projected, AWS_KEY_ID (+6 more)

### Community 154 - "bound-writer.ts"
Cohesion: 0.18
Nodes (12): QuotaAttribution, boundCheckFiles(), checkDirectory(), directory(), sealedEvidence(), BoundWriter, boundWriter(), checkBoundWriter() (+4 more)

### Community 155 - "scope-repair-resume.ts"
Cohesion: 0.32
Nodes (12): Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved(), assertScopeRepairResumeFindings(), certain(), effects(), originalClaim(), Ownership (+4 more)

### Community 156 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (71): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+63 more)

### Community 157 - "route-activation.ts"
Cohesion: 0.13
Nodes (32): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held() (+24 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+11 more)

### Community 159 - "command"
Cohesion: 0.10
Nodes (13): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree(), DeployCommandOptions, ControllerLaunch (+5 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 162 - "indeterminate"
Cohesion: 0.18
Nodes (23): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), assertSingleRoot() (+15 more)

### Community 163 - "writer-recovery-view.ts"
Cohesion: 0.35
Nodes (10): ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), writerRestartCandidate(), WriterEvidence, writerRecoveryView(), ReleasedBy (+2 more)

### Community 164 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 165 - "publish-pr.ts"
Cohesion: 0.07
Nodes (47): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), retryRead(), publicationClosingQuery, publishedClosingIssues(), commentAuthor(), CARD_READ_ARGS (+39 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (41): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+33 more)

### Community 167 - "transport.ts"
Cohesion: 0.13
Nodes (17): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+9 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "unsent-time.ts"
Cohesion: 0.09
Nodes (33): JiraAttempt, JiraWorklogAttempt, JiraWorklogExpected, JiraWorklogReconcile, publishableEntry(), settlementPending(), superseded(), ticketUnresolved() (+25 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, DATA, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine (+10 more)

### Community 175 - "proof-comment-qualification.ts"
Cohesion: 0.20
Nodes (14): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), AppTrialResult, nextStep(), trialResult() (+6 more)

### Community 176 - "source-scan-archive.ts"
Cohesion: 0.14
Nodes (17): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+9 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+22 more)

### Community 178 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 179 - "original-evidence.ts"
Cohesion: 0.31
Nodes (9): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), OriginalGap, originalWorkflowEvidence() (+1 more)

### Community 180 - "Effects"
Cohesion: 0.25
Nodes (3): Effects, verification(), WriterRefused

### Community 181 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "pre-tool-vendor-readback.ts"
Cohesion: 0.07
Nodes (50): hasUnsettledReadbackReceipt(), Hash, MaintenanceReadback, names, Receipt, Text, historicalApprovals, HistoricalCommandPair (+42 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 184 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (54): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+46 more)

### Community 185 - "wait-idle.ts"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 186 - "coordination.ts"
Cohesion: 0.05
Nodes (36): savePickup(), parkLease(), requestPublishedMetadataRecheck(), dependencyCompletionKey(), completeNativeCheckpoint(), checkpointOutcome(), Outcome, queueCheckpointRetry() (+28 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "WorkClaim"
Cohesion: 0.31
Nodes (5): ReviewCompletion, ReviewReturn, TechnicalReviewRuntime, WorkClaim, DependabotWriterBinding

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.08
Nodes (43): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+35 more)

### Community 191 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "workflow-log/capture.ts"
Cohesion: 0.14
Nodes (23): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+15 more)

### Community 194 - "bounded-diagnostics.ts"
Cohesion: 0.33
Nodes (6): itChatPrompt(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 195 - "shared.ts"
Cohesion: 0.11
Nodes (30): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaOriginal(), sameQuotaOriginal(), QuotaRestartAuthorization, quotaRestartGuard() (+22 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "github-backlog.ts"
Cohesion: 0.60
Nodes (5): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), TriageSettings

### Community 198 - "readOwnedSessionArtifact"
Cohesion: 0.60
Nodes (5): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), readOwnedSessionArtifact()

### Community 199 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 211 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `owner-merged-stopped.ts`, `workKey`, `hasUncertainEffects`, `ownedPath`, `HistoryRefusal`, `agents.ts`, `knowledge.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `effect.ts`, `ref_node_path`, `decide-review.ts`, `team-conversation-pump.ts`, `index.ts`, `resume-arrivals.ts`, `project-bindings-config.ts`, `ref_node_crypto`, `retired-completion.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `ref_node_util`, `process.ts`, `coordination-pump.ts`, `accept-stage-result.ts`, `OfficeScene.tsx`, `artifact`, `scheduled-work.ts`, `blocker-followups.ts`, `closeout-recovery.ts`, `source-review-evidence.ts`, `dependabot-tracker-timeline.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `run-accounting.ts`, `.transaction`, `assignment-poll.ts`, `StageResult`, `vendor-review-readback.ts`, `ref_node_sqlite`, `dependencies.ts`, `identity-runtime.ts`, `time-scope.ts`, `.getEffect`, `provider-observation.ts`, `holdReason`, `scheduled-captures.ts`, `accessibility-sources.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `setup-stop-cap.ts`, `recover-it-handoff.ts`, `trial-comment.ts`, `jira-time.ts`, `continuation-evidence.ts`, `own-work.ts`, `marker-correction.ts`, `routing.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `classify-marked-commits.ts`, `.save`, `weekly-rollup.ts`, `jira-azure/issue-publication.ts`, `delivery-authority.ts`, `follow-up-alerts.ts`, `production-status.ts`, `observe-github-merges.ts`, `TicketJob`, `handsOff`, `file-lesson-issue.ts`, `session-bridge.ts`, `session-context-client.ts`, `digest`, `retry-entry.ts`, `original-git.ts`, `notifications.ts`, `sanitize`, `lesson-selection.ts`, `resume-after-sign-in.ts`, `cost-ledger.ts`, `redactEvidence`, `session-bridge.ts`, `jiraBinding`, `change-scope.ts`, `.emit`, `conversations/conversations.ts`, `proof-comment.ts`, `azure.ts`, `create-candidate.ts`, `redact-evidence.ts`, `bound-writer.ts`, `scope-repair-resume.ts`, `github-check-selection.ts`, `route-activation.ts`, `source-review-boundary.ts`, `command`, `writer-recovery-view.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `cms-handoff/ledger.ts`, `unsent-time.ts`, `controller-runtime.ts`, `proof-comment-qualification.ts`, `original-evidence.ts`, `Effects`, `pre-tool-vendor-readback.ts`, `admit-improvement.ts`, `judge-resumes.ts`, `coordination.ts`, `retire-backlogged.ts`, `workflow-log/capture.ts`, `shared.ts`, `github-backlog.ts`, `readOwnedSessionArtifact`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.06947368421052631 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `workKey`, `hasUncertainEffects`, `ownedPath`, `HistoryRefusal`, `change-scope.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `effect.ts`, `proof-comment.ts`, `ref_node_path`, `decide-review.ts`, `team-conversation-pump.ts`, `App.tsx`, `officeTime`, `resume-arrivals.ts`, `stopped-record.ts`, `create-candidate.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `bound-writer.ts`, `ref_node_util`, `github-check-selection.ts`, `coordination-pump.ts`, `accept-stage-result.ts`, `scope-repair-resume.ts`, `artifact`, `incidents.ts`, `writer-recovery-view.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `closeout-recovery.ts`, `scheduled-work.ts`, `pilot-delivery.ts`, `conflict-refresh-budget.ts`, `assignment-poll.ts`, `original-evidence.ts`, `call-scope.ts`, `coordination.ts`, `.getEffect`, `retire-backlogged.ts`, `holdReason`, `workflow-log/capture.ts`, `Store`, `shared.ts`, `record-trigger.ts`, `readOwnedSessionArtifact`, `continuation-evidence.ts`, `marker-correction.ts`, `routing.ts`, `it-specialist.ts`, `scheduler.ts`, `delivery-authority.ts`, `observe-github-merges.ts`, `handsOff`, `retry-entry.ts`, `original-git.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `hasUncertainEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.04868035190615836 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `workKey`, `redactEvidence`, `ownedPath`, `session-bridge.ts`, `jiraBinding`, `change-scope.ts`, `agents.ts`, `.emit`, `effect.ts`, `proof-comment.ts`, `ref_node_path`, `azure.ts`, `index.ts`, `project-bindings-config.ts`, `source-comparison.ts`, `retired-completion.ts`, `create-candidate.ts`, `assignments.ts`, `worker-runtime.ts`, `ref_node_util`, `process.ts`, `coordination-pump.ts`, `accept-stage-result.ts`, `bound-writer.ts`, `publish-pr.ts`, `closeout-recovery.ts`, `cms-handoff/ledger.ts`, `source-review-evidence.ts`, `intent.ts`, `pilot-delivery.ts`, `unsent-time.ts`, `incidents/routes.ts`, `controller-runtime.ts`, `cms-handoff/capture.ts`, `source-scan-archive.ts`, `deploy-command.ts`, `.transaction`, `assignment-poll.ts`, `StageResult`, `pre-tool-vendor-readback.ts`, `admit-improvement.ts`, `dependencies.ts`, `call-scope.ts`, `identity-runtime.ts`, `coordination.ts`, `deploy-plan.ts`, `retire-backlogged.ts`, `holdReason`, `provider-observation.ts`, `Store`, `accessibility-sources.ts`, `SourceScanArchive`, `ticket-evidence.ts`, `jira-time.ts`, `deploy.ts`, `routing.ts`, `weekly-rollup.ts`, `jira-azure/issue-publication.ts`, `TicketJob`, `service-health.ts`, `file-lesson-issue.ts`, `session-bridge.ts`, `digest`, `original-git.ts`, `notifications.ts`, `resume-control.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `ownedPath` be split into smaller, more focused modules?**
  _Cohesion score 0.07033315705975675 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.049861802100608074 - nodes in this community are weakly interconnected._