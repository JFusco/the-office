# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1722 files · ~762,632 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9379 nodes · 43133 edges · 214 communities (202 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5de37703`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- GitHubDelivery
- TicketJob
- covered-alert/observe.ts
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
- team-conversation-pump.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- jiraBinding
- features/commands.ts
- command
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- currentAssignment
- authorize.ts
- writer-admission.ts
- accept-stage-result.ts
- deploy.ts
- OfficeScene.tsx
- .transaction
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- dependabot-tracker-progress.ts
- source-review-evidence.ts
- move-lane.ts
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- process.ts
- incidents/routes.ts
- deploy-command.ts
- ref_zod
- investigations/ledger.ts
- run-accounting.ts
- EffectIntent
- assignment-poll.ts
- Ticket
- run.ts
- accept-retrospective.ts
- state-parts.ts
- jira-to-do.ts
- metered-runner.ts
- rate-limit-samples.ts
- time-scope.ts
- shared.ts
- deploy-plan.ts
- provider-observation.ts
- project-graphql.ts
- scheduled-captures.ts
- record-trigger.ts
- control-store.ts
- maintenance/maintenance.ts
- record-trigger.ts
- features.ts
- TelemetryPanel.tsx
- source-scan-archive.ts
- ticket-evidence.ts
- install-service.mjs
- identity-runtime.ts
- recover-it-handoff.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- operationPaths
- identity/write-identity.ts
- backup-stores.ts
- own-work.ts
- marker-correction-task.ts
- app-config.ts
- controller-runtime.ts
- routing.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- ITDeskBlockers.tsx
- indeterminate
- goal-reviews.ts
- common.cjs
- weekly-rollup.ts
- jiraBinding
- merge-wiki-sync.cjs
- request.ts
- quota-writer-attribution.ts
- follow-production.ts
- observe-github-merges.ts
- github-delivery.ts
- linked-pickup.ts
- service-health.ts
- credential-spans.ts
- admission.ts
- pre-push-boundary.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- .getEffect
- RecoveryReadEvidence
- session-bridge.ts
- push-credentials.ts
- routing.cjs
- session-context-client.ts
- local-config.ts
- Coordinator
- on-merge-sync.cjs
- continue-ownership-read.ts
- link-draft-issue.ts
- original-git.ts
- archive-plan.cjs
- notifications.ts
- projects.ts
- redact-evidence.ts
- trial-packet.ts
- lesson-selection.ts
- resume-after-sign-in.ts
- cost-ledger.ts
- poll-timings.ts
- judge-resumes.ts
- session-bridge.ts
- harness-baseline.ts
- Lesson
- Engine
- qa/assignment.ts
- .emit
- validate_wiki_pr_body.cjs
- quota-governor.ts
- sanitize
- return-to-pickup.ts
- local-history.ts
- session-context-file.ts
- time-ledger.ts
- project-bindings.ts
- history-budget.ts
- session-scope.ts
- pre-tool-command-inventory.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- validate-stage.ts
- telemetry/report.ts
- security.ts
- original-writer.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- route-activation.ts
- source-review-boundary.ts
- CommandRegistry
- ref_node_child_process
- evidence.ts
- applyCorrection
- dashboard-identity.ts
- interrupted-work-recovery.ts
- publish-pr.ts
- cms-handoff/ledger.ts
- workflow-log/assignment.ts
- repoRoot
- audit.ts
- reconcile-merges.cjs
- jira-attempts.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- server/cli.ts
- proof-comment-qualification.ts
- sealed-source-capture.ts
- spawn-command.ts
- provider-limit-resolution.ts
- LessonReviewState.tsx
- QAResultsCard.tsx
- codex-rollout.ts
- pre-tool-vendor-proof.ts
- admit-improvement.ts
- work.ts
- wait-idle.ts
- coordination.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- jira-azure/issue-publication.ts
- retire-backlogged.ts
- delivery-subject.ts
- extract-worker.mjs
- transport.ts
- CommittedBrain
- restart-writer.ts
- unit-test-scope.mjs
- restoreInPlace
- owned-artifact.ts
- cto-replacement-resolution.ts
- JiraWorklogTransport
- live-reach.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- office-qa-handoff.ts
- highestStableAtLeast
- session-snapshot-cleanup.ts
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 664 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 216 edges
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
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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

## Communities (214 total, 12 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (19): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+11 more)

### Community 1 - "GitHubDelivery"
Cohesion: 0.04
Nodes (124): closeoutReceipt(), GitHubDelivery, checkAdoption(), originalBoardPreflight(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+116 more)

### Community 2 - "TicketJob"
Cohesion: 0.06
Nodes (115): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+107 more)

### Community 3 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (68): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), closure(), comment(), AlertContext (+60 more)

### Community 4 - "index.tsx"
Cohesion: 0.04
Nodes (115): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+107 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.11
Nodes (40): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+32 more)

### Community 6 - "agents.ts"
Cohesion: 0.03
Nodes (107): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+99 more)

### Community 7 - "knowledge.ts"
Cohesion: 0.08
Nodes (37): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), withDemand(), clip() (+29 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (134): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox(), item(), syncOutbox() (+126 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (50): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), DemandSection, improvementIntakeGate() (+42 more)

### Community 10 - "board-preflight.ts"
Cohesion: 0.08
Nodes (67): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+59 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.06
Nodes (60): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+52 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (123): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+115 more)

### Community 13 - "ref_node_path"
Cohesion: 0.03
Nodes (176): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, verifyQuotaWriterReview() (+168 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (90): RefusalPickupParkFailure, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, suppliedInstructionsBlock(), DISCOVERY_GUIDANCE (+82 more)

### Community 15 - "team-conversation-pump.ts"
Cohesion: 0.10
Nodes (38): assertConversationReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime() (+30 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (77): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), releaseSoundEvents (+69 more)

### Community 17 - "index.ts"
Cohesion: 0.05
Nodes (61): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+53 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (73): coveredAuthority(), DeliveryAuthorityInput, canonical(), redactEvidence(), assessResumes(), Standing, admitAssignmentResume(), forAssignment() (+65 more)

### Community 19 - "jiraBinding"
Cohesion: 0.08
Nodes (61): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+53 more)

### Community 20 - "features/commands.ts"
Cohesion: 0.14
Nodes (32): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), confirmBrief(), automaticEnabled(), automaticFeature(), FeaturePlanningBindings (+24 more)

### Community 21 - "command"
Cohesion: 0.09
Nodes (22): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+14 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (67): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest() (+59 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (40): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+32 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (69): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+61 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (89): assertDeliveryMayMutate(), defaultPickupStatus(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup() (+81 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (60): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), assignmentSubject() (+52 more)

### Community 27 - "currentAssignment"
Cohesion: 0.06
Nodes (57): readBoundResult(), inspect(), outputs, pendingQuotaWriter(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), deliveryHumanHeld() (+49 more)

### Community 28 - "authorize.ts"
Cohesion: 0.08
Nodes (45): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+37 more)

### Community 29 - "writer-admission.ts"
Cohesion: 0.14
Nodes (33): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+25 more)

### Community 30 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (93): currentBoundWorker(), readBoundRecovery(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+85 more)

### Community 31 - "deploy.ts"
Cohesion: 0.13
Nodes (37): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), deployJournalPath() (+29 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.04
Nodes (97): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, createConstellation() (+89 more)

### Community 33 - ".transaction"
Cohesion: 0.13
Nodes (17): featureById(), discoveryPrompt(), planPrompt(), Link, linkFeature(), FeaturePublisher, publishFeature(), acceptReader() (+9 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+39 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (41): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved() (+33 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.04
Nodes (106): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), currentOutbox(), vendorReadbackConversationHistory() (+98 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "dependabot-tracker-progress.ts"
Cohesion: 0.12
Nodes (28): deliveryIntakeBlocker(), intakeControls(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues() (+20 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (63): original(), assertActionableFinding(), handoffFinding(), sourceHandoff(), readRetainedSource(), IssueEvidence, issueLines(), issueSource() (+55 more)

### Community 40 - "move-lane.ts"
Cohesion: 0.09
Nodes (41): readQuotaEffects(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog() (+33 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+44 more)

### Community 42 - "intent.ts"
Cohesion: 0.16
Nodes (13): savedImplementation(), sha(), sourceFiles(), ContinuationIO, nativeIO, ImplementationDecision, OwnershipRead, assertCandidateIdle() (+5 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+63 more)

### Community 44 - "process.ts"
Cohesion: 0.11
Nodes (28): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS (+20 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (50): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+42 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (42): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), exclusively() (+34 more)

### Community 47 - "ref_zod"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.19
Nodes (18): acceptedCompletionResolution(), investigationCandidates(), investigationId(), concernsInvestigation(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+10 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.06
Nodes (52): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+44 more)

### Community 50 - "EffectIntent"
Cohesion: 0.07
Nodes (47): PublicationReceipt, GitHubIssuePublisher, number(), same(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+39 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (40): retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+32 more)

### Community 52 - "Ticket"
Cohesion: 0.09
Nodes (35): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), carriedNotRepeated(), changeScopeNote() (+27 more)

### Community 53 - "run.ts"
Cohesion: 0.21
Nodes (13): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+5 more)

### Community 54 - "accept-retrospective.ts"
Cohesion: 0.11
Nodes (21): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, mergeEvidence() (+13 more)

### Community 55 - "state-parts.ts"
Cohesion: 0.12
Nodes (18): originalWriter(), privateInventory(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+10 more)

### Community 56 - "jira-to-do.ts"
Cohesion: 0.20
Nodes (22): currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff(), sameBinding() (+14 more)

### Community 57 - "metered-runner.ts"
Cohesion: 0.07
Nodes (46): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+38 more)

### Community 58 - "rate-limit-samples.ts"
Cohesion: 0.06
Nodes (31): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals (+23 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.18
Nodes (22): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), midnight(), TicketDay (+14 more)

### Community 60 - "shared.ts"
Cohesion: 0.07
Nodes (59): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding() (+51 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (45): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+37 more)

### Community 62 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.06
Nodes (86): recheckBasePreflight(), resolveLane(), cardsAtStatus(), cardStatus(), cardStatusFrom(), Execute, projectCards(), projectGraphql() (+78 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (46): automaticPickupStatus(), dashboardBlock(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+38 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (33): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+25 more)

### Community 66 - "control-store.ts"
Cohesion: 0.09
Nodes (13): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema() (+5 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (43): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+35 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.09
Nodes (44): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), LEARNING_BASELINES, busyMaintenanceIds() (+36 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+31 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (13): CaptureRecipient, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse (+5 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 73 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 74 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+14 more)

### Community 75 - "recover-it-handoff.ts"
Cohesion: 0.26
Nodes (19): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+11 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.18
Nodes (25): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+17 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.12
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 79 - "operationPaths"
Cohesion: 0.18
Nodes (14): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext, operationPaths() (+6 more)

### Community 80 - "identity/write-identity.ts"
Cohesion: 0.23
Nodes (16): RouteEntry, admitTrial(), activationIdOf(), entryDigest(), normalizedProofs(), hold(), operator(), resolveWrite() (+8 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "own-work.ts"
Cohesion: 0.05
Nodes (62): finishedSubjectResolution(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted (+54 more)

### Community 83 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (39): Classification, assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection() (+31 more)

### Community 84 - "app-config.ts"
Cohesion: 0.12
Nodes (26): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+18 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (27): StoreDatabase, ControllerEffects, DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine(), runController() (+19 more)

### Community 86 - "routing.ts"
Cohesion: 0.12
Nodes (15): accountKey(), currentSubscription(), Subscription, QuotaAssignment, QuotaObservations, attachments, classifyRefusal(), confirmedRefusal() (+7 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.17
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+11 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.12
Nodes (15): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema (+7 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 90 - "ITDeskBlockers.tsx"
Cohesion: 0.11
Nodes (26): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+18 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+15 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+22 more)

### Community 95 - "jiraBinding"
Cohesion: 0.19
Nodes (6): contentSchema(), JiraIssuePublisher, publicationDescription(), jiraBinding(), jiraAssignmentOwners(), readJiraAssignments()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "request.ts"
Cohesion: 0.08
Nodes (65): MISSING_NATIVE_LINK, retirable(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+57 more)

### Community 98 - "quota-writer-attribution.ts"
Cohesion: 0.23
Nodes (14): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+6 more)

### Community 99 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "github-delivery.ts"
Cohesion: 0.03
Nodes (165): writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), removeAdoptedClone() (+157 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.13
Nodes (43): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), admitReadyCards(), IntakeContext, automaticLane(), firstBacklog(), BACKLOG_PROMOTION, hasTriagePromotion() (+35 more)

### Community 103 - "service-health.ts"
Cohesion: 0.11
Nodes (24): githubAuthError(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers (+16 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 105 - "admission.ts"
Cohesion: 0.20
Nodes (23): Admission, admit(), admissionBlocker(), IntakeRequest, WAIT_STATUSES, admitQueuedReview(), reviewAdmission(), approvedDelivery() (+15 more)

### Community 106 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), ContextThread, contextThread(), postedProjects() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - ".getEffect"
Cohesion: 0.04
Nodes (99): settleNotLanded(), AdmissionOwners, observeDashboard(), mergeEffects(), officeMerge(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry (+91 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 112 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.06
Nodes (23): project, [projectId, jobId, ...extra], [id, job, ...extra], project, ConversationRetry, reconcileConversation(), QuestionNotifications, leadershipContext() (+15 more)

### Community 115 - "local-config.ts"
Cohesion: 0.09
Nodes (41): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), jiraIntakePrompt() (+33 more)

### Community 116 - "Coordinator"
Cohesion: 0.10
Nodes (3): savePickup(), coordination(), Coordinator

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "continue-ownership-read.ts"
Cohesion: 0.23
Nodes (14): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+6 more)

### Community 119 - "link-draft-issue.ts"
Cohesion: 0.14
Nodes (24): NOT_AT_TARGET, CARD_STATUS_QUERY, harnessStageResult(), receipt(), BoardRecoveryConflict, boardRecoveryDraft(), savedPublication(), CARD_READ_ARGS (+16 more)

### Community 120 - "original-git.ts"
Cohesion: 0.15
Nodes (36): fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation() (+28 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "notifications.ts"
Cohesion: 0.08
Nodes (32): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+24 more)

### Community 123 - "projects.ts"
Cohesion: 0.09
Nodes (31): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, LEGACY_JIRA_CONNECTION, OfficeConfigInputs (+23 more)

### Community 124 - "redact-evidence.ts"
Cohesion: 0.17
Nodes (12): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated() (+4 more)

### Community 125 - "trial-packet.ts"
Cohesion: 0.13
Nodes (20): ProofComment, QualifyEntry, approvedEntry(), AppTrialPacket, bindPacket(), BoundTrial, common, digest (+12 more)

### Community 126 - "lesson-selection.ts"
Cohesion: 0.18
Nodes (14): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), MAINTENANCE, MAX_LESSONS, normalPath() (+6 more)

### Community 127 - "resume-after-sign-in.ts"
Cohesion: 0.08
Nodes (36): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+28 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+21 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (73): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+65 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "Lesson"
Cohesion: 0.13
Nodes (15): LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, Lesson (+7 more)

### Community 135 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (28): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+20 more)

### Community 136 - ".emit"
Cohesion: 0.07
Nodes (40): recoverCTOInput(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence (+32 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "quota-governor.ts"
Cohesion: 0.13
Nodes (16): GitHubMonitor, CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS, QuotaGate, QuotaGovernor, QuotaHold (+8 more)

### Community 139 - "sanitize"
Cohesion: 0.09
Nodes (23): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+15 more)

### Community 140 - "return-to-pickup.ts"
Cohesion: 0.23
Nodes (15): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+7 more)

### Community 141 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+6 more)

### Community 143 - "time-ledger.ts"
Cohesion: 0.21
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, clearUnsent(), dueUnsent() (+6 more)

### Community 144 - "project-bindings.ts"
Cohesion: 0.07
Nodes (44): archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), absent(), candidateParent() (+36 more)

### Community 145 - "history-budget.ts"
Cohesion: 0.19
Nodes (9): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, moveBranch(), Execute (+1 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "pre-tool-command-inventory.ts"
Cohesion: 0.19
Nodes (15): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+7 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "validate-stage.ts"
Cohesion: 0.26
Nodes (10): Execute, installDependencies(), major(), HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate() (+2 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 153 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 154 - "original-writer.ts"
Cohesion: 0.10
Nodes (24): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+16 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (51): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+43 more)

### Community 157 - "route-activation.ts"
Cohesion: 0.23
Nodes (16): appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal(), revokeRoute(), RouteChange (+8 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "evidence.ts"
Cohesion: 0.22
Nodes (12): investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource() (+4 more)

### Community 162 - "applyCorrection"
Cohesion: 0.33
Nodes (11): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+3 more)

### Community 163 - "dashboard-identity.ts"
Cohesion: 0.22
Nodes (11): boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, pinCourierAccount(), pinCourierIdentityRefusal() (+3 more)

### Community 164 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 165 - "publish-pr.ts"
Cohesion: 0.14
Nodes (23): pushArguments(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, lintPRContent(), officePRContent(), parseDeveloperPR() (+15 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 167 - "workflow-log/assignment.ts"
Cohesion: 0.17
Nodes (17): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts() (+9 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (29): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+21 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 175 - "proof-comment-qualification.ts"
Cohesion: 0.29
Nodes (9): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), AppTrialResult, nextStep(), trialResult() (+1 more)

### Community 176 - "sealed-source-capture.ts"
Cohesion: 0.27
Nodes (10): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+2 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.16
Nodes (19): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+11 more)

### Community 178 - "provider-limit-resolution.ts"
Cohesion: 0.33
Nodes (7): investigatesLimitRefusal(), PROVIDER_RECOVERED, providerLimitResolution(), refusedAtLimit(), exitFailure(), MONTHS, providerLimit()

### Community 179 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 180 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 181 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 182 - "pre-tool-vendor-proof.ts"
Cohesion: 0.24
Nodes (16): must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers(), assignment(), inOrder(), must(), nonExecutingVendorRecord(), OriginalMaintenanceWorker (+8 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.22
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 184 - "work.ts"
Cohesion: 0.06
Nodes (45): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+37 more)

### Community 185 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 186 - "coordination.ts"
Cohesion: 0.09
Nodes (42): queueMergeNotice(), compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores, issueKey(), observePrerequisites(), PrerequisiteSchema (+34 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "jira-azure/issue-publication.ts"
Cohesion: 0.36
Nodes (5): Assignment, jiraText(), Transition, descriptionPreimage(), plain()

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (31): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+23 more)

### Community 191 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "transport.ts"
Cohesion: 0.10
Nodes (30): auditGhOptions, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity (+22 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.11
Nodes (36): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+28 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (19): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), ghConfigIsCurrent(), logArchiveLimit, readPrivateFile(), sameIdentity() (+11 more)

### Community 199 - "cto-replacement-resolution.ts"
Cohesion: 0.60
Nodes (3): ctoInputIdentityMatches(), ctoInputRecovered(), ctoReplacementResolution()

### Community 201 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 211 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `owner-merged-stopped.ts`, `GitHubDelivery`, `TicketJob`, `covered-alert/observe.ts`, `HistoryRefusal`, `agents.ts`, `knowledge.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `ref_node_path`, `decide-review.ts`, `team-conversation-pump.ts`, `index.ts`, `resume-arrivals.ts`, `jiraBinding`, `features/commands.ts`, `command`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `currentAssignment`, `authorize.ts`, `writer-admission.ts`, `accept-stage-result.ts`, `.transaction`, `scheduled-work.ts`, `blocker-followups.ts`, `dependabot-tracker-progress.ts`, `source-review-evidence.ts`, `move-lane.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `process.ts`, `ref_zod`, `investigations/ledger.ts`, `run-accounting.ts`, `EffectIntent`, `assignment-poll.ts`, `Ticket`, `run.ts`, `accept-retrospective.ts`, `state-parts.ts`, `jira-to-do.ts`, `time-scope.ts`, `provider-observation.ts`, `project-graphql.ts`, `scheduled-captures.ts`, `control-store.ts`, `maintenance/maintenance.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `identity-runtime.ts`, `recover-it-handoff.ts`, `trial-comment.ts`, `jira-time.ts`, `identity/write-identity.ts`, `own-work.ts`, `marker-correction-task.ts`, `routing.ts`, `it-specialist.ts`, `scheduler.ts`, `ITDeskBlockers.tsx`, `indeterminate`, `goal-reviews.ts`, `weekly-rollup.ts`, `jiraBinding`, `request.ts`, `follow-production.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `linked-pickup.ts`, `admission.ts`, `.getEffect`, `session-bridge.ts`, `push-credentials.ts`, `session-context-client.ts`, `continue-ownership-read.ts`, `link-draft-issue.ts`, `original-git.ts`, `notifications.ts`, `lesson-selection.ts`, `resume-after-sign-in.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `session-bridge.ts`, `Engine`, `.emit`, `quota-governor.ts`, `sanitize`, `return-to-pickup.ts`, `time-ledger.ts`, `project-bindings.ts`, `history-budget.ts`, `original-writer.ts`, `readiness/failed-check-diagnosis.ts`, `route-activation.ts`, `source-review-boundary.ts`, `evidence.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `cms-handoff/ledger.ts`, `workflow-log/assignment.ts`, `jira-attempts.ts`, `proof-comment-qualification.ts`, `provider-limit-resolution.ts`, `pre-tool-vendor-proof.ts`, `admit-improvement.ts`, `work.ts`, `coordination.ts`, `jira-azure/issue-publication.ts`, `retire-backlogged.ts`, `delivery-subject.ts`, `restart-writer.ts`, `owned-artifact.ts`, `cto-replacement-resolution.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `GitHubDelivery` be split into smaller, more focused modules?**
  _Cohesion score 0.03870332500189351 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `GitHubDelivery`, `covered-alert/observe.ts`, `HistoryRefusal`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `return-to-pickup.ts`, `ref_node_path`, `decide-review.ts`, `team-conversation-pump.ts`, `officeTime`, `history-budget.ts`, `resume-arrivals.ts`, `stopped-record.ts`, `validate-stage.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `original-writer.ts`, `currentAssignment`, `readiness/failed-check-diagnosis.ts`, `writer-admission.ts`, `accept-stage-result.ts`, `scheduled-work.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `dependabot-tracker-progress.ts`, `workflow-log/assignment.ts`, `move-lane.ts`, `blocker-followups.ts`, `QAResultsCard.tsx`, `coordination.ts`, `shared.ts`, `retire-backlogged.ts`, `project-graphql.ts`, `delivery-subject.ts`, `restart-writer.ts`, `record-trigger.ts`, `owned-artifact.ts`, `recovery-read-scope.ts`, `marker-correction-task.ts`, `routing.ts`, `it-specialist.ts`, `scheduler.ts`, `request.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `linked-pickup.ts`, `admission.ts`, `.getEffect`, `link-draft-issue.ts`, `original-git.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.05515859184384803 - nodes in this community are weakly interconnected._
- **Why does `Engine` connect `Engine` to `GitHubDelivery`, `session-bridge.ts`, `agents.ts`, `.emit`, `quota-governor.ts`, `sanitize`, `project-bindings.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `.transaction`, `scheduled-work.ts`, `intent.ts`, `pilot-delivery.ts`, `Ticket`, `jira-to-do.ts`, `coordination.ts`, `provider-observation.ts`, `scheduled-captures.ts`, `maintenance/maintenance.ts`, `github-delivery.ts`, `.getEffect`, `session-context-client.ts`, `continue-ownership-read.ts`, `notifications.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06626506024096386 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.040636782572266446 - nodes in this community are weakly interconnected._