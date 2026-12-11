# Graph Report - the-office  (2026-12-11)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 9419 nodes · 43382 edges · 210 communities (202 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1349 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `28788415`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- holdReason
- shared.ts
- digest
- currentAssignment
- index.tsx
- covered-alert/observe.ts
- officeTime
- lesson-selection.ts
- OfficeSnapshot
- handsOff
- PMQueue.tsx
- MapView.tsx
- officeTime
- worker-runtime.ts
- decide-review.ts
- sanitize
- App.tsx
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- StageResult
- process.ts
- stopped-record.ts
- projects.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- superseded-wiki-pr.ts
- GitHubDelivery
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- deploy.ts
- OfficeScene.tsx
- github-delivery.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- coordination.ts
- source-review-evidence.ts
- pre-tool-command-inventory.py
- pr-observation-graphql.ts
- incidents.ts
- ticket-stage-runner.ts
- .transaction
- judge-resumes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- blocker-followups.ts
- run-accounting.ts
- tracking-issue.ts
- observe-prs.ts
- pr-observation-graphql.ts
- jira-azure/issue-publication.ts
- ref_zod
- dependency-bots/adopt.ts
- pilot-delivery.ts
- call-scope.ts
- sanitizeObject
- deploy-plan.ts
- .getEffect
- deploy-plan.ts
- provider-observation.ts
- resume-arrivals.ts
- scheduled-captures.ts
- record-trigger.ts
- coordination-pump.ts
- maintenance/maintenance.ts
- EffectIntent
- features.ts
- recovery-read-scope.ts
- AgentDesk.tsx
- engine.ts
- retire-backlogged.ts
- deploy-plan.ts
- linked-pickup.ts
- recovery-read-scope.ts
- Role
- ref_node_sqlite
- assignment-poll.ts
- ref_node_child_process
- backup-stores.ts
- ticket-evidence.ts
- own-work.ts
- common.cjs
- work.ts
- cost-ledger.ts
- request.ts
- ControlStore
- scheduler.ts
- Engine
- indeterminate
- restart-writer.ts
- archive-plan.cjs
- assign-unowned-issue.ts
- session-bridge.ts
- bot-redo/reconcile.ts
- archive-plan.cjs
- route-activation.ts
- vendor-readback-action.ts
- cost-ledger.ts
- write-boundary.ts
- observe-github-merges.ts
- service-health.ts
- credential-spans.ts
- telemetry.ts
- controller-runtime.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- ITDeskBlockers.tsx
- spawn-command.ts
- session-bridge.ts
- session-context-file.ts
- routing.cjs
- session-context-client.ts
- app-config.ts
- AssignmentKnowledge.tsx
- on-merge-sync.cjs
- offices.ts
- github.ts
- original-git.ts
- common.cjs
- reconcileGitHubWrite
- marker-correction.ts
- accessibility-sources.ts
- inspect.ts
- daily-cto.ts
- state-parts.ts
- time-scope.ts
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- harness-baseline.ts
- jira-attempts.ts
- session-context-file.ts
- run.ts
- time-ledger.ts
- merge-wiki-sync.cjs
- marker-adoption.ts
- readiness/failed-check-diagnosis.ts
- features/commands.ts
- on-merge-sync.cjs
- session-context-file.ts
- queue-repairs.ts
- investigations/ledger.ts
- workflow-log/capture.ts
- session-scope.ts
- refresh-issue-state.cjs
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- GitHubOperations
- audit.ts
- RecoveryReadEvidence
- cms-source-coverage.ts
- timed-statements.ts
- pnpm-age-violation.ts
- viewer.js
- source-review-boundary.ts
- session-scope.ts
- ref_node_child_process
- plans.cjs
- original-evidence.ts
- evidence-artifacts.ts
- json-layers.ts
- evidence.ts
- cms-handoff/ledger.ts
- draft-provenance.ts
- pre-tool-command-inventory.ts
- reconcile-merges.cjs
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- call-ledger.ts
- push-credentials.ts
- resume-control.ts
- retire-history.ts
- return-marked-candidate.ts
- closeout-supervision-proof.ts
- bare-value.ts
- bareSpans
- SessionBridge
- pr-conversation-comment.ts
- validate_pr_body.cjs
- provider-limit-resolution.ts
- claude-session-inventory.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- excerpts.ts
- extract-worker.mjs
- seeded-office-lessons.ts
- extract-worker.mjs
- reuse-quality.mjs
- validate_wiki_pr_body.cjs
- reconcile-merges.cjs
- unit-test-scope.mjs
- restoreInPlace
- live-reach.ts
- session-snapshot-cleanup.ts
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 666 edges
2. `TicketJob` - 405 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 189 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 133 edges

## Surprising Connections (you probably didn't know these)
- `ProducedIssue` --references--> `Receipt`  [EXTRACTED]
  server/maintenance/assign-produced-issue.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/closeout/github-closeout.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/repairs/queue-repairs.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/github-readiness.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (210 total, 8 thin omitted)

### Community 0 - "holdReason"
Cohesion: 0.03
Nodes (216): privatePath(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+208 more)

### Community 1 - "shared.ts"
Cohesion: 0.03
Nodes (126): outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), actionInventory(), NativeAction, passiveEvents (+118 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (136): assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), recoverMetadataPark(), acceptedConflictUpdate() (+128 more)

### Community 3 - "currentAssignment"
Cohesion: 0.04
Nodes (118): inspect(), unsettledFor(), pendingQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasOrdinaryLaneWrite(), adoptedQuotaWriter() (+110 more)

### Community 4 - "index.tsx"
Cohesion: 0.04
Nodes (102): recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation() (+94 more)

### Community 5 - "covered-alert/observe.ts"
Cohesion: 0.04
Nodes (101): quotaEffects(), readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), OwnerCloseoutBoard, boundedOutput(), assertNoCheckoutFilters(), records() (+93 more)

### Community 6 - "officeTime"
Cohesion: 0.03
Nodes (88): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl() (+80 more)

### Community 7 - "lesson-selection.ts"
Cohesion: 0.04
Nodes (83): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+75 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (102): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+94 more)

### Community 9 - "handsOff"
Cohesion: 0.04
Nodes (104): bindLegacyRetries(), LEGACY_LIMIT, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger (+96 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.06
Nodes (95): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+87 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (85): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace(), KnowledgeMotion (+77 more)

### Community 12 - "officeTime"
Cohesion: 0.08
Nodes (95): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+87 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (73): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentSubject(), catalogLine(), assertBriefingScope(), LOCAL_BINDINGS, contextPacket(), CODEX_DEFAULT_EFFORT (+65 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (91): assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, suppliedInstructionsBlock(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+83 more)

### Community 15 - "sanitize"
Cohesion: 0.05
Nodes (74): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+66 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (79): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus(), SlackDeliveryCard() (+71 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.04
Nodes (68): incidentsRoute(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+60 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (71): currentOutbox(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+63 more)

### Community 19 - "jiraBinding"
Cohesion: 0.07
Nodes (71): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+63 more)

### Community 20 - "StageResult"
Cohesion: 0.05
Nodes (72): currentBoundWorker(), readBoundRecovery(), readBoundResult(), findingsBlock(), namedRepairIds(), publishedClosingIssues(), DECISION_KINDS, needsDecision() (+64 more)

### Community 21 - "process.ts"
Cohesion: 0.05
Nodes (69): CitationSchema, SourceVersions, sourceVersions(), CompareMemory, compareMemory(), DeployedFixesInput, DISMISSAL_CITATIONS, DISMISSAL_REASON (+61 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (71): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest() (+63 more)

### Community 23 - "projects.ts"
Cohesion: 0.05
Nodes (74): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped() (+66 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (74): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+66 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (76): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+68 more)

### Community 26 - "superseded-wiki-pr.ts"
Cohesion: 0.07
Nodes (77): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+69 more)

### Community 27 - "GitHubDelivery"
Cohesion: 0.06
Nodes (54): Execute, installDependencies(), major(), removeAdoptedClone(), HarnessControl, withHarnessWork(), runHarnessStage(), harnessStageResult() (+46 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (56): featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+48 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.07
Nodes (53): citationFault(), inHistoryOf(), COMPARES_PER_PASS, comparison(), DeployedFixes, recordDeployedFixes(), sameRelease(), dismiss() (+45 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.06
Nodes (59): jiraChatPrompt(), movedHeadNote(), parksInJira(), jiraReadbackPrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+51 more)

### Community 31 - "deploy.ts"
Cohesion: 0.09
Nodes (56): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+48 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 33 - "github-delivery.ts"
Cohesion: 0.06
Nodes (52): BasePreflightBoardRetry, writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+44 more)

### Community 34 - "incidents.ts"
Cohesion: 0.06
Nodes (59): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+51 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (58): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+50 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (61): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+53 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "coordination.ts"
Cohesion: 0.05
Nodes (36): reconcileNoticeConfirmations(), interruptAdoptions(), savePickup(), dependencyCompletionKey(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched() (+28 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (61): original(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, captureRecipient() (+53 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.11
Nodes (51): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+43 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+43 more)

### Community 42 - "incidents.ts"
Cohesion: 0.07
Nodes (47): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+39 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (56): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+48 more)

### Community 44 - ".transaction"
Cohesion: 0.09
Nodes (35): approveFeature(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, helperTelemetry(), DELAYS (+27 more)

### Community 45 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (52): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+44 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (50): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+42 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (45): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+37 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.07
Nodes (50): dispatchExposure(), BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread() (+42 more)

### Community 50 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (48): coveredSubjects(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+40 more)

### Community 51 - "observe-prs.ts"
Cohesion: 0.07
Nodes (51): deliveryHumanHeld(), resumeProviderReviews(), mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge() (+43 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 53 - "jira-azure/issue-publication.ts"
Cohesion: 0.09
Nodes (21): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications() (+13 more)

### Community 54 - "ref_zod"
Cohesion: 0.07
Nodes (49): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+41 more)

### Community 55 - "dependency-bots/adopt.ts"
Cohesion: 0.08
Nodes (43): AlertContext, observeCoveredAlert(), fixedPrewriter(), adoptDependabot(), ALERT_GRACE_MS, DependabotAlert, dependabotAlert(), unansweredAlerts() (+35 more)

### Community 56 - "pilot-delivery.ts"
Cohesion: 0.11
Nodes (46): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+38 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.08
Nodes (48): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+40 more)

### Community 58 - "sanitizeObject"
Cohesion: 0.08
Nodes (43): archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+35 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (42): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+34 more)

### Community 60 - ".getEffect"
Cohesion: 0.11
Nodes (40): hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal(), activeEffectId(), resumeParked(), blockEffects(), intent() (+32 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (42): runningRevision(), runningRevision(), ROOT, runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+34 more)

### Community 62 - "provider-observation.ts"
Cohesion: 0.07
Nodes (43): az(), correlatedBuild(), currentEnvironmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines() (+35 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (45): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), redactEvidence(), assessResumes(), Standing, admitAssignmentResume() (+37 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (39): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+31 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.10
Nodes (41): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+33 more)

### Community 66 - "coordination-pump.ts"
Cohesion: 0.12
Nodes (40): channelNoticeAuthorized(), MergeNotifications, pendingCoveredBinding(), implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+32 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (37): ApproachSchema, captureMaintenanceStep(), closingPull(), sourceReview(), sourceReviewFindings, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+29 more)

### Community 68 - "EffectIntent"
Cohesion: 0.10
Nodes (29): Write, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher, number(), same() (+21 more)

### Community 69 - "features.ts"
Cohesion: 0.10
Nodes (37): normalizeRound(), FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase, FeaturePlanningActivation (+29 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 71 - "AgentDesk.tsx"
Cohesion: 0.09
Nodes (36): OfficeProposal, RetrospectiveRecord, WeeklyRollup, lessonDecisionState(), OutboxLessonDecision(), evidenceText(), field(), jsonString() (+28 more)

### Community 72 - "engine.ts"
Cohesion: 0.09
Nodes (33): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+25 more)

### Community 73 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (34): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+26 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (20): GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), QuotaGovernor (+12 more)

### Community 75 - "linked-pickup.ts"
Cohesion: 0.11
Nodes (35): deliveryIntakeBlocker(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), knownDependabotTracker() (+27 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (38): openPullInventory(), CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+30 more)

### Community 77 - "Role"
Cohesion: 0.12
Nodes (37): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+29 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 79 - "assignment-poll.ts"
Cohesion: 0.10
Nodes (29): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), SettleInputs, settleStoppedReviews(), sharedPullInventory() (+21 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+21 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (34): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+26 more)

### Community 83 - "own-work.ts"
Cohesion: 0.11
Nodes (33): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+25 more)

### Community 84 - "common.cjs"
Cohesion: 0.13
Nodes (19): assertActionableFinding(), CaptureRecipient, compareSource(), ArchiveBinding, canonical(), missingSourceKey(), ScanOrigin, scopeContains() (+11 more)

### Community 85 - "work.ts"
Cohesion: 0.09
Nodes (29): replacedReadback(), heldFor(), effectiveCause(), REPLACED, recoveryHeld(), recoveryWait(), informationalRecovery(), delays (+21 more)

### Community 86 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (32): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+24 more)

### Community 87 - "request.ts"
Cohesion: 0.12
Nodes (34): assertAutomationAuthority(), merge(), rebaseComment(), botOf(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox() (+26 more)

### Community 88 - "ControlStore"
Cohesion: 0.10
Nodes (14): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports (+6 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.10
Nodes (20): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+12 more)

### Community 90 - "Engine"
Cohesion: 0.07
Nodes (16): ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText(), section() (+8 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.10
Nodes (28): checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision (+20 more)

### Community 93 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 94 - "assign-unowned-issue.ts"
Cohesion: 0.12
Nodes (26): boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+18 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.12
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+18 more)

### Community 96 - "bot-redo/reconcile.ts"
Cohesion: 0.17
Nodes (29): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo() (+21 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (28): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+20 more)

### Community 98 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 99 - "vendor-readback-action.ts"
Cohesion: 0.11
Nodes (30): isHarperReadbackProofHold(), localReadActions, inspectHistoricalCommands(), bindOriginalComments(), readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+22 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "write-boundary.ts"
Cohesion: 0.12
Nodes (26): TrackerEffects, appCredential(), operatorRollbackCredential(), githubIdentity(), GitHubIdentityRuntime, discoveryAuthors(), appToken(), bindingOf() (+18 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (19): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 103 - "service-health.ts"
Cohesion: 0.12
Nodes (22): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+14 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (31): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+23 more)

### Community 105 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 106 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (19): [id, job, ...extra], project, [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+11 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "ITDeskBlockers.tsx"
Cohesion: 0.16
Nodes (20): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), itAgent(), itDiagnostics() (+12 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.14
Nodes (21): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+13 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.10
Nodes (25): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+17 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (29): closingIssues(), githubRefs(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref(), withoutFencedCode(), adjacency() (+21 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.13
Nodes (4): QuestionNotifications, recoveryReadProject(), Offices, markCaptureStart()

### Community 115 - "app-config.ts"
Cohesion: 0.14
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 116 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (18): ChatMarkdown(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText, DocumentPreview(), empty (+10 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (27): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+19 more)

### Community 118 - "offices.ts"
Cohesion: 0.12
Nodes (20): ConversationRetry, reconcileConversation(), leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+12 more)

### Community 119 - "github.ts"
Cohesion: 0.13
Nodes (17): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+9 more)

### Community 120 - "original-git.ts"
Cohesion: 0.18
Nodes (23): Classification, ClassifyInput, fetchMissingTips(), Execute, hasCommit(), isSha(), Options, shallowBoundaries() (+15 more)

### Community 121 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 122 - "reconcileGitHubWrite"
Cohesion: 0.16
Nodes (23): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+15 more)

### Community 123 - "marker-correction.ts"
Cohesion: 0.15
Nodes (23): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+15 more)

### Community 124 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (25): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+17 more)

### Community 125 - "inspect.ts"
Cohesion: 0.13
Nodes (22): supportedGh, checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant() (+14 more)

### Community 126 - "daily-cto.ts"
Cohesion: 0.12
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, applyGoalReview(), DailyResultSchema, DeliveryJob (+15 more)

### Community 127 - "state-parts.ts"
Cohesion: 0.14
Nodes (13): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow, SavedSelection (+5 more)

### Community 128 - "time-scope.ts"
Cohesion: 0.18
Nodes (22): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), midnight(), TicketDay (+14 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.10
Nodes (24): BARE_CREDENTIAL, URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+16 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (23): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.18
Nodes (22): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+14 more)

### Community 135 - "run.ts"
Cohesion: 0.16
Nodes (15): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, NOTIFY_HELPER, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions (+7 more)

### Community 136 - "time-ledger.ts"
Cohesion: 0.17
Nodes (17): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified(), Readback (+9 more)

### Community 137 - "merge-wiki-sync.cjs"
Cohesion: 0.18
Nodes (20): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+12 more)

### Community 138 - "marker-adoption.ts"
Cohesion: 0.18
Nodes (20): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, moveBranch(), admitMarkedPush() (+12 more)

### Community 139 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.18
Nodes (20): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+12 more)

### Community 140 - "features/commands.ts"
Cohesion: 0.26
Nodes (16): commandFeature(), reviewQuestions(), assertEnrollable(), confirmBrief(), applyHarnessAction(), HarnessActionInput, harnessQuestion(), recoveryPreconditions() (+8 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "queue-repairs.ts"
Cohesion: 0.21
Nodes (19): queueCIDiagnosis(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+11 more)

### Community 144 - "investigations/ledger.ts"
Cohesion: 0.21
Nodes (17): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), concernsInvestigation(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+9 more)

### Community 145 - "workflow-log/capture.ts"
Cohesion: 0.17
Nodes (15): auditGhOptions, logArchiveLimit, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image() (+7 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.17
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 150 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 151 - "GitHubOperations"
Cohesion: 0.19
Nodes (11): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, writerRefused(), writerSuccessor() (+3 more)

### Community 152 - "audit.ts"
Cohesion: 0.19
Nodes (18): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+10 more)

### Community 154 - "cms-source-coverage.ts"
Cohesion: 0.18
Nodes (16): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+8 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 157 - "viewer.js"
Cohesion: 0.33
Nodes (14): wikiInventoryClaim(), WikiInventoryClaimDisplaced, inventoryEffectSnapshot(), recoverableInventoryClaim(), subject(), redoFor(), observeInventoryWait(), requeue() (+6 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.15
Nodes (8): packedConsumerPnpmRepair(), sha256(), Body, DeploymentFenceState, CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.24
Nodes (12): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+4 more)

### Community 161 - "plans.cjs"
Cohesion: 0.22
Nodes (7): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 162 - "original-evidence.ts"
Cohesion: 0.19
Nodes (14): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+6 more)

### Community 163 - "evidence-artifacts.ts"
Cohesion: 0.29
Nodes (12): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+4 more)

### Community 164 - "json-layers.ts"
Cohesion: 0.23
Nodes (11): nonStringSpans(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt() (+3 more)

### Community 165 - "evidence.ts"
Cohesion: 0.24
Nodes (11): investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource() (+3 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.17
Nodes (14): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, decode(), instant, observation, positive, recordCmsHandoff() (+6 more)

### Community 167 - "draft-provenance.ts"
Cohesion: 0.24
Nodes (14): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+6 more)

### Community 168 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.23
Nodes (12): advanceFence(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes() (+4 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 175 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 176 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 177 - "retire-history.ts"
Cohesion: 0.21
Nodes (9): readHistoryScope(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), Admission, AdmissionKind, HistoryRetirement (+1 more)

### Community 178 - "return-marked-candidate.ts"
Cohesion: 0.36
Nodes (10): originalGit(), recordReturn(), short(), inspectReleaseMarkers(), carriesMarker(), releaseMarkerReturns(), packageChange(), observeWriterCheckout() (+2 more)

### Community 179 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 180 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 181 - "bareSpans"
Cohesion: 0.24
Nodes (11): apostropheEnd(), bareSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd(), nextAssignmentAt() (+3 more)

### Community 182 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 183 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.22
Nodes (5): file, folder, logs, root, qualify()

### Community 185 - "provider-limit-resolution.ts"
Cohesion: 0.33
Nodes (7): investigatesLimitRefusal(), PROVIDER_RECOVERED, providerLimitResolution(), refusedAtLimit(), exitFailure(), MONTHS, providerLimit()

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectById()

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 190 - "extract-worker.mjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 192 - "extract-worker.mjs"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `holdReason`, `digest`, `currentAssignment`, `covered-alert/observe.ts`, `officeTime`, `lesson-selection.ts`, `OfficeSnapshot`, `handsOff`, `PMQueue.tsx`, `worker-runtime.ts`, `decide-review.ts`, `sanitize`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `StageResult`, `process.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `GitHubDelivery`, `scheduled-captures.ts`, `dispatch-resume.ts`, `OfficeScene.tsx`, `deploy.ts`, `OfficeScene.tsx`, `github-delivery.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `coordination.ts`, `source-review-evidence.ts`, `pre-tool-command-inventory.py`, `pr-observation-graphql.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `.transaction`, `judge-resumes.ts`, `cms-handoff/capture.ts`, `blocker-followups.ts`, `run-accounting.ts`, `tracking-issue.ts`, `observe-prs.ts`, `pr-observation-graphql.ts`, `jira-azure/issue-publication.ts`, `ref_zod`, `dependency-bots/adopt.ts`, `pilot-delivery.ts`, `sanitizeObject`, `deploy-plan.ts`, `.getEffect`, `provider-observation.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `coordination-pump.ts`, `maintenance/maintenance.ts`, `EffectIntent`, `features.ts`, `engine.ts`, `retire-backlogged.ts`, `linked-pickup.ts`, `Role`, `ref_node_sqlite`, `assignment-poll.ts`, `ref_node_child_process`, `ticket-evidence.ts`, `own-work.ts`, `cost-ledger.ts`, `request.ts`, `scheduler.ts`, `Engine`, `indeterminate`, `assign-unowned-issue.ts`, `bot-redo/reconcile.ts`, `route-activation.ts`, `vendor-readback-action.ts`, `cost-ledger.ts`, `write-boundary.ts`, `observe-github-merges.ts`, `controller-runtime.ts`, `ITDeskBlockers.tsx`, `session-bridge.ts`, `session-context-client.ts`, `offices.ts`, `github.ts`, `original-git.ts`, `reconcileGitHubWrite`, `marker-correction.ts`, `accessibility-sources.ts`, `inspect.ts`, `daily-cto.ts`, `state-parts.ts`, `time-scope.ts`, `jira-attempts.ts`, `run.ts`, `time-ledger.ts`, `marker-adoption.ts`, `features/commands.ts`, `on-merge-sync.cjs`, `queue-repairs.ts`, `investigations/ledger.ts`, `refresh-issue-state.cjs`, `GitHubOperations`, `viewer.js`, `source-review-boundary.ts`, `plans.cjs`, `original-evidence.ts`, `evidence-artifacts.ts`, `evidence.ts`, `cms-handoff/ledger.ts`, `draft-provenance.ts`, `push-credentials.ts`, `retire-history.ts`, `return-marked-candidate.ts`, `closeout-supervision-proof.ts`, `SessionBridge`, `pr-conversation-comment.ts`, `provider-limit-resolution.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.03399390703707055 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `holdReason`, `digest`, `currentAssignment`, `covered-alert/observe.ts`, `OfficeSnapshot`, `handsOff`, `PMQueue.tsx`, `marker-adoption.ts`, `readiness/failed-check-diagnosis.ts`, `worker-runtime.ts`, `decide-review.ts`, `queue-repairs.ts`, `sanitize`, `officeTime`, `pilot-delivery.ts`, `refresh-issue-state.cjs`, `StageResult`, `process.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `GitHubDelivery`, `viewer.js`, `github-delivery.ts`, `original-evidence.ts`, `scheduled-work.ts`, `coordination.ts`, `draft-provenance.ts`, `pre-tool-command-inventory.py`, `blocker-followups.ts`, `tracking-issue.ts`, `observe-prs.ts`, `return-marked-candidate.ts`, `closeout-supervision-proof.ts`, `dependency-bots/adopt.ts`, `pilot-delivery.ts`, `call-scope.ts`, `.getEffect`, `resume-arrivals.ts`, `coordination-pump.ts`, `session-snapshot-cleanup.ts`, `retire-backlogged.ts`, `linked-pickup.ts`, `recovery-read-scope.ts`, `own-work.ts`, `request.ts`, `scheduler.ts`, `bot-redo/reconcile.ts`, `archive-plan.cjs`, `cost-ledger.ts`, `original-git.ts`, `reconcileGitHubWrite`, `marker-correction.ts`, `inspect.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.02925139741435479 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `holdReason`, `shared.ts`, `digest`, `currentAssignment`, `officeTime`, `lesson-selection.ts`, `time-ledger.ts`, `PMQueue.tsx`, `worker-runtime.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `refresh-issue-state.cjs`, `StageResult`, `jiraBinding`, `GitHubOperations`, `delivery-retry.ts`, `superseded-wiki-pr.ts`, `GitHubDelivery`, `scheduled-captures.ts`, `dispatch-resume.ts`, `deploy.ts`, `session-scope.ts`, `github-delivery.ts`, `coordination.ts`, `source-review-evidence.ts`, `pre-tool-command-inventory.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `.transaction`, `deploy-command.ts`, `cms-handoff/capture.ts`, `tracking-issue.ts`, `pr-observation-graphql.ts`, `jira-azure/issue-publication.ts`, `ref_zod`, `pr-conversation-comment.ts`, `pilot-delivery.ts`, `call-scope.ts`, `sanitizeObject`, `deploy-plan.ts`, `SessionBridge`, `deploy-plan.ts`, `provider-observation.ts`, `reconcile-merges.cjs`, `EffectIntent`, `maintenance/maintenance.ts`, `engine.ts`, `retire-backlogged.ts`, `deploy-plan.ts`, `ref_node_sqlite`, `ref_node_child_process`, `common.cjs`, `cost-ledger.ts`, `scheduler.ts`, `Engine`, `vendor-readback-action.ts`, `cost-ledger.ts`, `observe-github-merges.ts`, `service-health.ts`, `controller-runtime.ts`, `session-bridge.ts`, `offices.ts`, `github.ts`, `original-git.ts`, `marker-correction.ts`, `accessibility-sources.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04532467532467532 - nodes in this community are weakly interconnected._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.04159808469250337 - nodes in this community are weakly interconnected._