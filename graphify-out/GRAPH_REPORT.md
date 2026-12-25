# Graph Report - the-office  (2026-12-25)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 11091 nodes · 52218 edges · 211 communities (205 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1508 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c2b5c178`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-retrospective.ts
- shared.ts
- sanitize
- trial-pr-edit.ts
- metadata-admission.ts
- StageResult
- index.tsx
- write-boundary.ts
- requests.ts
- Store
- holdReason
- officeTime
- call-scope.ts
- effect.ts
- OfficeSnapshot
- linked-pickup.ts
- assignment-poll.ts
- agents.ts
- decide-review.ts
- github-delivery.ts
- digest
- project-graphql.ts
- resume-arrivals.ts
- metadata-recheck-cards.ts
- jiraBinding
- MapView.tsx
- incidents/routes.ts
- App.tsx
- owned-artifact.ts
- ref_node_sqlite
- Effects
- process.ts
- read-inventory.ts
- judge-resumes.ts
- review-dependencies.ts
- board-preflight.ts
- github.ts
- stopped-record.ts
- conversations/conversations.ts
- board-write.ts
- bot-redo/request.ts
- DrawerTopic.tsx
- delivery-retry.ts
- daily-cto.ts
- harnessDelivers
- accept-stage-result.ts
- OfficeScene.tsx
- projects.ts
- display-check.ts
- ref_node_crypto
- notifications.ts
- observed.ts
- credential-spans.ts
- office-time.ts
- TicketJob
- pr-observation-graphql.ts
- workKey
- knowledge.ts
- recovery-read-scope.ts
- delivery-repairs.ts
- scheduled-captures.ts
- EffectIntent
- pre-tool-command-inventory.py
- project-bindings.ts
- currentAssignment
- HistoryRefusal
- incidents.ts
- OfficeScene.tsx
- ref_zod
- cms-handoff/capture.ts
- .emit
- stale-base-update.ts
- stage-result-schema.ts
- read-only-stop.ts
- jira-time.ts
- activeEffectId
- blocker-followups.ts
- source-review-evidence.ts
- plans.cjs
- offices.ts
- knowledge/routes.ts
- Outbox.tsx
- failed-native-archive.ts
- ref_node_path
- telemetry/subscription/boundary.ts
- scheduled-work.ts
- TelemetryPanel.tsx
- MaintenanceRun
- closeout-recovery.ts
- features.ts
- file-lesson-issue.ts
- investigations/ledger.ts
- maintenance/maintenance.ts
- hours-history.ts
- CommandFailure
- remove-candidate.ts
- api-routes.ts
- redactEvidence
- restart-writer.ts
- sign-in-unpark.ts
- command
- marker-correction-task.ts
- pre-tool-vendor-readback.ts
- PeoplePanel.tsx
- coordination-pump.ts
- marker-correction.ts
- promotion-pr.ts
- worker-runtime.ts
- scheduler.ts
- source-scan-archive.ts
- spawn-command.ts
- routing.cjs
- outbox.ts
- original-git.ts
- on-merge-sync.cjs
- wiki-observation.ts
- audit-plan-candidates.cjs
- admit.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- cms-handoff/ledger.ts
- it-specialist.ts
- enrollment-gate.ts
- run.ts
- merge-wiki-sync.cjs
- hasUncertainEffects
- index.ts
- ref_node_child_process
- retired-completion.ts
- snapshot-stores.ts
- deploy-command.ts
- telemetry.ts
- observe-github-merges.ts
- service-health.ts
- harness-baseline.ts
- session-context-file.ts
- time-scope.ts
- cost-ledger.ts
- model-launches/inventory.ts
- session-context-client.ts
- team-conversation-pump.ts
- draft-provenance.ts
- accessibility-sources.ts
- brain/brain-maintenance.ts
- session-bridge.ts
- routing.cjs
- exercise.cjs
- readable-jira-comment.ts
- history-budget.ts
- workflow-log/capture.ts
- poll-timings.ts
- assignment-prompt.ts
- wiki-graph.cjs
- classify-marked-commits.ts
- session-scope.ts
- recorded-gh-command.ts
- coordination-tick.ts
- rejected-draft-push.ts
- engine.ts
- vendor-handoff.ts
- session-context-file.ts
- preferences-store.ts
- recorded-gh-command.ts
- session-scope.ts
- DeploymentFence
- reconcile-merges.cjs
- result.ts
- pnpm-age-violation.ts
- workflow-audit/audit.ts
- push-credentials.ts
- source-review-boundary.ts
- validTicket
- migrations.ts
- .getEffect
- reconcile-merges.cjs
- readBoundedNoFollowSync
- release-marker-policy.ts
- discovery-prompts.ts
- security.ts
- unsent-time.ts
- detail-html.cjs
- review/compare.ts
- retired-links.cjs
- windowFor
- validate_pr_body.cjs
- excerpts.ts
- validate_pr_body.cjs
- launch-profile.ts
- claude-session-inventory.ts
- session-coverage.ts
- shipped-paths.ts
- executable-acl.ts
- serve-graph.cjs
- validate_wiki_pr_body.cjs
- recover-read-only.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- restoreInPlace
- session-snapshot-cleanup.ts
- scheduled
- wait-idle.ts
- office-qa-handoff.ts
- qa-plan-retry.ts
- slack-supersession.ts
- packed-consumer-pnpm.ts
- acl_record
- qa-case-attestation.ts
- qa-plan-retry.ts
- slack-supersession.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 775 edges
2. `TicketJob` - 465 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 250 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 166 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 158 edges

## Surprising Connections (you probably didn't know these)
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/github-readiness.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/closeout/github-closeout.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/repairs/queue-repairs.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/parking/resume-provider-review.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/observe-prs.ts -> server/delivery/parking/resume-provider-review.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/observe-prs.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/observe-prs.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (211 total, 6 thin omitted)

### Community 0 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (138): Accepted, RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap (+130 more)

### Community 1 - "shared.ts"
Cohesion: 0.04
Nodes (112): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+104 more)

### Community 2 - "sanitize"
Cohesion: 0.05
Nodes (118): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+110 more)

### Community 3 - "trial-pr-edit.ts"
Cohesion: 0.04
Nodes (126): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+118 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (114): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), assertAttestedSelection(), attestedPredecessor() (+106 more)

### Community 5 - "StageResult"
Cohesion: 0.05
Nodes (111): handsOff(), effectiveParkPickup(), DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction() (+103 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (99): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+91 more)

### Community 7 - "write-boundary.ts"
Cohesion: 0.04
Nodes (106): harnessMergeAttempted(), mergeEffects(), officeMerge(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig (+98 more)

### Community 8 - "requests.ts"
Cohesion: 0.05
Nodes (111): observePrerequisites(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+103 more)

### Community 9 - "Store"
Cohesion: 0.03
Nodes (85): ConversationRetry, cleanupDeliveryScratch(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), Assessment (+77 more)

### Community 10 - "holdReason"
Cohesion: 0.05
Nodes (104): findingsBlock(), observeFailedMergeChecks(), observe(), planningRejection(), approveMerge(), actionsRunId(), CheckJobAgreement, checkJobAgreement() (+96 more)

### Community 11 - "officeTime"
Cohesion: 0.07
Nodes (98): officeTime(), SendMessage, FeatureList(), FeatureWorkspace(), reportHistory(), currentServices(), ServiceHealthPanel(), labels (+90 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.04
Nodes (84): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+76 more)

### Community 13 - "effect.ts"
Cohesion: 0.05
Nodes (95): recheckBasePreflight(), initialBacklog(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane() (+87 more)

### Community 14 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (93): legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), PackageAgeFailure, withoutPackageAgeDetail(), deliveryRoles, TicketProgress, WriterRecoveryView (+85 more)

### Community 15 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (91): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+83 more)

### Community 16 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (69): BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+61 more)

### Community 17 - "agents.ts"
Cohesion: 0.04
Nodes (74): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP (+66 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (78): knowledgeActivity(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+70 more)

### Community 19 - "github-delivery.ts"
Cohesion: 0.05
Nodes (81): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), scratchInstructions(), metadataCarriedAdvisoryIds() (+73 more)

### Community 20 - "digest"
Cohesion: 0.06
Nodes (59): ctoInputIdentityMatches(), ctoInputRecovered(), outputs, reviewedImplementer(), verifyQuotaWriterReview(), effectId, input, queueAttestedMetadataReview() (+51 more)

### Community 21 - "project-graphql.ts"
Cohesion: 0.06
Nodes (70): refreshBacklogPromotionOutbox(), basePreflightLane(), resumeBasePreflightBoard(), readQuotaEffects(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+62 more)

### Community 22 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (78): ReleasedBy, coveredAuthority(), DeliveryAuthorityInput, compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites() (+70 more)

### Community 23 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (83): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), REVIEWABLE (+75 more)

### Community 24 - "jiraBinding"
Cohesion: 0.05
Nodes (55): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+47 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+55 more)

### Community 26 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (79): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+71 more)

### Community 27 - "App.tsx"
Cohesion: 0.04
Nodes (72): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction (+64 more)

### Community 28 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (72): originalQuotaReceipts(), readWriterReceipts(), read(), retainedCheckLog(), Wiki, Original, originalCacheObservation(), attemptTimestamp() (+64 more)

### Community 29 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (74): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+66 more)

### Community 30 - "Effects"
Cohesion: 0.07
Nodes (64): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+56 more)

### Community 31 - "process.ts"
Cohesion: 0.07
Nodes (58): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+50 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (68): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, controllerStartFailure(), abandon(), advance(), DeployContext, DeployTimings (+60 more)

### Community 33 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (61): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+53 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (59): [cmd,...rawArgs], AppTrialCommandIO, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner() (+51 more)

### Community 35 - "board-preflight.ts"
Cohesion: 0.08
Nodes (70): hasOrdinaryLaneWrite(), laneEffectKey(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+62 more)

### Community 36 - "github.ts"
Cohesion: 0.06
Nodes (69): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+61 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck() (+55 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (60): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), DiscussionHelp (+52 more)

### Community 39 - "board-write.ts"
Cohesion: 0.06
Nodes (61): expiredRefusal(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), requireAssignedCandidate(), requireEmptyWriter() (+53 more)

### Community 40 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (69): MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+61 more)

### Community 41 - "DrawerTopic.tsx"
Cohesion: 0.05
Nodes (58): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+50 more)

### Community 42 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (66): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+58 more)

### Community 43 - "daily-cto.ts"
Cohesion: 0.06
Nodes (52): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+44 more)

### Community 44 - "harnessDelivers"
Cohesion: 0.07
Nodes (58): recoverSuccessorPublication(), assertDeliveryMayMutate(), assertMayMutate(), harnessDelivers(), legacyRecovery(), decisionMarker(), assertParkLocal(), park() (+50 more)

### Community 45 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (69): currentBoundWorker(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), acceptStageResult() (+61 more)

### Community 46 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (67): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+59 more)

### Community 47 - "projects.ts"
Cohesion: 0.06
Nodes (64): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), goalEvidencePath() (+56 more)

### Community 48 - "display-check.ts"
Cohesion: 0.07
Nodes (67): displayDescendant(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+59 more)

### Community 49 - "ref_node_crypto"
Cohesion: 0.11
Nodes (57): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+49 more)

### Community 50 - "notifications.ts"
Cohesion: 0.05
Nodes (47): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+39 more)

### Community 51 - "observed.ts"
Cohesion: 0.08
Nodes (65): positiveProviderId(), assessments(), forLesson(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), lessonForProject(), lessonInProject() (+57 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 53 - "office-time.ts"
Cohesion: 0.06
Nodes (56): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), clockOptions, day, Instant, milliseconds, minutes (+48 more)

### Community 54 - "TicketJob"
Cohesion: 0.07
Nodes (47): pendingQuotaWriter(), notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), adoptedQuotaWriter(), incompleteDeliveryWriters(), StageContext, DependencyStores (+39 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (59): readBackOrThrow(), retryRead(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+51 more)

### Community 56 - "workKey"
Cohesion: 0.07
Nodes (59): continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftUnresolved(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), within() (+51 more)

### Community 57 - "knowledge.ts"
Cohesion: 0.06
Nodes (56): acceptRetrospective(), curateLesson(), Curation, CurationAction, curationTarget(), mergeEvidence(), normalizeStatement(), preservesLesson() (+48 more)

### Community 58 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome (+39 more)

### Community 59 - "delivery-repairs.ts"
Cohesion: 0.07
Nodes (51): readQuotaCandidate(), Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), withHarnessWork(), runHarnessStage() (+43 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+46 more)

### Community 61 - "EffectIntent"
Cohesion: 0.07
Nodes (45): PublicationReceipt, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+37 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 63 - "project-bindings.ts"
Cohesion: 0.07
Nodes (53): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+45 more)

### Community 64 - "currentAssignment"
Cohesion: 0.09
Nodes (50): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+42 more)

### Community 65 - "HistoryRefusal"
Cohesion: 0.09
Nodes (50): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+42 more)

### Community 66 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), incidentId() (+47 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (52): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+44 more)

### Community 68 - "ref_zod"
Cohesion: 0.08
Nodes (49): runningRevision(), runningRevision(), ROOT, Body, DeploymentFenceState, runtimeRevision(), ActiveRelease, readActiveRelease() (+41 more)

### Community 69 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 70 - ".emit"
Cohesion: 0.07
Nodes (42): configureNotices(), reconcileConversation(), recoverCTOInput(), requeueWaitedImplement(), retryCaseLaneReadback(), enqueueCaseReadback(), saveHumanAssignee(), decideImplementation() (+34 more)

### Community 71 - "stale-base-update.ts"
Cohesion: 0.10
Nodes (48): assertQuotaEffectsSettled(), inheritedOverrides, inspectionOverrides(), retiredStageClaim(), completedBaseRequestClaim(), Pull, verifyConflictTarget(), readStaleCandidate() (+40 more)

### Community 72 - "stage-result-schema.ts"
Cohesion: 0.05
Nodes (50): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+42 more)

### Community 73 - "read-only-stop.ts"
Cohesion: 0.07
Nodes (53): historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), applies(), interruptedRunNote(), placeholder(), withoutInterruptedResult() (+45 more)

### Community 74 - "jira-time.ts"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 75 - "activeEffectId"
Cohesion: 0.09
Nodes (50): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback() (+42 more)

### Community 76 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (53): BaselineClaim, readRetainedSource(), matchesScannerObservation(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition() (+45 more)

### Community 78 - "plans.cjs"
Cohesion: 0.08
Nodes (53): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+45 more)

### Community 79 - "offices.ts"
Cohesion: 0.07
Nodes (17): QuestionNotifications, connectInitiative(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), systemClock, DELIVERY_CONCURRENCY, LOCAL_BINDINGS (+9 more)

### Community 80 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (38): knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage (+30 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.07
Nodes (41): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS (+33 more)

### Community 82 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (49): nativeRecoveryAuthority(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+41 more)

### Community 83 - "ref_node_path"
Cohesion: 0.06
Nodes (29): file, folder, logs, root, qualify(), Fetch, NpmPublication, statementSchema (+21 more)

### Community 84 - "telemetry/subscription/boundary.ts"
Cohesion: 0.09
Nodes (43): examples(), rehearsal(), replayTime, trace(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+35 more)

### Community 85 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (44): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+36 more)

### Community 86 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (42): args, build, buildDisplay, confirmed, AzureBuild, BreakdownTable(), CostBar(), coverage() (+34 more)

### Community 87 - "MaintenanceRun"
Cohesion: 0.10
Nodes (40): currentOutbox(), vendorReadbackConversationHistory(), CheckpointEligibility, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold() (+32 more)

### Community 88 - "closeout-recovery.ts"
Cohesion: 0.09
Nodes (46): assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint(), closeoutProviderEvidence() (+38 more)

### Community 89 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 90 - "file-lesson-issue.ts"
Cohesion: 0.11
Nodes (43): writerRefused(), writerSuccessor(), proposalIssue(), assessLessonGap(), assessment, sentence, attemptedFiling(), checkExistingWork() (+35 more)

### Community 91 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (36): failureOutranks(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+28 more)

### Community 92 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (35): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+27 more)

### Community 93 - "hours-history.ts"
Cohesion: 0.09
Nodes (38): Attempt, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+30 more)

### Community 94 - "CommandFailure"
Cohesion: 0.09
Nodes (33): qaPolicyRoute(), validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure (+25 more)

### Community 95 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (36): initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity() (+28 more)

### Community 96 - "api-routes.ts"
Cohesion: 0.09
Nodes (35): alertScanHealth(), respond(), implementationPreview(), implementationContinuationRoute(), goalHistory(), GoalInput, saveGoal(), apiRoute() (+27 more)

### Community 97 - "redactEvidence"
Cohesion: 0.08
Nodes (37): sourceVersions(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), admitRepairWaits() (+29 more)

### Community 98 - "restart-writer.ts"
Cohesion: 0.10
Nodes (39): nextAttemptAt(), quotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+31 more)

### Community 99 - "sign-in-unpark.ts"
Cohesion: 0.09
Nodes (36): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), OUTCOME, qaComment(), remote(), STAGE (+28 more)

### Community 100 - "command"
Cohesion: 0.06
Nodes (28): [id, job, ...extra], project, DATA, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine (+20 more)

### Community 101 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (37): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+29 more)

### Community 102 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 103 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (37): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+29 more)

### Community 104 - "coordination-pump.ts"
Cohesion: 0.14
Nodes (34): MergeNotifications, conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+26 more)

### Community 105 - "marker-correction.ts"
Cohesion: 0.12
Nodes (36): CheckoutMismatch, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+28 more)

### Community 106 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (38): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+30 more)

### Community 107 - "worker-runtime.ts"
Cohesion: 0.09
Nodes (28): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), resolveModelRoute(), toolActivity(), workerActivity(), boundCodexResult() (+20 more)

### Community 108 - "scheduler.ts"
Cohesion: 0.10
Nodes (21): observeHelperGroups(), stopHelperGroups(), stopReview(), Clock, OfficeCapacity, fifo(), ScheduledWork, Scheduler (+13 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.09
Nodes (31): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+23 more)

### Community 111 - "routing.cjs"
Cohesion: 0.10
Nodes (41): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+33 more)

### Community 112 - "outbox.ts"
Cohesion: 0.09
Nodes (31): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+23 more)

### Community 113 - "original-git.ts"
Cohesion: 0.13
Nodes (37): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+29 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (38): ensureInside(), hasSymlinkComponent(), substantive(), splitFrontmatter(), advanceFence(), closingIssues(), githubRefs(), key() (+30 more)

### Community 115 - "wiki-observation.ts"
Cohesion: 0.08
Nodes (36): DeclaredReviewInput, recordAcceptedKnowledge(), observeComparisonInputs(), comparisonEvaluator(), evaluate(), confirmed, ConfirmedWindows, scopeOf() (+28 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.09
Nodes (34): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+26 more)

### Community 117 - "admit.ts"
Cohesion: 0.11
Nodes (29): controller, messages, account(), codexRevision(), emailAddress, expiration(), admit(), active() (+21 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.08
Nodes (33): project, [projectId, jobId, ...extra], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+25 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.09
Nodes (32): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+24 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.06
Nodes (16): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, QuotaGate, ResumeProject (+8 more)

### Community 121 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 122 - "it-specialist.ts"
Cohesion: 0.12
Nodes (22): replacedReadback(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery(), publishITReport(), ITSpecialist (+14 more)

### Community 123 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (23): assertEnrollable(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), FeaturePublisher, publishFeature() (+15 more)

### Community 124 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.10
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 126 - "hasUncertainEffects"
Cohesion: 0.16
Nodes (25): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), reviewedDescription() (+17 more)

### Community 127 - "index.ts"
Cohesion: 0.07
Nodes (23): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+15 more)

### Community 128 - "ref_node_child_process"
Cohesion: 0.11
Nodes (23): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+15 more)

### Community 129 - "retired-completion.ts"
Cohesion: 0.10
Nodes (25): ActionFact, harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+17 more)

### Community 130 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 131 - "deploy-command.ts"
Cohesion: 0.11
Nodes (29): readControllerPin(), writeControllerPin(), controllerOf(), deployCommand(), report(), status(), Commit, DeployFacts (+21 more)

### Community 132 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CacheWriteDuration, CODEX_ROWS, codexPricedModels(), codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 133 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 134 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+15 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.09
Nodes (28): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+20 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.11
Nodes (17): PartRow, partSize(), StateParts, StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText() (+9 more)

### Community 137 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+18 more)

### Community 139 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 141 - "team-conversation-pump.ts"
Cohesion: 0.15
Nodes (22): assertConversationReadback(), consultDeliveryTeam(), Result, validateDiscussionHelp(), pump(), defaultPickupStatus(), answersGoalEvidenceRequest(), acceptedGoalReport() (+14 more)

### Community 142 - "draft-provenance.ts"
Cohesion: 0.13
Nodes (25): closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists() (+17 more)

### Community 143 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (27): original(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+19 more)

### Community 144 - "brain/brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 145 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 148 - "readable-jira-comment.ts"
Cohesion: 0.17
Nodes (20): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+12 more)

### Community 149 - "history-budget.ts"
Cohesion: 0.12
Nodes (15): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+7 more)

### Community 150 - "workflow-log/capture.ts"
Cohesion: 0.14
Nodes (22): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), sameFile(), UnsafeLogDirectory, inspectWorkflowLog() (+14 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 152 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (21): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+13 more)

### Community 153 - "wiki-graph.cjs"
Cohesion: 0.17
Nodes (24): fs, main(), path, remoteSlug(), slash(), fieldSpan(), frontmatterProblems(), keyPattern() (+16 more)

### Community 154 - "classify-marked-commits.ts"
Cohesion: 0.14
Nodes (22): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+14 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.13
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 157 - "coordination-tick.ts"
Cohesion: 0.15
Nodes (18): reconcileNoticeConfirmations(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome() (+10 more)

### Community 158 - "rejected-draft-push.ts"
Cohesion: 0.15
Nodes (17): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+9 more)

### Community 159 - "engine.ts"
Cohesion: 0.17
Nodes (18): noQuotaHold, enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail() (+10 more)

### Community 160 - "vendor-handoff.ts"
Cohesion: 0.17
Nodes (17): closingPull(), assignProducedIssue(), ProducedIssue, Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+9 more)

### Community 161 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 162 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 163 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 165 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.19
Nodes (17): Checks, ChecksForHead, labels, Observation, terminal, alternatingIndex(), cursor(), walk() (+9 more)

### Community 167 - "result.ts"
Cohesion: 0.16
Nodes (15): exitFailure(), MONTHS, providerLimit(), exercise(), claudeRefusalAssistant(), claudeResult(), Event, outcome() (+7 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 169 - "workflow-audit/audit.ts"
Cohesion: 0.20
Nodes (17): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+9 more)

### Community 170 - "push-credentials.ts"
Cohesion: 0.19
Nodes (14): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+6 more)

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory (+9 more)

### Community 172 - "validTicket"
Cohesion: 0.22
Nodes (16): validTicket(), telemetryRoute(), TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 173 - "migrations.ts"
Cohesion: 0.17
Nodes (12): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, CONSOLIDATED, CONSOLIDATED_AT, seedProjectLessons(), SEEDS, seedOfficeLessons() (+4 more)

### Community 174 - ".getEffect"
Cohesion: 0.28
Nodes (6): resumeParked(), GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 176 - "readBoundedNoFollowSync"
Cohesion: 0.25
Nodes (12): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+4 more)

### Community 177 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 178 - "discovery-prompts.ts"
Cohesion: 0.26
Nodes (10): discoveryPrompt(), planPrompt(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+2 more)

### Community 179 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 180 - "unsent-time.ts"
Cohesion: 0.26
Nodes (11): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), markUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS (+3 more)

### Community 181 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 182 - "review/compare.ts"
Cohesion: 0.27
Nodes (7): compare(), record, stop(), totals(), expected, grade(), Choice

### Community 183 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 184 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 186 - "excerpts.ts"
Cohesion: 0.31
Nodes (7): attemptArchive(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 191 - "shipped-paths.ts"
Cohesion: 0.39
Nodes (7): blob(), exportSnapshot(), MODES, treeEntries(), TreeEntry, verifySnapshot(), walk()

### Community 192 - "executable-acl.ts"
Cohesion: 0.32
Nodes (6): directories(), aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader

### Community 193 - "serve-graph.cjs"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "recover-read-only.ts"
Cohesion: 0.62
Nodes (6): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single()

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 198 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 200 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 201 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 202 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `run-retrospective.ts`, `shared.ts`, `sanitize`, `trial-pr-edit.ts`, `metadata-admission.ts`, `StageResult`, `write-boundary.ts`, `requests.ts`, `holdReason`, `effect.ts`, `OfficeSnapshot`, `linked-pickup.ts`, `assignment-poll.ts`, `agents.ts`, `decide-review.ts`, `github-delivery.ts`, `digest`, `project-graphql.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `jiraBinding`, `incidents/routes.ts`, `owned-artifact.ts`, `ref_node_sqlite`, `Effects`, `process.ts`, `read-inventory.ts`, `judge-resumes.ts`, `board-preflight.ts`, `github.ts`, `stopped-record.ts`, `conversations/conversations.ts`, `board-write.ts`, `bot-redo/request.ts`, `delivery-retry.ts`, `daily-cto.ts`, `harnessDelivers`, `accept-stage-result.ts`, `ref_node_crypto`, `notifications.ts`, `observed.ts`, `office-time.ts`, `TicketJob`, `pr-observation-graphql.ts`, `workKey`, `knowledge.ts`, `delivery-repairs.ts`, `scheduled-captures.ts`, `EffectIntent`, `project-bindings.ts`, `currentAssignment`, `HistoryRefusal`, `cms-handoff/capture.ts`, `.emit`, `stale-base-update.ts`, `read-only-stop.ts`, `jira-time.ts`, `activeEffectId`, `blocker-followups.ts`, `source-review-evidence.ts`, `offices.ts`, `knowledge/routes.ts`, `failed-native-archive.ts`, `ref_node_path`, `scheduled-work.ts`, `MaintenanceRun`, `closeout-recovery.ts`, `file-lesson-issue.ts`, `investigations/ledger.ts`, `maintenance/maintenance.ts`, `hours-history.ts`, `CommandFailure`, `remove-candidate.ts`, `api-routes.ts`, `redactEvidence`, `restart-writer.ts`, `sign-in-unpark.ts`, `command`, `marker-correction-task.ts`, `pre-tool-vendor-readback.ts`, `coordination-pump.ts`, `marker-correction.ts`, `promotion-pr.ts`, `worker-runtime.ts`, `scheduler.ts`, `outbox.ts`, `original-git.ts`, `wiki-observation.ts`, `audit-plan-candidates.cjs`, `session-context-client.ts`, `session-bridge.ts`, `session-context-client.ts`, `cms-handoff/ledger.ts`, `it-specialist.ts`, `enrollment-gate.ts`, `run.ts`, `hasUncertainEffects`, `retired-completion.ts`, `observe-github-merges.ts`, `session-context-file.ts`, `time-scope.ts`, `cost-ledger.ts`, `team-conversation-pump.ts`, `draft-provenance.ts`, `accessibility-sources.ts`, `brain/brain-maintenance.ts`, `session-bridge.ts`, `readable-jira-comment.ts`, `history-budget.ts`, `workflow-log/capture.ts`, `poll-timings.ts`, `assignment-prompt.ts`, `classify-marked-commits.ts`, `coordination-tick.ts`, `rejected-draft-push.ts`, `engine.ts`, `vendor-handoff.ts`, `push-credentials.ts`, `source-review-boundary.ts`, `validTicket`, `.getEffect`, `readBoundedNoFollowSync`, `unsent-time.ts`, `shipped-paths.ts`, `recover-read-only.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `run-retrospective.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.043318868771509804 - nodes in this community are weakly interconnected._
- **Why does `StageResult` connect `StageResult` to `run-retrospective.ts`, `shared.ts`, `metadata-admission.ts`, `requests.ts`, `Store`, `holdReason`, `officeTime`, `effect.ts`, `OfficeSnapshot`, `agents.ts`, `github-delivery.ts`, `digest`, `readable-jira-comment.ts`, `jiraBinding`, `session-scope.ts`, `owned-artifact.ts`, `Effects`, `stopped-record.ts`, `reconcile-merges.cjs`, `harnessDelivers`, `accept-stage-result.ts`, `TicketJob`, `workKey`, `knowledge.ts`, `delivery-repairs.ts`, `currentAssignment`, `stale-base-update.ts`, `stage-result-schema.ts`, `read-only-stop.ts`, `office-qa-handoff.ts`, `knowledge/routes.ts`, `closeout-recovery.ts`, `sign-in-unpark.ts`, `marker-correction-task.ts`, `marker-correction.ts`, `worker-runtime.ts`, `scheduler.ts`, `original-git.ts`, `wiki-observation.ts`, `session-context-client.ts`, `hasUncertainEffects`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.038441692466460266 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `sanitize`, `trial-pr-edit.ts`, `metadata-admission.ts`, `StageResult`, `requests.ts`, `Store`, `holdReason`, `draft-provenance.ts`, `github-delivery.ts`, `project-graphql.ts`, `metadata-recheck-cards.ts`, `owned-artifact.ts`, `rejected-draft-push.ts`, `board-preflight.ts`, `board-write.ts`, `bot-redo/request.ts`, `workflow-audit/audit.ts`, `harnessDelivers`, `accept-stage-result.ts`, `release-marker-policy.ts`, `observed.ts`, `TicketJob`, `pr-observation-graphql.ts`, `workKey`, `delivery-repairs.ts`, `currentAssignment`, `recover-read-only.ts`, `.emit`, `stale-base-update.ts`, `activeEffectId`, `source-review-evidence.ts`, `failed-native-archive.ts`, `ref_node_path`, `MaintenanceRun`, `closeout-recovery.ts`, `maintenance/maintenance.ts`, `marker-correction-task.ts`, `pre-tool-vendor-readback.ts`, `marker-correction.ts`, `worker-runtime.ts`, `wiki-observation.ts`, `session-context-client.ts`, `cms-handoff/ledger.ts`, `hasUncertainEffects`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.050648769574944075 - nodes in this community are weakly interconnected._
- **Should `trial-pr-edit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04099401414837656 - nodes in this community are weakly interconnected._