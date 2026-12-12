# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1723 files · ~763,210 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9384 nodes · 43162 edges · 201 communities (193 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef25d85a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- implementation-recovery.ts
- metadata-admission.ts
- owned-artifact.ts
- index.tsx
- HistoryRefusal
- agents.ts
- knowledge.ts
- OfficeSnapshot
- run-retrospective.ts
- board-preflight.ts
- MapView.tsx
- officeTime
- ref_node_path
- decide-review.ts
- TicketJob
- App.tsx
- index.ts
- resume-arrivals.ts
- tracking-issue.ts
- .transaction
- retired-completion.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- currentAssignment
- features/workflow.ts
- writer-admission.ts
- pr-body.ts
- deploy.ts
- OfficeScene.tsx
- artifact
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- holdReason
- source-review-evidence.ts
- dependabot-tracker-timeline.ts
- pr-observation-graphql.ts
- ownedPath
- ticket-stage-runner.ts
- requests.ts
- incidents/routes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- telemetry.ts
- EffectIntent
- dependency-bots/adopt.ts
- ticket-evidence.ts
- run.ts
- run-accounting.ts
- state-parts.ts
- pilot-delivery.ts
- call-scope.ts
- rate-limit-samples.ts
- time-scope.ts
- covered-alert/observe.ts
- deploy-plan.ts
- provider-observation.ts
- activeEffectId
- scheduled-captures.ts
- record-trigger.ts
- control-store.ts
- maintenance/maintenance.ts
- record-trigger.ts
- features.ts
- TimeBook.tsx
- source-scan-archive.ts
- evidence-artifacts.ts
- jira-reads.ts
- identity-runtime.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- deployment-fence.ts
- accessibility-sources.ts
- backup-stores.ts
- Ticket
- marker-correction.ts
- app-config.ts
- controller-runtime.ts
- publish-pr.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- shared.ts
- indeterminate
- jiraBinding
- common.cjs
- weekly-rollup.ts
- jira-azure/issue-publication.ts
- merge-wiki-sync.cjs
- github-readiness.ts
- vendor-readback-ownership.ts
- follow-production.ts
- observe-github-merges.ts
- accept-stage-result.ts
- assignment-poll.ts
- service-health.ts
- credential-spans.ts
- write-boundary.ts
- record-push.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- .getEffect
- RecoveryReadEvidence
- session-bridge.ts
- timed-statements.ts
- routing.cjs
- session-context-client.ts
- project-binding-blocks.ts
- work.ts
- on-merge-sync.cjs
- digest
- draft-retry.ts
- original-git.ts
- archive-plan.cjs
- Engine
- cms-source-coverage.ts
- redact-evidence.ts
- draft-provenance.ts
- lesson-selection.ts
- resume-after-sign-in.ts
- cost-ledger.ts
- poll-timings.ts
- service-ticks.ts
- session-bridge.ts
- harness-baseline.ts
- vendor-readback-action.ts
- jira-stage.ts
- change-scope.ts
- .emit
- validate_wiki_pr_body.cjs
- backup-stores.ts
- sanitize
- proof-comment.ts
- park-unadmitted-metadata.ts
- session-context-file.ts
- unsent-time.ts
- security.ts
- Execute
- session-scope.ts
- OfficeConfigView.tsx
- recorded-gh-command.ts
- useOfficePreferences.ts
- plans.cjs
- github-delivery.ts
- telemetry/report.ts
- continue-access-only-plan.ts
- ref_zod
- scope-repair-resume.ts
- deliveryInputSha256
- route-activation.ts
- source-review-boundary.ts
- process.ts
- ref_node_child_process
- github-progress-action.ts
- incident-command.ts
- restoreInPlace
- Store
- link-draft-issue.ts
- OfficeProject
- excerpts.ts
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- jira-attempts.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- server/cli.ts
- route-entry.ts
- spawn-command.ts
- hasUncertainEffects
- LiveSession
- sanitizeObject
- admit-improvement.ts
- judge-resumes.ts
- coordination.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- retire-backlogged.ts
- reuse-quality.mjs
- extract-worker.mjs
- transport.ts
- restart-writer.ts
- unit-test-scope.mjs
- readOwnedSessionArtifact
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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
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

## Communities (201 total, 8 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.12
Nodes (30): mergedByOwner(), mergedByOfficeBot(), ownerMerged(), completedPRReview(), completedPRReviews(), completedPreparation(), continuationWorktree(), dependencyVersion() (+22 more)

### Community 1 - "implementation-recovery.ts"
Cohesion: 0.09
Nodes (47): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+39 more)

### Community 2 - "metadata-admission.ts"
Cohesion: 0.06
Nodes (98): recoverMetadataPark(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), assertAttestedSelection() (+90 more)

### Community 3 - "owned-artifact.ts"
Cohesion: 0.26
Nodes (9): BoundedBytes, byteIdentity(), done(), readBoundedBytesNoFollowSync(), readBoundedNoFollow(), reasonOf(), BinaryFileIdentity, ObserveBinaryWrite (+1 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (110): OfficeProposal, RetrospectiveRecord, WeeklyRollup, lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+102 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (58): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+50 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (75): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema (+67 more)

### Community 7 - "knowledge.ts"
Cohesion: 0.06
Nodes (44): curateLesson(), Curation, CurationAction, mergeEvidence(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection (+36 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (89): metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, WriterReads, stoppedDeliveryTitle(), writerOutbox(), checkpointSuperseded(), REOBSERVED (+81 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (65): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+57 more)

### Community 10 - "board-preflight.ts"
Cohesion: 0.10
Nodes (57): hasOrdinaryLaneWrite(), ordinaryLaneWrite(), shown(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt() (+49 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (97): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+89 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (122): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+114 more)

### Community 13 - "ref_node_path"
Cohesion: 0.06
Nodes (58): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), SessionRoots (+50 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (91): RefusalPickupParkFailure, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+83 more)

### Community 15 - "TicketJob"
Cohesion: 0.06
Nodes (45): Execute, installDependencies(), major(), removeAdoptedClone(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions() (+37 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (77): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, itHandoffStanding(), slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+69 more)

### Community 17 - "index.ts"
Cohesion: 0.04
Nodes (70): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+62 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (65): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+57 more)

### Community 19 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (44): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+36 more)

### Community 20 - ".transaction"
Cohesion: 0.06
Nodes (56): ConversationRetry, reconcileConversation(), packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS (+48 more)

### Community 21 - "retired-completion.ts"
Cohesion: 0.13
Nodes (19): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+11 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (69): capabilityBlockedReviews(), latestReviews(), projectOutbox(), item(), syncOutbox(), sameOwnerSteps(), decidedFor(), WriterEvidence (+61 more)

### Community 23 - "assignments.ts"
Cohesion: 0.07
Nodes (43): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+35 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (48): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+40 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.05
Nodes (115): exhaustBasePreflight(), enterBoundRetry(), parentPrerequisite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneName() (+107 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (70): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), lessonPurpose(), selectLessons(), catalogLine(), assertBriefingScope() (+62 more)

### Community 27 - "currentAssignment"
Cohesion: 0.08
Nodes (42): basePreflightClaim(), liveBasePreflightClaim(), inspect(), pendingQuotaWriter(), activeRetry(), assertNoModelFallback(), notOwned(), coveredAuthority() (+34 more)

### Community 28 - "features/workflow.ts"
Cohesion: 0.06
Nodes (71): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges() (+63 more)

### Community 29 - "writer-admission.ts"
Cohesion: 0.14
Nodes (32): pendingCoveredBinding(), retiredStageClaim(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+24 more)

### Community 30 - "pr-body.ts"
Cohesion: 0.30
Nodes (10): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+2 more)

### Community 31 - "deploy.ts"
Cohesion: 0.11
Nodes (43): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), deployJournalPath() (+35 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (63): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+55 more)

### Community 33 - "artifact"
Cohesion: 0.06
Nodes (91): savedActivationFailure(), continuationNativeReview(), continuationReviewArtifacts(), reconcileContinuationReview(), savedNegativeContinuationReview(), ContinuationDecision, implementationContinuationDecision(), negativeTechnicalReview() (+83 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+45 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (46): settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+38 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "holdReason"
Cohesion: 0.10
Nodes (49): closeoutReceipt(), resumeReviewedMerge(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+41 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (54): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+46 more)

### Community 40 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+43 more)

### Community 42 - "ownedPath"
Cohesion: 0.08
Nodes (44): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+36 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+55 more)

### Community 44 - "requests.ts"
Cohesion: 0.08
Nodes (33): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+25 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (49): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+41 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (50): controllerEffects(), DEPLOY_PROJECT, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+42 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.18
Nodes (20): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+12 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 50 - "EffectIntent"
Cohesion: 0.07
Nodes (43): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same(), Handoff (+35 more)

### Community 51 - "dependency-bots/adopt.ts"
Cohesion: 0.11
Nodes (37): adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls() (+29 more)

### Community 52 - "ticket-evidence.ts"
Cohesion: 0.07
Nodes (54): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+46 more)

### Community 53 - "run.ts"
Cohesion: 0.10
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 54 - "run-accounting.ts"
Cohesion: 0.09
Nodes (34): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+26 more)

### Community 55 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 56 - "pilot-delivery.ts"
Cohesion: 0.08
Nodes (61): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeRequest, WAIT_STATUSES (+53 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.07
Nodes (53): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+45 more)

### Community 58 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (21): GitHubCalls, GraphqlAnswer, graphqlAnswer(), responseBody(), AppPrincipals, WriteCredential, SelectedWriter, scope (+13 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 60 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (52): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback() (+44 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (35): BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), operationPaths(), planDeployment(), createDeployToken() (+27 more)

### Community 62 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 63 - "activeEffectId"
Cohesion: 0.07
Nodes (100): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite() (+92 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (53): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), promotionWait(), boundDashboard() (+45 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.10
Nodes (41): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+33 more)

### Community 66 - "control-store.ts"
Cohesion: 0.10
Nodes (14): Clock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+6 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (38): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+30 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (40): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+32 more)

### Community 70 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (32): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+24 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (23): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+15 more)

### Community 72 - "evidence-artifacts.ts"
Cohesion: 0.29
Nodes (12): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requestReplan() (+4 more)

### Community 73 - "jira-reads.ts"
Cohesion: 0.06
Nodes (49): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), escaped(), IntakeBinding, intakeEnumeration() (+41 more)

### Community 74 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (31): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), completedPredecessors(), decodeYaml(), nativePredecessors() (+23 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): quotaLinkedPR(), openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.13
Nodes (34): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+26 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 79 - "deployment-fence.ts"
Cohesion: 0.24
Nodes (6): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 80 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (29): defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+21 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "Ticket"
Cohesion: 0.07
Nodes (42): nextAttemptAt(), JiraOperations, jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop() (+34 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.07
Nodes (61): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+53 more)

### Community 84 - "app-config.ts"
Cohesion: 0.14
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (30): fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, alive(), ControllerMachine, option(), realMachine() (+22 more)

### Community 86 - "publish-pr.ts"
Cohesion: 0.14
Nodes (27): readQuotaCandidate(), retryRead(), createdContentSha256(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+19 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.14
Nodes (20): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+12 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (33): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+25 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.14
Nodes (16): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+8 more)

### Community 90 - "shared.ts"
Cohesion: 0.04
Nodes (82): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+74 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "jiraBinding"
Cohesion: 0.07
Nodes (73): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+65 more)

### Community 93 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (31): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+23 more)

### Community 95 - "jira-azure/issue-publication.ts"
Cohesion: 0.17
Nodes (7): Assignment, contentSchema(), JiraIssuePublisher, Transition, descriptionPreimage(), plain(), publicationDescription()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "github-readiness.ts"
Cohesion: 0.07
Nodes (77): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+69 more)

### Community 98 - "vendor-readback-ownership.ts"
Cohesion: 0.22
Nodes (14): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock(), stoppedInVendorReview() (+6 more)

### Community 99 - "follow-production.ts"
Cohesion: 0.17
Nodes (21): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+13 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (96): currentBoundWorker(), readBoundRecovery(), readBoundResult(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+88 more)

### Community 102 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (114): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), IntakeContext, firstBacklog(), hasTriagePromotion(), markObservedPromotions(), markTriageReadyObservations(), matchingPromotion() (+106 more)

### Community 103 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+14 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 105 - "write-boundary.ts"
Cohesion: 0.11
Nodes (25): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+17 more)

### Community 106 - "record-push.ts"
Cohesion: 0.12
Nodes (26): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+18 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - ".getEffect"
Cohesion: 0.12
Nodes (28): quotaEffects(), readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), settleNotLanded(), GitHubOperations, executeGitHubWrite(), reconcileGitHubWrite() (+20 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.08
Nodes (9): QuestionNotifications, CommittedBrain, file, project, root, InFlightOperations, projectById(), deliveryTeamQueue() (+1 more)

### Community 115 - "project-binding-blocks.ts"
Cohesion: 0.19
Nodes (18): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+10 more)

### Community 116 - "work.ts"
Cohesion: 0.07
Nodes (39): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+31 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 118 - "digest"
Cohesion: 0.11
Nodes (31): recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, verifiedCloseoutCleanupRequest(), OwnershipRead (+23 more)

### Community 119 - "draft-retry.ts"
Cohesion: 0.19
Nodes (19): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightReads(), BOARD_STOP, boardOnly() (+11 more)

### Community 120 - "original-git.ts"
Cohesion: 0.17
Nodes (29): Classification, fetchMissingTips(), Git, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries() (+21 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - "Engine"
Cohesion: 0.05
Nodes (31): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+23 more)

### Community 123 - "cms-source-coverage.ts"
Cohesion: 0.19
Nodes (15): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+7 more)

### Community 124 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), ResumeArrivalsInput, absent(), NEVER_ENABLED (+7 more)

### Community 125 - "draft-provenance.ts"
Cohesion: 0.24
Nodes (14): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+6 more)

### Community 126 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (23): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, lessonText() (+15 more)

### Community 127 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (34): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+26 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "service-ticks.ts"
Cohesion: 0.12
Nodes (36): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+28 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "vendor-readback-action.ts"
Cohesion: 0.22
Nodes (14): ActionState, vendorReadbackInvestigation(), vendorReadbackInvestigationAlias(), vendorReadbackRoute(), isCmsVendorStop(), refusals, strictVendorRejectionHint(), VENDOR_READBACK_DONE (+6 more)

### Community 134 - "jira-stage.ts"
Cohesion: 0.11
Nodes (26): carriedNotRepeated(), changeScopeNote(), Scoped, jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE (+18 more)

### Community 135 - "change-scope.ts"
Cohesion: 0.10
Nodes (35): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+27 more)

### Community 136 - ".emit"
Cohesion: 0.11
Nodes (30): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), enqueueCaseReadback(), normalizeStatement(), configureKnowledge() (+22 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "backup-stores.ts"
Cohesion: 0.26
Nodes (10): ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+2 more)

### Community 139 - "sanitize"
Cohesion: 0.05
Nodes (79): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+71 more)

### Community 140 - "proof-comment.ts"
Cohesion: 0.29
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+7 more)

### Community 141 - "park-unadmitted-metadata.ts"
Cohesion: 0.33
Nodes (11): cardResumeRoute(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 144 - "security.ts"
Cohesion: 0.06
Nodes (56): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+48 more)

### Community 145 - "Execute"
Cohesion: 0.26
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, Execute, MarkerCheckInput

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 151 - "github-delivery.ts"
Cohesion: 0.06
Nodes (40): BasePreflightBoardRetry, writerRestartInstruction(), ProjectProgress, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+32 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 153 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 154 - "ref_zod"
Cohesion: 0.16
Nodes (15): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+7 more)

### Community 155 - "scope-repair-resume.ts"
Cohesion: 0.32
Nodes (12): Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved(), assertScopeRepairResumeFindings(), certain(), effects(), originalClaim(), Ownership (+4 more)

### Community 156 - "deliveryInputSha256"
Cohesion: 0.07
Nodes (63): resumeProviderReviews(), observeFailedMergeChecks(), observe(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive() (+55 more)

### Community 157 - "route-activation.ts"
Cohesion: 0.18
Nodes (24): RollbackEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal(), revokeRoute() (+16 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 159 - "process.ts"
Cohesion: 0.09
Nodes (15): [id, job, ...extra], project, verifyFeatureEnhance(), JiraFeaturePublisher, credentialOptions(), candidateBranchMoved(), jiraText(), CONTROLLER_RUNTIME (+7 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "github-progress-action.ts"
Cohesion: 0.33
Nodes (5): githubProgressAction(), resolveGitHubInventoryAction(), legacyPRInventoryCountError, credentialFailure, GitHubState

### Community 162 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 163 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 164 - "Store"
Cohesion: 0.06
Nodes (55): currentOutbox(), unreplayableQuotaWriter(), hasLaneEffect(), readBackLegacyLane(), Route, originalWriterPull(), protectedAlertOriginal(), recognized (+47 more)

### Community 165 - "link-draft-issue.ts"
Cohesion: 0.17
Nodes (20): NOT_AT_TARGET, readBackSavedDraftUpdates(), publicationClosingQuery, publishedClosingIssues(), commentAuthor(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate() (+12 more)

### Community 166 - "OfficeProject"
Cohesion: 0.06
Nodes (59): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), goalEvidencePath() (+51 more)

### Community 167 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (26): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+18 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 175 - "route-entry.ts"
Cohesion: 0.14
Nodes (20): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), ActiveEntry, RouteEntry (+12 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+19 more)

### Community 178 - "hasUncertainEffects"
Cohesion: 0.09
Nodes (41): namedRepairIds(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), closeableIssue(), effectsSettled() (+33 more)

### Community 181 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "sanitizeObject"
Cohesion: 0.07
Nodes (51): ProducedIssue, Hash, MaintenanceReadback, names, Receipt, Text, historicalApprovals, HistoricalCommandPair (+43 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.23
Nodes (14): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+6 more)

### Community 184 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+35 more)

### Community 186 - "coordination.ts"
Cohesion: 0.05
Nodes (45): savePickup(), dependencyCompletionKey(), issueKey(), observePrerequisites(), withGitHubSource(), completeNativeCheckpoint(), BrainFollowup, checkpointOutcome() (+37 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.14
Nodes (23): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+15 more)

### Community 191 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "transport.ts"
Cohesion: 0.08
Nodes (38): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+30 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.12
Nodes (33): outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+25 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 198 - "readOwnedSessionArtifact"
Cohesion: 0.60
Nodes (5): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), readOwnedSessionArtifact()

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
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workKey`, `implementation-recovery.ts`, `metadata-admission.ts`, `HistoryRefusal`, `agents.ts`, `knowledge.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `ref_node_path`, `decide-review.ts`, `TicketJob`, `index.ts`, `resume-arrivals.ts`, `tracking-issue.ts`, `.transaction`, `retired-completion.ts`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `currentAssignment`, `features/workflow.ts`, `writer-admission.ts`, `pr-body.ts`, `OfficeScene.tsx`, `artifact`, `scheduled-work.ts`, `blocker-followups.ts`, `holdReason`, `source-review-evidence.ts`, `dependabot-tracker-timeline.ts`, `pr-observation-graphql.ts`, `ownedPath`, `ticket-stage-runner.ts`, `requests.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `EffectIntent`, `dependency-bots/adopt.ts`, `ticket-evidence.ts`, `run.ts`, `run-accounting.ts`, `state-parts.ts`, `pilot-delivery.ts`, `time-scope.ts`, `covered-alert/observe.ts`, `provider-observation.ts`, `activeEffectId`, `scheduled-captures.ts`, `control-store.ts`, `maintenance/maintenance.ts`, `record-trigger.ts`, `evidence-artifacts.ts`, `jira-reads.ts`, `identity-runtime.ts`, `readiness/failed-check-diagnosis.ts`, `trial-comment.ts`, `jira-time.ts`, `accessibility-sources.ts`, `Ticket`, `marker-correction.ts`, `publish-pr.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `shared.ts`, `indeterminate`, `jiraBinding`, `weekly-rollup.ts`, `jira-azure/issue-publication.ts`, `github-readiness.ts`, `vendor-readback-ownership.ts`, `follow-production.ts`, `observe-github-merges.ts`, `accept-stage-result.ts`, `assignment-poll.ts`, `write-boundary.ts`, `record-push.ts`, `.getEffect`, `session-bridge.ts`, `session-context-client.ts`, `digest`, `draft-retry.ts`, `original-git.ts`, `Engine`, `draft-provenance.ts`, `lesson-selection.ts`, `resume-after-sign-in.ts`, `cost-ledger.ts`, `session-bridge.ts`, `jira-stage.ts`, `.emit`, `sanitize`, `proof-comment.ts`, `unsent-time.ts`, `security.ts`, `Execute`, `github-delivery.ts`, `continue-access-only-plan.ts`, `ref_zod`, `scope-repair-resume.ts`, `deliveryInputSha256`, `route-activation.ts`, `source-review-boundary.ts`, `process.ts`, `link-draft-issue.ts`, `OfficeProject`, `jira-attempts.ts`, `route-entry.ts`, `hasUncertainEffects`, `sanitizeObject`, `admit-improvement.ts`, `judge-resumes.ts`, `coordination.ts`, `retire-backlogged.ts`, `transport.ts`, `restart-writer.ts`, `readOwnedSessionArtifact`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.11746031746031746 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `workKey`, `implementation-recovery.ts`, `metadata-admission.ts`, `HistoryRefusal`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `sanitize`, `proof-comment.ts`, `ref_node_path`, `decide-review.ts`, `park-unadmitted-metadata.ts`, `officeTime`, `Execute`, `resume-arrivals.ts`, `tracking-issue.ts`, `stopped-record.ts`, `github-delivery.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `currentAssignment`, `deliveryInputSha256`, `writer-admission.ts`, `pr-body.ts`, `scope-repair-resume.ts`, `ref_zod`, `artifact`, `scheduled-work.ts`, `Store`, `link-draft-issue.ts`, `holdReason`, `ownedPath`, `ticket-stage-runner.ts`, `requests.ts`, `hasUncertainEffects`, `dependency-bots/adopt.ts`, `pilot-delivery.ts`, `call-scope.ts`, `coordination.ts`, `covered-alert/observe.ts`, `retire-backlogged.ts`, `activeEffectId`, `scheduled-captures.ts`, `transport.ts`, `restart-writer.ts`, `record-trigger.ts`, `maintenance/maintenance.ts`, `readOwnedSessionArtifact`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `marker-correction.ts`, `publish-pr.ts`, `it-specialist.ts`, `scheduler.ts`, `shared.ts`, `github-readiness.ts`, `observe-github-merges.ts`, `accept-stage-result.ts`, `assignment-poll.ts`, `record-push.ts`, `.getEffect`, `draft-retry.ts`, `original-git.ts`, `draft-provenance.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `implementation-recovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09025974025974026 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `cost-ledger.ts`, `implementation-recovery.ts`, `metadata-admission.ts`, `service-ticks.ts`, `session-bridge.ts`, `agents.ts`, `change-scope.ts`, `.emit`, `proof-comment.ts`, `ref_node_path`, `TicketJob`, `security.ts`, `index.ts`, `tracking-issue.ts`, `retired-completion.ts`, `github-delivery.ts`, `assignments.ts`, `metadata-recheck-cards.ts`, `continue-access-only-plan.ts`, `worker-runtime.ts`, `features/workflow.ts`, `pr-body.ts`, `Store`, `link-draft-issue.ts`, `holdReason`, `OfficeProject`, `source-review-evidence.ts`, `ownedPath`, `ticket-stage-runner.ts`, `requests.ts`, `incidents/routes.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `jira-attempts.ts`, `EffectIntent`, `ticket-evidence.ts`, `sanitizeObject`, `admit-improvement.ts`, `pilot-delivery.ts`, `call-scope.ts`, `coordination.ts`, `deploy-plan.ts`, `retire-backlogged.ts`, `activeEffectId`, `provider-observation.ts`, `restart-writer.ts`, `maintenance/maintenance.ts`, `source-scan-archive.ts`, `identity-runtime.ts`, `jira-time.ts`, `accessibility-sources.ts`, `Ticket`, `controller-runtime.ts`, `publish-pr.ts`, `scheduler.ts`, `jiraBinding`, `weekly-rollup.ts`, `jira-azure/issue-publication.ts`, `github-readiness.ts`, `accept-stage-result.ts`, `assignment-poll.ts`, `service-health.ts`, `record-push.ts`, `.getEffect`, `session-bridge.ts`, `digest`, `original-git.ts`, `Engine`, `redact-evidence.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06049243844519435 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04555167055167055 - nodes in this community are weakly interconnected._