# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2051 files · ~923,657 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11221 nodes · 52759 edges · 233 communities (226 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1512 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba905b97`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Ticket
- accept-stage-result.ts
- currentAssignment
- Conversation.tsx
- StageResult
- board-preflight.ts
- github-delivery.ts
- index.tsx
- resume-arrivals.ts
- Outbox.tsx
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- azure.ts
- delivery-retry.ts
- ticket-stage-runner.ts
- sanitize
- intent.ts
- metadata-recheck-cards.ts
- Coordinator
- MapView.tsx
- handsOff
- knowledge.ts
- incidents/routes.ts
- ref_node_fs
- EffectIntent
- ref_zod
- admit-repair-waits.ts
- .save
- App.tsx
- trial-pr-edit.ts
- provider-observation.ts
- return-to-pickup.ts
- deploy-command.ts
- review-dependencies.ts
- assignment-poll.ts
- conversations/conversations.ts
- jira-stage.ts
- conversations/conversations.ts
- Execute
- SourceScanArchive
- route-activation.ts
- retrospective-subject.ts
- holdReason
- publish-pr.ts
- index.ts
- constellation-runtime.ts
- identity-runtime.ts
- dependencies.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- scheduled-captures.ts
- blocker-followups.ts
- offices.ts
- metadata-context.ts
- admit-improvement.ts
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- recovery-read-scope.ts
- telemetry/subscription/boundary.ts
- assign-unowned-issue.ts
- history-budget.ts
- it-specialist.ts
- project-bindings.ts
- snapshot-stores.ts
- Store
- pr-observation-graphql.ts
- jiraBinding
- officeTime
- engine.ts
- archive-plan.cjs
- marker-correction.ts
- source-review-evidence.ts
- evidence-packet.ts
- quota-writer-attribution.ts
- cms-handoff/ledger.ts
- stage-result-schema.ts
- investigations/ledger.ts
- RecoveryReadEvidence
- observed.ts
- write-boundary.ts
- goal-reviews.ts
- vendor-readback-action.ts
- source-review-boundary.ts
- projects.ts
- PeoplePanel.tsx
- TelemetryPanel.tsx
- coordination.ts
- service-plist.ts
- agents.ts
- metered-runner.ts
- promotion-pr.ts
- refused-qa-result.ts
- admit.ts
- covered-alert/observe.ts
- accessibility-sources.ts
- scan.ts
- ticket-evidence.ts
- store.ts
- hours-history.ts
- conversations/outbox.ts
- plan-competition.ts
- work-results.ts
- repair.ts
- source-scan-archive.ts
- security.ts
- daily-cto.ts
- workflow-audit/audit.ts
- session-bridge.ts
- controller-runtime.ts
- call-scope.ts
- indeterminate
- admit.ts
- .transaction
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- publish-refresh.cjs
- features.ts
- merge-wiki-sync.cjs
- workflow-log/capture.ts
- restart-writer.ts
- weekly-rollup.ts
- original-git.ts
- proof-comment.ts
- reconcileGitHubWrite
- project-graphql.ts
- telemetry/report.ts
- jira-time.ts
- scoped-reads.ts
- service-health.ts
- launch-profile.ts
- cost-ledger.ts
- http/commands.ts
- session-context-client.ts
- MaintenanceRun
- contracts/write-identity.ts
- exercise.cjs
- redact-evidence.ts
- writer-admission.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- enrollment-gate.ts
- poll-timings.ts
- route-activation.ts
- features/workflow.ts
- github-check-selection.ts
- github-readiness.ts
- recorded-gh-command.ts
- wiki-check.ts
- cto-collector.ts
- plans.cjs
- coordination-pump.ts
- reviews.ts
- work.ts
- shared.ts
- Offices
- bot-redo/request.ts
- trial-packet.ts
- ref_node_crypto
- session-scope.ts
- common.cjs
- windowFor
- write-credential-scope.ts
- validTicket
- observe-prs.ts
- remove-candidate.ts
- failed-native-archive.ts
- state-parts.ts
- unit-test-scope.mjs
- admit
- ref_node_child_process
- provider-evidence.ts
- jira-attempts.ts
- track-alerts.ts
- retired-links.cjs
- cases.ts
- owner-merged-stopped.ts
- assignment-prompt.ts
- useLiveTiming.ts
- verify-retirement.ts
- project-policy.ts
- release-marker-policy.ts
- restoreInPlace
- failed-native-files.ts
- run-accounting.ts
- result.ts
- prompts/conversations.ts
- resolve-recipient.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- operator-restart.ts
- pre-push-boundary.ts
- delivery-repairs.ts
- retired-links.cjs
- control-store.ts
- pr-conversation-comment.ts
- call-ledger.ts
- judge-resumes.ts
- brain-suggestion.ts
- metadata-park-words.ts
- retire-bot-closed-pr.ts
- transport.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- claude-session-context.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- accounted-write.ts
- compare-handoffs.ts
- session-coverage.ts
- github-backlog.ts
- reuse-quality.mjs
- OfficeConfigView.tsx
- session-snapshot-cleanup.ts
- source-comparison-packet.ts
- .getEffect
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 779 edges
2. `TicketJob` - 473 edges
3. `digest()` - 409 edges
4. `GitHubDelivery` - 255 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 191 edges
8. `workKey()` - 170 edges
9. `StageResult` - 159 edges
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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (233 total, 7 thin omitted)

### Community 0 - "Ticket"
Cohesion: 0.05
Nodes (69): JiraOperations, jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume(), readbackDispatchGuidance(), historicalQAInterruptions(), ticketHistory(), waitText() (+61 more)

### Community 1 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (118): currentBoundWorker(), readBoundRecovery(), readBoundResult(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore() (+110 more)

### Community 2 - "currentAssignment"
Cohesion: 0.04
Nodes (133): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+125 more)

### Community 3 - "Conversation.tsx"
Cohesion: 0.09
Nodes (38): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText() (+30 more)

### Community 4 - "StageResult"
Cohesion: 0.05
Nodes (123): reviewedImplementer(), scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+115 more)

### Community 5 - "board-preflight.ts"
Cohesion: 0.11
Nodes (50): hasOrdinaryLaneWrite(), ordinaryLaneWrite(), BlockReadPhase, assertBoardAdmissionClaim(), blockedBoardEpisodeId(), blockedBoardHistory(), blockedBoardId(), assertBlockedBoardWork() (+42 more)

### Community 6 - "github-delivery.ts"
Cohesion: 0.03
Nodes (132): BasePreflightBoardRetry, recordCandidateCleanup(), removeAdoptedClone(), CandidateRemoval, AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions() (+124 more)

### Community 7 - "index.tsx"
Cohesion: 0.08
Nodes (58): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), save(), lessonIssueFeedback(), LessonCoverageSummary(), useFilingGap(), LABELS (+50 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (75): canonical(), displayBySubject(), redactEvidence(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+67 more)

### Community 9 - "Outbox.tsx"
Cohesion: 0.05
Nodes (60): GoalProgress, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+52 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (112): bindLegacyRetries(), LEGACY_LIMIT, ActionFact, harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger() (+104 more)

### Community 11 - "it-request.ts"
Cohesion: 0.15
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), send(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (107): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, ProgressionItem, WriterRecoveryView (+99 more)

### Community 13 - "azure.ts"
Cohesion: 0.09
Nodes (39): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+31 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (64): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+56 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (65): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+57 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (90): employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief(), assertCandidateScope() (+82 more)

### Community 17 - "intent.ts"
Cohesion: 0.07
Nodes (51): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+43 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (93): ProjectCard, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+85 more)

### Community 19 - "Coordinator"
Cohesion: 0.08
Nodes (14): deliveryIntakeBlocker(), enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+6 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.06
Nodes (75): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, authors, FeatureConversation(), ApprovalPreview() (+67 more)

### Community 21 - "handsOff"
Cohesion: 0.07
Nodes (84): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+76 more)

### Community 22 - "knowledge.ts"
Cohesion: 0.08
Nodes (51): chatRecords(), LessonBrainAudit, LessonBrainOverlap, lessonRank(), priority(), normal(), words(), appliesAtStage() (+43 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (99): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+91 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (54): INVENTORY_FILE, deployLockPath(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+46 more)

### Community 25 - "EffectIntent"
Cohesion: 0.08
Nodes (42): PublicationReceipt, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+34 more)

### Community 26 - "ref_zod"
Cohesion: 0.06
Nodes (74): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence (+66 more)

### Community 27 - "admit-repair-waits.ts"
Cohesion: 0.07
Nodes (58): citationFault(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+50 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (58): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+50 more)

### Community 29 - "App.tsx"
Cohesion: 0.06
Nodes (57): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+49 more)

### Community 30 - "trial-pr-edit.ts"
Cohesion: 0.13
Nodes (40): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+32 more)

### Community 31 - "provider-observation.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), correlatedBuild(), followResume(), note(), reconcileAndResumeParked(), dueRetry(), leftToPerson, miss() (+26 more)

### Community 32 - "return-to-pickup.ts"
Cohesion: 0.19
Nodes (17): commentAuthor(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+9 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.07
Nodes (64): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+56 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (65): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+57 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (47): currentOutbox(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+39 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (58): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+50 more)

### Community 37 - "jira-stage.ts"
Cohesion: 0.06
Nodes (49): jiraChatPrompt(), decisionHistory(), stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), carriedNotRepeated() (+41 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 39 - "Execute"
Cohesion: 0.09
Nodes (45): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+37 more)

### Community 40 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), buildSourcePacket(), ExpiredSourceArchive, SourceScanArchive

### Community 41 - "route-activation.ts"
Cohesion: 0.11
Nodes (31): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+23 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (53): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+45 more)

### Community 43 - "holdReason"
Cohesion: 0.03
Nodes (227): recoverCTOInput(), recoverCompletedQuota(), cleanupDeliveryScratch(), resumeLinkedDelivery(), observePrerequisites(), closeoutReceipt(), checkAdoption(), resumeReviewedMerge() (+219 more)

### Community 44 - "publish-pr.ts"
Cohesion: 0.09
Nodes (37): retryRead(), publicationClosingQuery, publishedClosingIssues(), pushArguments(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, assertDraftClaimHistory() (+29 more)

### Community 45 - "index.ts"
Cohesion: 0.05
Nodes (53): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+45 more)

### Community 46 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 48 - "dependencies.ts"
Cohesion: 0.11
Nodes (36): notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), coveredAuthority(), coveringOwner(), pendingCoveredBinding(), deliveryAdmission() (+28 more)

### Community 49 - "deploy.ts"
Cohesion: 0.08
Nodes (61): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+53 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest() (+56 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (50): createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+42 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), priorConversationResolution() (+51 more)

### Community 57 - "offices.ts"
Cohesion: 0.10
Nodes (60): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext() (+52 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.04
Nodes (142): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), reviewedDescription() (+134 more)

### Community 59 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (89): checkEmployeeTarget(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement() (+81 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (56): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), stoppedDeliveryTitle(), vendorReadbackConversationHistory() (+48 more)

### Community 61 - "incidents.ts"
Cohesion: 0.09
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId(), mailboxFreeze() (+41 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (59): candidateWorkspaceEnvironment(), withHarnessWork(), LOCAL_BINDINGS, sanitizeObject(), qaPolicyRoute(), resolveModelRoute(), validModelSetting(), labels (+51 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (44): openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record (+36 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.08
Nodes (47): examples(), rehearsal(), replayTime, trace(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+39 more)

### Community 65 - "assign-unowned-issue.ts"
Cohesion: 0.11
Nodes (29): defaultPickupStatus(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+21 more)

### Community 66 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+8 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.17
Nodes (18): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), recoverBoardPreflights(), ITContext, recoveryHeld(), recoveryWait() (+10 more)

### Community 68 - "project-bindings.ts"
Cohesion: 0.06
Nodes (56): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+48 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 70 - "Store"
Cohesion: 0.04
Nodes (33): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+25 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+46 more)

### Community 72 - "jiraBinding"
Cohesion: 0.16
Nodes (9): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription(), jiraBinding(), jiraAssignmentOwners() (+1 more)

### Community 73 - "officeTime"
Cohesion: 0.06
Nodes (123): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+115 more)

### Community 74 - "engine.ts"
Cohesion: 0.08
Nodes (33): IntakeView, GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+25 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.08
Nodes (54): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput (+46 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (64): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+56 more)

### Community 78 - "evidence-packet.ts"
Cohesion: 0.23
Nodes (10): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+2 more)

### Community 79 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (23): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+15 more)

### Community 80 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 81 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (64): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence() (+56 more)

### Community 84 - "observed.ts"
Cohesion: 0.05
Nodes (92): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+84 more)

### Community 85 - "write-boundary.ts"
Cohesion: 0.10
Nodes (31): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+23 more)

### Community 86 - "goal-reviews.ts"
Cohesion: 0.20
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+8 more)

### Community 87 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (59): vendorRetrospective(), ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+51 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.12
Nodes (25): sourceGap, coverage, origin, sha256, receipt, sourceStop(), priorComparisons(), savedSourceEvidence() (+17 more)

### Community 89 - "projects.ts"
Cohesion: 0.05
Nodes (69): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+61 more)

### Community 90 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 92 - "coordination.ts"
Cohesion: 0.07
Nodes (35): PickupSchema, savePickup(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+27 more)

### Community 93 - "service-plist.ts"
Cohesion: 0.08
Nodes (40): dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease() (+32 more)

### Community 94 - "agents.ts"
Cohesion: 0.07
Nodes (31): slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, implementationWorkerContext(), RefusedQAResult, savedStageCompletion() (+23 more)

### Community 95 - "metered-runner.ts"
Cohesion: 0.08
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+34 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 97 - "refused-qa-result.ts"
Cohesion: 0.30
Nodes (10): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), acceptableRefusedQA(), refusedByGate() (+2 more)

### Community 98 - "admit.ts"
Cohesion: 0.09
Nodes (40): controller, messages, Decision, RecordStatus, ReportHold, challenge(), confirmRequest(), clients (+32 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (56): assessOriginal(), privatePath(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe() (+48 more)

### Community 100 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (31): disqualifiedPlacements, initialBacklogStatus(), GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), boardStatusIdentity(), actionable() (+23 more)

### Community 101 - "scan.ts"
Cohesion: 0.12
Nodes (20): ITSpecialist, RequestContext, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+12 more)

### Community 102 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+20 more)

### Community 103 - "store.ts"
Cohesion: 0.03
Nodes (117): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, hash, payload (+109 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.16
Nodes (25): canonicalDigest(), changeDigest(), Finding, spentHours(), ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold() (+17 more)

### Community 105 - "conversations/outbox.ts"
Cohesion: 0.08
Nodes (41): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+33 more)

### Community 106 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 107 - "work-results.ts"
Cohesion: 0.09
Nodes (43): Source, safeOrigin(), Checks, ChecksForHead, labels, Observation, observations(), terminal (+35 more)

### Community 108 - "repair.ts"
Cohesion: 0.16
Nodes (27): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+19 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 111 - "daily-cto.ts"
Cohesion: 0.09
Nodes (22): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+14 more)

### Community 112 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.07
Nodes (21): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, file, project, root, projectData() (+13 more)

### Community 115 - "call-scope.ts"
Cohesion: 0.09
Nodes (19): bindGitHubRunner(), Runner, scopes, STAGES, GitHubCalls, AppPrincipals, WriteCredential, SelectedWriter (+11 more)

### Community 116 - "indeterminate"
Cohesion: 0.09
Nodes (45): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+37 more)

### Community 117 - "admit.ts"
Cohesion: 0.11
Nodes (37): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+29 more)

### Community 118 - ".transaction"
Cohesion: 0.06
Nodes (35): ConversationRetry, reconcileConversation(), helperTelemetry(), helperInstallation(), observeHelperGroups(), stopHelperGroups(), stopReview(), assignmentSubject() (+27 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.11
Nodes (29): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+21 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (37): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+29 more)

### Community 121 - "process.ts"
Cohesion: 0.08
Nodes (30): NOTIFY_HELPER, BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch() (+22 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (23): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+15 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.11
Nodes (40): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+32 more)

### Community 128 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (25): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+17 more)

### Community 129 - "original-git.ts"
Cohesion: 0.12
Nodes (37): Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+29 more)

### Community 130 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 131 - "reconcileGitHubWrite"
Cohesion: 0.06
Nodes (63): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody() (+55 more)

### Community 132 - "project-graphql.ts"
Cohesion: 0.09
Nodes (59): recheckBasePreflight(), resolveLane(), cardsAtStatus(), cardStatus(), cardStatusFrom(), projectCards(), projectGraphql(), SelectedFieldValue (+51 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 135 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 136 - "service-health.ts"
Cohesion: 0.08
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 137 - "launch-profile.ts"
Cohesion: 0.16
Nodes (13): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader, config(), ghLaunchProfile(), verify() (+5 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "http/commands.ts"
Cohesion: 0.08
Nodes (37): configureNotices(), noticeState(), retryRecipientLookup(), inheritedOverrides, inspectionEnv, inspectionOverrides(), DiscoveryResumeInput, enqueueCaseReadback() (+29 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "MaintenanceRun"
Cohesion: 0.09
Nodes (31): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, Handoff, independentBrainIssueHandoff() (+23 more)

### Community 142 - "contracts/write-identity.ts"
Cohesion: 0.18
Nodes (19): CommentReceipt, dependabotTrackerEffects(), TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification() (+11 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 145 - "writer-admission.ts"
Cohesion: 0.14
Nodes (31): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+23 more)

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

### Community 150 - "enrollment-gate.ts"
Cohesion: 0.09
Nodes (33): errorDetail(), observeMetadataPatch(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval() (+25 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "route-activation.ts"
Cohesion: 0.13
Nodes (32): ActiveEntry, RollbackEntry, RouteEntry, prEditProofRefusal(), admitBound(), appHistory(), bindingMatches(), configuredBinding() (+24 more)

### Community 153 - "features/workflow.ts"
Cohesion: 0.08
Nodes (55): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+47 more)

### Community 154 - "github-check-selection.ts"
Cohesion: 0.14
Nodes (28): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+20 more)

### Community 155 - "github-readiness.ts"
Cohesion: 0.19
Nodes (23): approveMerge(), AdoptionBinding, assertAutomationAuthority(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge() (+15 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 158 - "cto-collector.ts"
Cohesion: 0.22
Nodes (16): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+8 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "coordination-pump.ts"
Cohesion: 0.06
Nodes (51): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+43 more)

### Community 161 - "reviews.ts"
Cohesion: 0.13
Nodes (11): feed, gate, importer, invoice, outbox, panel, quiet, rebalance (+3 more)

### Community 162 - "work.ts"
Cohesion: 0.08
Nodes (32): effectiveCause(), REPLACED, REPAIR_WAIT_MS, repairWaitFor(), sameStop(), standingStop(), Stands, Work (+24 more)

### Community 163 - "shared.ts"
Cohesion: 0.05
Nodes (53): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), PreferencesRouteContext, fields (+45 more)

### Community 164 - "Offices"
Cohesion: 0.11
Nodes (7): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 165 - "bot-redo/request.ts"
Cohesion: 0.12
Nodes (47): MISSING_NATIVE_LINK, observeAutomationConflict(), stalePublisher(), adoptionFor(), belongsTo(), matchesRedo(), prefix(), redoBase() (+39 more)

### Community 166 - "trial-packet.ts"
Cohesion: 0.10
Nodes (26): QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, approvedEntry(), AppTrialPacket (+18 more)

### Community 167 - "ref_node_crypto"
Cohesion: 0.13
Nodes (13): packedConsumerPnpmRepair(), sha256(), CommandRegistry, CommandScope, inside(), RegisteredCommand, contractCli(), Category (+5 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 171 - "write-credential-scope.ts"
Cohesion: 0.23
Nodes (14): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+6 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "observe-prs.ts"
Cohesion: 0.18
Nodes (22): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+14 more)

### Community 174 - "remove-candidate.ts"
Cohesion: 0.22
Nodes (19): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+11 more)

### Community 175 - "failed-native-archive.ts"
Cohesion: 0.12
Nodes (22): nativeRecoveryAuthority(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase() (+14 more)

### Community 176 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 177 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 178 - "admit"
Cohesion: 0.24
Nodes (14): account(), codexRevision(), emailAddress, expiration(), admit(), active(), identify(), absent() (+6 more)

### Community 179 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 180 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 181 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (26): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+18 more)

### Community 182 - "track-alerts.ts"
Cohesion: 0.15
Nodes (21): AlertContext, Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue() (+13 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "cases.ts"
Cohesion: 0.13
Nodes (17): beginAttempt(), completed(), cases, excerpt(), excerpts, harderCases, prompt(), sets (+9 more)

### Community 185 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (19): mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet(), settle() (+11 more)

### Community 186 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (17): concernsInvestigation(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket(), assignmentPrompt() (+9 more)

### Community 187 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 188 - "verify-retirement.ts"
Cohesion: 0.21
Nodes (15): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers() (+7 more)

### Community 189 - "project-policy.ts"
Cohesion: 0.15
Nodes (15): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 193 - "run-accounting.ts"
Cohesion: 0.05
Nodes (62): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add() (+54 more)

### Community 194 - "result.ts"
Cohesion: 0.12
Nodes (27): exercise(), claudeRefusalAssistant(), claudeResult(), codexRefusal(), Event, outcome(), overageFlags, paidStatuses (+19 more)

### Community 195 - "prompts/conversations.ts"
Cohesion: 0.16
Nodes (13): ctoChatPrompt(), itChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, TRIAGE_CHAT, boundedDiagnostics(), Diagnostics (+5 more)

### Community 196 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (33): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+25 more)

### Community 199 - "operator-restart.ts"
Cohesion: 0.22
Nodes (15): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+7 more)

### Community 200 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 201 - "delivery-repairs.ts"
Cohesion: 0.21
Nodes (13): namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages (+5 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "control-store.ts"
Cohesion: 0.19
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 204 - "pr-conversation-comment.ts"
Cohesion: 0.24
Nodes (12): REBASE, rebaseArgs(), rebaseComment(), checkedBox(), readBackRedo(), Execute, postPrComment(), prCommentArgs() (+4 more)

### Community 205 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 206 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 207 - "brain-suggestion.ts"
Cohesion: 0.10
Nodes (23): brainMaintenance(), PUBLICATION_EVIDENCE, Origin, prepareSuggestion(), previewResult, PrivatePreview, safe(), suggestion (+15 more)

### Community 208 - "metadata-park-words.ts"
Cohesion: 0.32
Nodes (11): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+3 more)

### Community 209 - "retire-bot-closed-pr.ts"
Cohesion: 0.33
Nodes (10): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+2 more)

### Community 210 - "transport.ts"
Cohesion: 0.14
Nodes (16): attemptArchive(), Original, Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap (+8 more)

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 213 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 216 - "accounted-write.ts"
Cohesion: 0.47
Nodes (6): maintenanceCandidate(), accountedWrite(), publishedHead(), sha(), checkboxArgs(), renovateControl()

### Community 217 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 218 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 219 - "github-backlog.ts"
Cohesion: 0.48
Nodes (6): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), GitHubBoard, TriageSettings

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 223 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 228 - ".getEffect"
Cohesion: 0.07
Nodes (66): hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart(), readStatusEffect(), protectedAlertOriginal(), recognized, activeEffectId() (+58 more)

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `Ticket`, `accept-stage-result.ts`, `currentAssignment`, `StageResult`, `board-preflight.ts`, `github-delivery.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `it-request.ts`, `OfficeSnapshot`, `azure.ts`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `sanitize`, `intent.ts`, `metadata-recheck-cards.ts`, `handsOff`, `knowledge.ts`, `incidents/routes.ts`, `EffectIntent`, `ref_zod`, `admit-repair-waits.ts`, `.save`, `trial-pr-edit.ts`, `provider-observation.ts`, `return-to-pickup.ts`, `review-dependencies.ts`, `assignment-poll.ts`, `conversations/conversations.ts`, `jira-stage.ts`, `Execute`, `route-activation.ts`, `retrospective-subject.ts`, `holdReason`, `publish-pr.ts`, `index.ts`, `identity-runtime.ts`, `dependencies.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `offices.ts`, `metadata-context.ts`, `admit-improvement.ts`, `scheduled-captures.ts`, `worker-runtime.ts`, `assign-unowned-issue.ts`, `history-budget.ts`, `it-specialist.ts`, `project-bindings.ts`, `pr-observation-graphql.ts`, `engine.ts`, `marker-correction.ts`, `source-review-evidence.ts`, `cms-handoff/ledger.ts`, `investigations/ledger.ts`, `observed.ts`, `write-boundary.ts`, `goal-reviews.ts`, `vendor-readback-action.ts`, `source-review-boundary.ts`, `coordination.ts`, `service-plist.ts`, `agents.ts`, `promotion-pr.ts`, `refused-qa-result.ts`, `covered-alert/observe.ts`, `accessibility-sources.ts`, `ticket-evidence.ts`, `store.ts`, `hours-history.ts`, `session-bridge.ts`, `controller-runtime.ts`, `indeterminate`, `admit.ts`, `.transaction`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `process.ts`, `workflow-log/capture.ts`, `restart-writer.ts`, `weekly-rollup.ts`, `original-git.ts`, `proof-comment.ts`, `reconcileGitHubWrite`, `project-graphql.ts`, `jira-time.ts`, `scoped-reads.ts`, `http/commands.ts`, `MaintenanceRun`, `contracts/write-identity.ts`, `writer-admission.ts`, `time-scope.ts`, `enrollment-gate.ts`, `route-activation.ts`, `features/workflow.ts`, `github-readiness.ts`, `coordination-pump.ts`, `shared.ts`, `Offices`, `bot-redo/request.ts`, `ref_node_crypto`, `write-credential-scope.ts`, `remove-candidate.ts`, `failed-native-archive.ts`, `state-parts.ts`, `jira-attempts.ts`, `track-alerts.ts`, `owner-merged-stopped.ts`, `assignment-prompt.ts`, `verify-retirement.ts`, `run-accounting.ts`, `prompts/conversations.ts`, `maintenance/maintenance.ts`, `delivery-repairs.ts`, `control-store.ts`, `pr-conversation-comment.ts`, `judge-resumes.ts`, `brain-suggestion.ts`, `accounted-write.ts`, `github-backlog.ts`, `source-comparison-packet.ts`, `.getEffect`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `Ticket` be split into smaller, more focused modules?**
  _Cohesion score 0.04963427377220481 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `weekly-rollup.ts`, `original-git.ts`, `accept-stage-result.ts`, `project-graphql.ts`, `github-delivery.ts`, `jira-time.ts`, `service-health.ts`, `http/commands.ts`, `azure.ts`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `sanitize`, `intent.ts`, `MaintenanceRun`, `enrollment-gate.ts`, `incidents/routes.ts`, `features/workflow.ts`, `EffectIntent`, `github-readiness.ts`, `admit-repair-waits.ts`, `.save`, `wiki-check.ts`, `ref_zod`, `coordination-pump.ts`, `deploy-command.ts`, `review-dependencies.ts`, `assignment-poll.ts`, `provider-observation.ts`, `Execute`, `SourceScanArchive`, `ref_node_crypto`, `holdReason`, `publish-pr.ts`, `index.ts`, `remove-candidate.ts`, `identity-runtime.ts`, `dependencies.ts`, `failed-native-archive.ts`, `deploy.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `verify-retirement.ts`, `worker-runtime.ts`, `assign-unowned-issue.ts`, `project-bindings.ts`, `maintenance/maintenance.ts`, `operator-restart.ts`, `delivery-repairs.ts`, `engine.ts`, `marker-correction.ts`, `pr-conversation-comment.ts`, `source-review-evidence.ts`, `cms-handoff/ledger.ts`, `observed.ts`, `write-boundary.ts`, `vendor-readback-action.ts`, `coordination.ts`, `service-plist.ts`, `agents.ts`, `metered-runner.ts`, `admit.ts`, `.getEffect`, `accessibility-sources.ts`, `ticket-evidence.ts`, `store.ts`, `hours-history.ts`, `session-bridge.ts`, `controller-runtime.ts`, `indeterminate`, `admit.ts`, `.transaction`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `accept-stage-result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03913894324853229 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `github-delivery.ts` to `accept-stage-result.ts`, `currentAssignment`, `reconcileGitHubWrite`, `project-graphql.ts`, `StageResult`, `board-preflight.ts`, `http/commands.ts`, `writer-admission.ts`, `metadata-recheck-cards.ts`, `handsOff`, `github-check-selection.ts`, `github-readiness.ts`, `coordination-pump.ts`, `assignment-poll.ts`, `bot-redo/request.ts`, `Execute`, `holdReason`, `publish-pr.ts`, `observe-prs.ts`, `dependencies.ts`, `observe-github-merges.ts`, `track-alerts.ts`, `owner-merged-stopped.ts`, `metadata-context.ts`, `project-policy.ts`, `worker-runtime.ts`, `recovery-read-scope.ts`, `assign-unowned-issue.ts`, `Store`, `operator-restart.ts`, `marker-correction.ts`, `pr-conversation-comment.ts`, `retire-bot-closed-pr.ts`, `transport.ts`, `accounted-write.ts`, `covered-alert/observe.ts`, `.getEffect`, `store.ts`, `plan-competition.ts`, `workflow-audit/audit.ts`, `readiness/failed-check-diagnosis.ts`, `workflow-log/capture.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.038485412787088766 - nodes in this community are weakly interconnected._
- **Should `Conversation.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09154437456324249 - nodes in this community are weakly interconnected._