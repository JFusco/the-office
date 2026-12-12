# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1723 files · ~763,455 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9385 nodes · 43176 edges · 204 communities (195 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10a20868`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- cx
- digest
- owned-artifact.ts
- index.tsx
- HistoryRefusal
- agents.ts
- lesson-selection.ts
- OfficeSnapshot
- run-retrospective.ts
- currentAssignment
- MapView.tsx
- officeTime
- shared.ts
- decide-review.ts
- jira-azure/workflow.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- assign-unowned-issue.ts
- .transaction
- MaintenanceRun
- stopped-record.ts
- assignments.ts
- hasUncertainEffects
- metadata-recheck-cards.ts
- worker-runtime.ts
- routing.ts
- features/workflow.ts
- writer-admission.ts
- daily-cto.ts
- deploy.ts
- OfficeScene.tsx
- holdReason
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- ticket-evidence.ts
- source-review-evidence.ts
- linked-pickup.ts
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- lesson-issue-ready.ts
- incidents/routes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- run-accounting.ts
- EffectIntent
- assignment-poll.ts
- command
- run.ts
- local-history.ts
- StateParts
- features/commands.ts
- call-scope.ts
- rate-limit-samples.ts
- time-scope.ts
- covered-alert/observe.ts
- deploy-plan.ts
- project-bindings.ts
- project-graphql.ts
- scheduled-captures.ts
- record-trigger.ts
- control-store.ts
- brain-maintenance.ts
- record-trigger.ts
- features.ts
- TelemetryPanel.tsx
- source-scan-archive.ts
- Coordinator
- retire-bot-closed-pr.ts
- identity-runtime.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- ref_zod
- accessibility-sources.ts
- backup-stores.ts
- own-work.ts
- return-marked-candidate.ts
- write-boundary.ts
- controller-runtime.ts
- publish-pr.ts
- it-specialist.ts
- ControlStore
- scheduler.ts
- OfficeSnapshot
- indeterminate
- jiraBinding
- common.cjs
- knowledge.ts
- jira-azure/issue-publication.ts
- merge-wiki-sync.cjs
- bot-redo/reconcile.ts
- clock.ts
- sanitize
- observe-github-merges.ts
- accept-stage-result.ts
- handsOff
- service-health.ts
- credential-spans.ts
- recover-it-handoff.ts
- pre-push-boundary.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- GitHubOperations
- RecoveryReadEvidence
- session-bridge.ts
- timed-statements.ts
- routing.cjs
- session-context-client.ts
- vendor-handoff.ts
- judge-resumes.ts
- on-merge-sync.cjs
- continue-ownership-read.ts
- work.ts
- original-git.ts
- archive-plan.cjs
- .emit
- cms-handoff/ledger.ts
- resume-control.ts
- draft-provenance.ts
- contract.ts
- resume-after-sign-in.ts
- cost-ledger.ts
- poll-timings.ts
- IncidentLedger
- session-bridge.ts
- harness-baseline.ts
- vendor-readback-action.ts
- jira-stage.ts
- change-scope.ts
- retire-backlogged.ts
- validate_wiki_pr_body.cjs
- json-layers.ts
- conversations/conversations.ts
- request.ts
- call-ledger.ts
- session-context-file.ts
- bare-value.ts
- security.ts
- history-budget.ts
- session-scope.ts
- LoadingState
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- statusField
- telemetry/report.ts
- continueAccessOnlyPlan
- quota-writer-attribution.ts
- quota-governor.ts
- github-delivery.ts
- genuineGap
- source-review-boundary.ts
- command-registry.ts
- ref_node_child_process
- outbox.ts
- model-routes.ts
- restoreInPlace
- .getEffect
- push-credentials.ts
- projects.ts
- excerpts.ts
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- commit-object.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- readOriginalWriter
- read-only-stop.ts
- bounded-diagnostics.ts
- process.ts
- conflict-refresh-budget.ts
- unblock-brief.ts
- evidence-text.ts
- highestStableAtLeast
- pre-tool-vendor-readback.ts
- admit-improvement.ts
- TechnicalReviewRuntime
- packed-consumer-pnpm.ts
- coordination.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- remove-candidate.ts
- reuse-quality.mjs
- extract-worker.mjs
- workflow-log/capture.ts
- harnessDelivers
- unit-test-scope.mjs
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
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
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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

## Communities (204 total, 9 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 1 - "cx"
Cohesion: 0.11
Nodes (37): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+29 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (112): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+104 more)

### Community 3 - "owned-artifact.ts"
Cohesion: 0.22
Nodes (10): BoundedBytes, byteIdentity(), done(), readBoundedBytesNoFollowSync(), readBoundedNoFollow(), reasonOf(), HELPER_STDOUT_MAX_BYTES, BinaryFileIdentity (+2 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (94): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), authors, LinkedFeatures(), QuestionRound(), LearningCoverage(), lessonIssueFeedback() (+86 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.11
Nodes (37): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+29 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (62): ConversationResultSchema, followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema (+54 more)

### Community 7 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (52): guidanceExcerpt(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+44 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (102): packageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, withoutIdentifiers() (+94 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (42): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+34 more)

### Community 10 - "currentAssignment"
Cohesion: 0.05
Nodes (93): readBoundResult(), inspect(), unreplayableQuotaWriter(), hasOrdinaryLaneWrite(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized (+85 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (78): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+70 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (102): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+94 more)

### Community 13 - "shared.ts"
Cohesion: 0.02
Nodes (154): ConversationRetry, NOT_AT_TARGET, readQuotaCandidate(), outputs, ReleasedBy, readBackSavedDraftUpdates(), candidateIdentity(), candidateSlug() (+146 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (90): APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview(), verifyQuotaWriterReview() (+82 more)

### Community 15 - "jira-azure/workflow.ts"
Cohesion: 0.06
Nodes (22): ResumeProject, AzureMonitor, applyIntakeObservation(), checkMail(), drainMail(), requestMail(), Carried, findingsOwedToRetest() (+14 more)

### Community 16 - "App.tsx"
Cohesion: 0.06
Nodes (48): keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), App(), BrainWorkspace, CONNECTION (+40 more)

### Community 17 - "index.ts"
Cohesion: 0.04
Nodes (77): settleIncidents(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+69 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (68): coveredAuthority(), dependencyEligibility(), canonical(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, assessResumes(), Standing (+60 more)

### Community 19 - "assign-unowned-issue.ts"
Cohesion: 0.13
Nodes (26): DependencyBot, boundDashboard(), dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+18 more)

### Community 20 - ".transaction"
Cohesion: 0.09
Nodes (30): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+22 more)

### Community 21 - "MaintenanceRun"
Cohesion: 0.08
Nodes (34): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+26 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome (+56 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (27): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+19 more)

### Community 24 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (113): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim() (+105 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (89): effectIdGuard(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+81 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (40): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), lessonPurpose(), catalogLine(), assertBriefingScope() (+32 more)

### Community 27 - "routing.ts"
Cohesion: 0.11
Nodes (23): LOCAL_BINDINGS, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+15 more)

### Community 28 - "features/workflow.ts"
Cohesion: 0.07
Nodes (64): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+56 more)

### Community 29 - "writer-admission.ts"
Cohesion: 0.16
Nodes (31): FixedObservation, OwnerInventory, implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), originalAlertClaimRows() (+23 more)

### Community 30 - "daily-cto.ts"
Cohesion: 0.09
Nodes (28): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyReviewPrompt(), applyGoalReview(), DailyResultSchema (+20 more)

### Community 31 - "deploy.ts"
Cohesion: 0.11
Nodes (47): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, deploy(), DEPLOY_STEPS (+39 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (63): PORTRAIT, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+55 more)

### Community 33 - "holdReason"
Cohesion: 0.04
Nodes (206): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+198 more)

### Community 34 - "incidents.ts"
Cohesion: 0.07
Nodes (63): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+55 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (47): dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+39 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+46 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (21): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+13 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (60): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+52 more)

### Community 40 - "linked-pickup.ts"
Cohesion: 0.09
Nodes (41): deliveryIntakeBlocker(), hasTriagePromotion(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues() (+33 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (65): disqualifiedPlacements, initialBacklogStatus(), boardReadFailure(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue() (+57 more)

### Community 42 - "intent.ts"
Cohesion: 0.13
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (89): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+81 more)

### Community 44 - "lesson-issue-ready.ts"
Cohesion: 0.19
Nodes (16): HISTORICAL_ASSIGNEE, fileLessonIssue(), find(), verify(), verifyIdentity(), lessonIssueBody(), lessonIssueMarker(), firstLane() (+8 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (55): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+47 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.06
Nodes (63): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+55 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (31): projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), acceptedCompletionResolution(), investigationCandidates() (+23 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.07
Nodes (45): BoundedRead, CompletionReader, CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS (+37 more)

### Community 50 - "EffectIntent"
Cohesion: 0.08
Nodes (39): Write, FeaturePublisher, PublicationReceipt, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher (+31 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (50): AdmissionOwners, matchingOwner(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+42 more)

### Community 52 - "command"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 53 - "run.ts"
Cohesion: 0.09
Nodes (33): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence() (+25 more)

### Community 54 - "local-history.ts"
Cohesion: 0.13
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 55 - "StateParts"
Cohesion: 0.29
Nodes (3): PartRow, partSize(), StateParts

### Community 56 - "features/commands.ts"
Cohesion: 0.12
Nodes (33): commandFeature(), reviewQuestions(), assertEnrollable(), currentApproval(), featureGate(), predecessorComplete(), reserveReplacement(), classifyFeatureFailure() (+25 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.10
Nodes (37): failed(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner(), currentGitHubOperation() (+29 more)

### Community 58 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (26): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+18 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 60 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (86): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, matchesCoveredCloseIntent() (+78 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (39): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+31 more)

### Community 62 - "project-bindings.ts"
Cohesion: 0.07
Nodes (52): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+44 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.09
Nodes (63): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+55 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (80): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+72 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+30 more)

### Community 66 - "control-store.ts"
Cohesion: 0.17
Nodes (9): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema(), DailyCTOSummary (+1 more)

### Community 67 - "brain-maintenance.ts"
Cohesion: 0.11
Nodes (23): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+15 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselined(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId(), MaintenanceCandidate (+29 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (38): FeaturePlanningConfig, normalizeRound(), FeatureAttempt, FeatureHandoff, FeatureHarnessOption, FeatureOption, FeaturePhase, FeaturePlanningActivation (+30 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+31 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+13 more)

### Community 72 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 73 - "retire-bot-closed-pr.ts"
Cohesion: 0.18
Nodes (21): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+13 more)

### Community 74 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (27): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+19 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (52): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+44 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (44): openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record (+36 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.08
Nodes (60): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+52 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.06
Nodes (58): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+50 more)

### Community 79 - "ref_zod"
Cohesion: 0.15
Nodes (11): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext, Health (+3 more)

### Community 80 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (44): qualify(), captureMaintenanceStep(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+36 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.08
Nodes (42): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+34 more)

### Community 82 - "own-work.ts"
Cohesion: 0.13
Nodes (24): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+16 more)

### Community 83 - "return-marked-candidate.ts"
Cohesion: 0.11
Nodes (37): readSuffix(), applyCorrection(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf() (+29 more)

### Community 84 - "write-boundary.ts"
Cohesion: 0.07
Nodes (70): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+62 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (15): projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController() (+7 more)

### Community 86 - "publish-pr.ts"
Cohesion: 0.10
Nodes (33): retryRead(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict, boardRecoveryDraft(), savedPublication() (+25 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.08
Nodes (38): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor() (+30 more)

### Community 88 - "ControlStore"
Cohesion: 0.12
Nodes (11): DailyCTO, EvidenceRequestConflict, reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING, waitingReport() (+3 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.13
Nodes (14): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 90 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (53): assignmentDiagnostics(), diagnosticContext(), knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek() (+45 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "jiraBinding"
Cohesion: 0.07
Nodes (73): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+65 more)

### Community 93 - "common.cjs"
Cohesion: 0.12
Nodes (28): connections(), fs, main(), path, fs, main(), parse(), path (+20 more)

### Community 94 - "knowledge.ts"
Cohesion: 0.04
Nodes (60): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), deliveryMetrics(), median(), learningMetrics() (+52 more)

### Community 95 - "jira-azure/issue-publication.ts"
Cohesion: 0.15
Nodes (8): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "bot-redo/reconcile.ts"
Cohesion: 0.19
Nodes (25): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), restoreRedos(), awaitOutcome(), BOT_LOGIN (+17 more)

### Community 98 - "clock.ts"
Cohesion: 0.17
Nodes (18): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), lastFriday(), dailyReviewDate() (+10 more)

### Community 99 - "sanitize"
Cohesion: 0.17
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (89): currentBoundWorker(), readBoundRecovery(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+81 more)

### Community 102 - "handsOff"
Cohesion: 0.10
Nodes (56): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+48 more)

### Community 103 - "service-health.ts"
Cohesion: 0.10
Nodes (26): githubAuthError(), quotaLow(), quotaDeferred(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow() (+18 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 105 - "recover-it-handoff.ts"
Cohesion: 0.30
Nodes (16): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+8 more)

### Community 106 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "GitHubOperations"
Cohesion: 0.17
Nodes (13): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, validateGitHubIssue(), writerRefused() (+5 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 112 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.12
Nodes (5): QuestionNotifications, mirrorOfficeKnowledge(), InFlightOperations, deliveryTeamQueue(), Offices

### Community 115 - "vendor-handoff.ts"
Cohesion: 0.18
Nodes (16): closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+8 more)

### Community 116 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 118 - "continue-ownership-read.ts"
Cohesion: 0.19
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+9 more)

### Community 119 - "work.ts"
Cohesion: 0.12
Nodes (21): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+13 more)

### Community 120 - "original-git.ts"
Cohesion: 0.18
Nodes (27): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+19 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.04
Nodes (74): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+66 more)

### Community 123 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (26): captureEvidence, CmsHandoffObservation, instant, observation, positive, sha256, cmsIssueOwner, cmsSourceHandoffPolicy (+18 more)

### Community 124 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 125 - "draft-provenance.ts"
Cohesion: 0.19
Nodes (18): maintenanceVerifiedDraft(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need() (+10 more)

### Community 126 - "contract.ts"
Cohesion: 0.25
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 127 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.07
Nodes (51): NOT_LANDED_SETTLE_MS, operatorRollbackCredential(), savedCredential(), selectGitHubWriter(), costLedger(), summary(), COST_FIELD, COST_OPERATION (+43 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "IncidentLedger"
Cohesion: 0.09
Nodes (36): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+28 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "vendor-readback-action.ts"
Cohesion: 0.13
Nodes (28): maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject, SubjectStepResult, ticketSubject() (+20 more)

### Community 134 - "jira-stage.ts"
Cohesion: 0.05
Nodes (67): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, defaultPickupStatus(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, waitingStep() (+59 more)

### Community 135 - "change-scope.ts"
Cohesion: 0.13
Nodes (30): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+22 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.24
Nodes (12): initialBacklog(), initialManualStart(), assertMayMutate(), needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED (+4 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "json-layers.ts"
Cohesion: 0.25
Nodes (10): unitsFrom(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE (+2 more)

### Community 139 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (55): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+47 more)

### Community 140 - "request.ts"
Cohesion: 0.16
Nodes (24): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+16 more)

### Community 141 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 143 - "bare-value.ts"
Cohesion: 0.25
Nodes (13): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+5 more)

### Community 144 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 145 - "history-budget.ts"
Cohesion: 0.19
Nodes (9): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, moveBranch(), Execute (+1 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "LoadingState"
Cohesion: 0.09
Nodes (36): ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments() (+28 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 150 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 151 - "statusField"
Cohesion: 0.11
Nodes (43): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+35 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 153 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 154 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+14 more)

### Community 155 - "quota-governor.ts"
Cohesion: 0.27
Nodes (6): CORE_RESERVE, noQuotaHold, PROBE_INTERVAL_MS, QuotaGovernor, RefusalDeadline, Resource

### Community 156 - "github-delivery.ts"
Cohesion: 0.03
Nodes (129): writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, assertDeliveryMayMutate(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+121 more)

### Community 157 - "genuineGap"
Cohesion: 0.21
Nodes (12): apostropheEnd(), credentialSpans(), genuineGap(), labelBefore(), nameEnd(), nextAssignmentAt(), nonStringSpans(), ordered() (+4 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (16): priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 161 - "outbox.ts"
Cohesion: 0.09
Nodes (36): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+28 more)

### Community 162 - "model-routes.ts"
Cohesion: 0.21
Nodes (10): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), validModelSetting(), DEVELOPER_EFFORT (+2 more)

### Community 163 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 164 - ".getEffect"
Cohesion: 0.08
Nodes (53): quotaEffects(), readQuotaEffects(), laneWrite(), hasLaneEffect(), readBackLegacyLane(), Route, originalBoardWrite(), settleOriginalBoard() (+45 more)

### Community 165 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 166 - "projects.ts"
Cohesion: 0.05
Nodes (72): project, [projectId, jobId, ...extra], [id, job, ...extra], project, [cmd,...rawArgs], AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt (+64 more)

### Community 167 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.06
Nodes (60): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+52 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "readOriginalWriter"
Cohesion: 0.27
Nodes (9): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+1 more)

### Community 175 - "read-only-stop.ts"
Cohesion: 0.36
Nodes (7): NO_RESULT_RECEIPT, readOnlyFailure(), Run, stoppedReadFailure(), StoppedReadTicket, WROTE_NOTHING, wroteNothing()

### Community 176 - "bounded-diagnostics.ts"
Cohesion: 0.40
Nodes (5): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 177 - "process.ts"
Cohesion: 0.18
Nodes (15): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+7 more)

### Community 178 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 179 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 180 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 181 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 182 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (41): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+33 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (22): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+14 more)

### Community 186 - "coordination.ts"
Cohesion: 0.12
Nodes (31): admitQueuedReview(), reviewAdmission(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, PrerequisitesSchema (+23 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "remove-candidate.ts"
Cohesion: 0.18
Nodes (18): recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+10 more)

### Community 191 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (35): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+27 more)

### Community 195 - "harnessDelivers"
Cohesion: 0.10
Nodes (44): quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+36 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `owner-merged-stopped.ts`, `digest`, `HistoryRefusal`, `agents.ts`, `lesson-selection.ts`, `run-retrospective.ts`, `currentAssignment`, `decide-review.ts`, `jira-azure/workflow.ts`, `index.ts`, `resume-arrivals.ts`, `assign-unowned-issue.ts`, `.transaction`, `MaintenanceRun`, `stopped-record.ts`, `assignments.ts`, `hasUncertainEffects`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `routing.ts`, `features/workflow.ts`, `writer-admission.ts`, `daily-cto.ts`, `deploy.ts`, `OfficeScene.tsx`, `holdReason`, `incidents.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `ticket-evidence.ts`, `source-review-evidence.ts`, `linked-pickup.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `lesson-issue-ready.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `run-accounting.ts`, `EffectIntent`, `assignment-poll.ts`, `command`, `run.ts`, `StateParts`, `features/commands.ts`, `time-scope.ts`, `covered-alert/observe.ts`, `project-bindings.ts`, `project-graphql.ts`, `scheduled-captures.ts`, `control-store.ts`, `brain-maintenance.ts`, `record-trigger.ts`, `retire-bot-closed-pr.ts`, `identity-runtime.ts`, `trial-comment.ts`, `jira-time.ts`, `accessibility-sources.ts`, `own-work.ts`, `return-marked-candidate.ts`, `write-boundary.ts`, `controller-runtime.ts`, `publish-pr.ts`, `it-specialist.ts`, `scheduler.ts`, `OfficeSnapshot`, `indeterminate`, `jiraBinding`, `knowledge.ts`, `jira-azure/issue-publication.ts`, `bot-redo/reconcile.ts`, `clock.ts`, `sanitize`, `observe-github-merges.ts`, `accept-stage-result.ts`, `handsOff`, `recover-it-handoff.ts`, `GitHubOperations`, `session-bridge.ts`, `session-context-client.ts`, `vendor-handoff.ts`, `judge-resumes.ts`, `continue-ownership-read.ts`, `original-git.ts`, `.emit`, `cms-handoff/ledger.ts`, `draft-provenance.ts`, `resume-after-sign-in.ts`, `cost-ledger.ts`, `IncidentLedger`, `session-bridge.ts`, `vendor-readback-action.ts`, `jira-stage.ts`, `retire-backlogged.ts`, `conversations/conversations.ts`, `request.ts`, `history-budget.ts`, `statusField`, `github-delivery.ts`, `source-review-boundary.ts`, `outbox.ts`, `.getEffect`, `push-credentials.ts`, `audit.ts`, `process.ts`, `pre-tool-vendor-readback.ts`, `admit-improvement.ts`, `coordination.ts`, `remove-candidate.ts`, `workflow-log/capture.ts`, `harnessDelivers`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.10633484162895927 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `owner-merged-stopped.ts`, `digest`, `HistoryRefusal`, `vendor-readback-action.ts`, `retire-backlogged.ts`, `OfficeSnapshot`, `currentAssignment`, `conversations/conversations.ts`, `request.ts`, `officeTime`, `decide-review.ts`, `history-budget.ts`, `resume-arrivals.ts`, `MaintenanceRun`, `stopped-record.ts`, `statusField`, `hasUncertainEffects`, `metadata-recheck-cards.ts`, `routing.ts`, `github-delivery.ts`, `writer-admission.ts`, `outbox.ts`, `holdReason`, `scheduled-work.ts`, `.getEffect`, `linked-pickup.ts`, `audit.ts`, `pilot-delivery.ts`, `conflict-refresh-budget.ts`, `assignment-poll.ts`, `call-scope.ts`, `coordination.ts`, `covered-alert/observe.ts`, `remove-candidate.ts`, `project-graphql.ts`, `workflow-log/capture.ts`, `harnessDelivers`, `record-trigger.ts`, `retire-bot-closed-pr.ts`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `trial-comment.ts`, `return-marked-candidate.ts`, `publish-pr.ts`, `it-specialist.ts`, `scheduler.ts`, `OfficeSnapshot`, `bot-redo/reconcile.ts`, `observe-github-merges.ts`, `accept-stage-result.ts`, `handsOff`, `original-git.ts`, `.emit`, `draft-provenance.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05423539278725189 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `IncidentLedger`, `session-bridge.ts`, `agents.ts`, `change-scope.ts`, `retire-backlogged.ts`, `request.ts`, `shared.ts`, `jira-azure/workflow.ts`, `index.ts`, `assign-unowned-issue.ts`, `.transaction`, `MaintenanceRun`, `statusField`, `assignments.ts`, `hasUncertainEffects`, `worker-runtime.ts`, `routing.ts`, `features/workflow.ts`, `github-delivery.ts`, `deploy.ts`, `command-registry.ts`, `holdReason`, `projects.ts`, `ticket-evidence.ts`, `source-review-evidence.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `lesson-issue-ready.ts`, `incidents/routes.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `process.ts`, `EffectIntent`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `coordination.ts`, `rate-limit-samples.ts`, `deploy-plan.ts`, `remove-candidate.ts`, `project-graphql.ts`, `project-bindings.ts`, `harnessDelivers`, `brain-maintenance.ts`, `source-scan-archive.ts`, `identity-runtime.ts`, `jira-time.ts`, `accessibility-sources.ts`, `controller-runtime.ts`, `publish-pr.ts`, `jiraBinding`, `jira-azure/issue-publication.ts`, `clock.ts`, `service-health.ts`, `GitHubOperations`, `session-bridge.ts`, `vendor-handoff.ts`, `continue-ownership-read.ts`, `original-git.ts`, `.emit`, `cms-handoff/ledger.ts`, `resume-control.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04532891100055279 - nodes in this community are weakly interconnected._
- **Should `HistoryRefusal` be split into smaller, more focused modules?**
  _Cohesion score 0.11450980392156863 - nodes in this community are weakly interconnected._