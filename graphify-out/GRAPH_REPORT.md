# Graph Report - the-office  (2026-12-11)

## Corpus Check
- 1725 files · ~767,296 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9430 nodes · 43431 edges · 211 communities (203 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1349 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7869c1f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- ref_node_path
- digest
- .getEffect
- index.tsx
- HistoryRefusal
- agents.ts
- assignments.ts
- OfficeSnapshot
- run-retrospective.ts
- board-preflight.ts
- Button
- officeTime
- worker-runtime.ts
- decide-review.ts
- team-conversation-pump.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- jiraBinding
- accept-stage-result.ts
- retired-completion.ts
- stopped-record.ts
- implementation-recovery.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- superseded-wiki-pr.ts
- publish-pr.ts
- scheduled-captures.ts
- incidents/routes.ts
- requests.ts
- deploy.ts
- OfficeScene.tsx
- github-check-selection.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- Coordinator
- source-review-evidence.ts
- coordination.ts
- pr-observation-graphql.ts
- incidents.ts
- ticket-stage-runner.ts
- .transaction
- judge-resumes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- outbox.ts
- run-accounting.ts
- EffectIntent
- holdReason
- command
- vendor-issue.ts
- knowledge.ts
- verify-retirement.ts
- pilot-delivery.ts
- call-scope.ts
- identity-runtime.ts
- app-config.ts
- eligible.ts
- deploy-plan.ts
- azure.ts
- JiraIssuePublisher
- scheduled-captures.ts
- record-trigger.ts
- coordination-pump.ts
- accessibility-sources.ts
- record-trigger.ts
- features.ts
- recovery-read-scope.ts
- redactEvidence
- ticket-evidence.ts
- shared.ts
- deploy-plan.ts
- worker-result.ts
- recovery-read-scope.ts
- Role
- ref_node_sqlite
- deploy-context.ts
- route-activation.ts
- backup-stores.ts
- ticket-evidence.ts
- marker-correction.ts
- refused-qa-result.ts
- work.ts
- cost-ledger.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- sanitize
- indeterminate
- OfficeSnapshot
- common.cjs
- store/effects.ts
- bot-redo/ledger.ts
- bound-writer.ts
- request.ts
- deploy-plan.ts
- vendor-review-readback.ts
- cost-ledger.ts
- brain-maintenance.ts
- linked-pickup.ts
- service-health.ts
- bare-value.ts
- telemetry.ts
- controller-runtime.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- api-routes.ts
- spawn-command.ts
- session-bridge.ts
- audit.ts
- routing.cjs
- session-context-client.ts
- projects.ts
- OfficeConfigView.tsx
- on-merge-sync.cjs
- dependency-bots/adopt.ts
- assignment-poll.ts
- original-git.ts
- archive-plan.cjs
- notifications.ts
- lesson-selection.ts
- github.ts
- transport.ts
- recover-it-handoff.ts
- state-parts.ts
- time-scope.ts
- poll-timings.ts
- security.ts
- session-bridge.ts
- harness-baseline.ts
- engine.ts
- follow-production.ts
- report-evidence.ts
- http/commands.ts
- merge-wiki-sync.cjs
- proof-comment.ts
- interrupted-work-recovery.ts
- normalize-question.ts
- highestStableAtLeast
- session-context-file.ts
- DeploymentFence
- investigations/ledger.ts
- deploy-outcome.ts
- session-scope.ts
- pre-push-boundary.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- GitHubOperations
- time-ledger.ts
- RecoveryReadEvidence
- jira-attempts.ts
- timed-statements.ts
- pnpm-age-violation.ts
- service-ticks.ts
- owned-artifact.ts
- command-registry.ts
- ref_node_child_process
- prewriter.ts
- delivery-task.ts
- conflict-refresh-budget.ts
- goal-reviews.ts
- commit-object.ts
- cms-handoff/ledger.ts
- push-credentials.ts
- serve-graph.cjs
- provider-evidence.ts
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- call-ledger.ts
- CommittedBrain
- connectWith
- .activeClaims
- write-boundary.ts
- LiveSession
- LessonReviewState.tsx
- sign-in-unpark.ts
- pre-tool-vendor-readback.ts
- learning-events.ts
- incident-command.ts
- observe-prs.ts
- delivery-ownership.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- release-marker-stop.ts
- covered-alert/observe.ts
- wiki-inventory-claim.ts
- extract-worker.mjs
- dependabot-tracker-timeline.ts
- Store
- restart-writer.ts
- unit-test-scope.mjs
- github-backlog.ts
- original-cache.ts
- reuse-quality.mjs
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- inspect.ts
- ref_zod
- session-snapshot-cleanup.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 667 edges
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
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts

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

## Communities (211 total, 8 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.18
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 1 - "ref_node_path"
Cohesion: 0.04
Nodes (92): project, [projectId, jobId, ...extra], file, folder, logs, root, qualify(), ctoInputIdentityMatches() (+84 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (120): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+112 more)

### Community 3 - ".getEffect"
Cohesion: 0.04
Nodes (164): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+156 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (78): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), evidenceText(), field(), jsonString(), opening(), lessonIssueFeedback() (+70 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (53): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+45 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (80): ConversationResultSchema, followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT (+72 more)

### Community 7 - "assignments.ts"
Cohesion: 0.07
Nodes (42): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+34 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (98): jiraQueueProgress(), clockOptions, day, Instant, milliseconds, minutes, seconds, deliveryRoles (+90 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (54): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+46 more)

### Community 10 - "board-preflight.ts"
Cohesion: 0.11
Nodes (51): hasOrdinaryLaneWrite(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), assertBoardAdmissionBinding(), assertBoardAdmissionClaim() (+43 more)

### Community 11 - "Button"
Cohesion: 0.04
Nodes (91): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+83 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (125): officeDate(), officeTime(), FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps() (+117 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (63): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentDiagnostics(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+55 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.07
Nodes (81): admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT (+73 more)

### Community 15 - "team-conversation-pump.ts"
Cohesion: 0.12
Nodes (31): assertConversationReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime() (+23 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (85): ChatMarkdown(), Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown (+77 more)

### Community 17 - "index.ts"
Cohesion: 0.06
Nodes (41): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+33 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (65): deliveryHumanHeld(), live(), retirementHold(), retirementRecords(), settledWrites(), admissible(), OWN_RECONCILIATION, STOPPED (+57 more)

### Community 19 - "jiraBinding"
Cohesion: 0.09
Nodes (62): assignableUsers(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+54 more)

### Community 20 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (86): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, handsOff(), DECISION_KINDS, needsDecision(), acceptStageResult() (+78 more)

### Community 21 - "retired-completion.ts"
Cohesion: 0.13
Nodes (18): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+10 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.09
Nodes (51): boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, COLLECTORS, SOURCE_OF, improvements() (+43 more)

### Community 23 - "implementation-recovery.ts"
Cohesion: 0.06
Nodes (69): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+61 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (55): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+47 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (102): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneName(), movableLane(), moveLane(), AdmissionOwners (+94 more)

### Community 26 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (48): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+40 more)

### Community 27 - "publish-pr.ts"
Cohesion: 0.09
Nodes (39): NOT_AT_TARGET, readBackSavedDraftUpdates(), retryRead(), harnessStageResult(), receipt(), commentAuthor(), BoardRecoveryConflict, boardRecoveryDraft() (+31 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.05
Nodes (84): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+76 more)

### Community 29 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (63): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+55 more)

### Community 30 - "requests.ts"
Cohesion: 0.05
Nodes (51): DeliveryAuthorityInput, boardPreflightCandidate(), CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant() (+43 more)

### Community 31 - "deploy.ts"
Cohesion: 0.12
Nodes (38): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), deployJournalPath() (+30 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps(), displayAgentTask(), withoutElapsed() (+57 more)

### Community 33 - "github-check-selection.ts"
Cohesion: 0.09
Nodes (51): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+43 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (48): ObservedIncident, ObservedSubject, PacketInput, digest(), fingerprint(), incidentId(), IncidentChange, Provenance (+40 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), waitingForCard() (+41 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+43 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (79): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+71 more)

### Community 40 - "coordination.ts"
Cohesion: 0.06
Nodes (43): reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+35 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (50): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+42 more)

### Community 42 - "incidents.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (57): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), approachFingerprint(), enqueueRepairDiagnosis() (+49 more)

### Community 44 - ".transaction"
Cohesion: 0.10
Nodes (43): packedConsumerPnpmRepair(), sha256(), readEvidence(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure() (+35 more)

### Community 45 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (44): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+36 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.10
Nodes (34): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+26 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 48 - "outbox.ts"
Cohesion: 0.06
Nodes (56): capabilityBlockedReviews(), latestReviews(), currentOutbox(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+48 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.07
Nodes (51): helperTelemetry(), dispatchExposure(), BoundedRead, EvidenceOutcome, attributedThread(), backfillClaudeCost(), CompletionReader, add() (+43 more)

### Community 50 - "EffectIntent"
Cohesion: 0.05
Nodes (82): coveredIssueReadback(), closure(), comment(), ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt() (+74 more)

### Community 51 - "holdReason"
Cohesion: 0.06
Nodes (111): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+103 more)

### Community 52 - "command"
Cohesion: 0.07
Nodes (52): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), ctoChatPrompt(), jiraChatPrompt() (+44 more)

### Community 53 - "vendor-issue.ts"
Cohesion: 0.13
Nodes (24): normalized(), text, vendorFinding, VendorFinding, vendorIssueDraft(), vendorIssueEvidence(), Issue, hasMarker() (+16 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.05
Nodes (43): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT (+35 more)

### Community 55 - "verify-retirement.ts"
Cohesion: 0.15
Nodes (23): [id, job, ...extra], project, matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+15 more)

### Community 56 - "pilot-delivery.ts"
Cohesion: 0.09
Nodes (54): deliveryIntakeBlocker(), Admission, admit(), admissionBlocker(), intakeControls(), IntakeRequest, WAIT_STATUSES, approvedDelivery() (+46 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.09
Nodes (43): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+35 more)

### Community 58 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 59 - "app-config.ts"
Cohesion: 0.14
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 60 - "eligible.ts"
Cohesion: 0.09
Nodes (35): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, originalWriterPull(), protectedAlertOriginal() (+27 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (29): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+21 more)

### Community 62 - "azure.ts"
Cohesion: 0.06
Nodes (56): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+48 more)

### Community 63 - "JiraIssuePublisher"
Cohesion: 0.15
Nodes (8): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription(), FeatureManifestItem, FeatureOperation

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (45): automaticPickupStatus(), promotionWait(), dashboardBlock(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+37 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 66 - "coordination-pump.ts"
Cohesion: 0.12
Nodes (40): MergeNotifications, pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+32 more)

### Community 67 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (51): maintenancePolicies(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+43 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (34): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId() (+26 more)

### Community 69 - "features.ts"
Cohesion: 0.15
Nodes (22): FeatureQuestionProjection, OutboxQuestionRound(), send(), authors, FeatureConversation(), draftKey(), readDraft(), saveDraft() (+14 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (35): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+27 more)

### Community 71 - "redactEvidence"
Cohesion: 0.10
Nodes (35): attributedRecords(), foldsItsRun(), groupCandidates(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, mailboxFreeze() (+27 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (27): attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+19 more)

### Community 73 - "shared.ts"
Cohesion: 0.04
Nodes (128): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+120 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, SelectedWriter, credentialOptions(), currentWriteCredential() (+11 more)

### Community 75 - "worker-result.ts"
Cohesion: 0.13
Nodes (25): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+17 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 77 - "Role"
Cohesion: 0.12
Nodes (36): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+28 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.11
Nodes (34): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+26 more)

### Community 79 - "deploy-context.ts"
Cohesion: 0.16
Nodes (19): ControllerEffects, DEPLOY_PROJECT, DeployContext, DeployTimings, holdFence(), bootout(), bootstrap(), Execute (+11 more)

### Community 80 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (37): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+29 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.06
Nodes (58): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, isSetupStop() (+50 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.09
Nodes (52): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+44 more)

### Community 84 - "refused-qa-result.ts"
Cohesion: 0.14
Nodes (21): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), originalCase(), refusal (+13 more)

### Community 85 - "work.ts"
Cohesion: 0.09
Nodes (34): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+26 more)

### Community 86 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+20 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.08
Nodes (36): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor() (+28 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.06
Nodes (42): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), retire() (+34 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+7 more)

### Community 90 - "sanitize"
Cohesion: 0.08
Nodes (30): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+22 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (49): knowledgeOutbox(), DailyCTOSummary, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+41 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "store/effects.ts"
Cohesion: 0.14
Nodes (11): FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Admission, AdmissionKind, recordAdmission() (+3 more)

### Community 95 - "bot-redo/ledger.ts"
Cohesion: 0.22
Nodes (21): AdoptionBinding, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), merge(), adoptionFor() (+13 more)

### Community 96 - "bound-writer.ts"
Cohesion: 0.10
Nodes (22): LOCAL_BINDINGS, validModelSetting(), checkDirectory(), BoundWriter, Options, accountKey(), currentSubscription(), Subscription (+14 more)

### Community 97 - "request.ts"
Cohesion: 0.09
Nodes (50): assertAutomationAuthority(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox() (+42 more)

### Community 98 - "deploy-plan.ts"
Cohesion: 0.27
Nodes (15): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+7 more)

### Community 99 - "vendor-review-readback.ts"
Cohesion: 0.27
Nodes (9): isCmsVendorStop(), refusals, VENDOR_READBACK_DONE, VENDOR_READBACK_PENDING, VENDOR_REJECTION_DIAGNOSTIC, VendorReadbackDisposition, VendorReadbackRefusal, vendorRejectionRun() (+1 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "brain-maintenance.ts"
Cohesion: 0.17
Nodes (13): BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES, neverStarted() (+5 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.09
Nodes (53): admitReadyCards(), IntakeContext, automaticLane(), firstBacklog(), hasTriagePromotion(), appendPage(), boundQuery, closesByDirective() (+45 more)

### Community 103 - "service-health.ts"
Cohesion: 0.12
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+13 more)

### Community 104 - "bare-value.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 105 - "telemetry.ts"
Cohesion: 0.12
Nodes (21): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+13 more)

### Community 106 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (20): [cmd,...rawArgs], AppTrialCommandIO, file, project, root, projectData(), StoreDatabase, controllerEffects() (+12 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "api-routes.ts"
Cohesion: 0.14
Nodes (20): implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git, git(), Project (+12 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.09
Nodes (31): assetDownloader(), BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure() (+23 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "audit.ts"
Cohesion: 0.18
Nodes (18): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+10 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.09
Nodes (14): QuestionNotifications, leadershipContext(), queueLessonIssueCheck(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), queueImprovements(), DELIVERY_CONCURRENCY (+6 more)

### Community 115 - "projects.ts"
Cohesion: 0.06
Nodes (68): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, assertFeaturePlanningConfig() (+60 more)

### Community 116 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.17
Nodes (25): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render() (+17 more)

### Community 118 - "dependency-bots/adopt.ts"
Cohesion: 0.12
Nodes (20): dependabotPR(), adoptOne(), DependencyBot, Guard, headGuard(), PendingLink, reverify(), settle() (+12 more)

### Community 119 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (42): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), settle() (+34 more)

### Community 120 - "original-git.ts"
Cohesion: 0.18
Nodes (25): Classification, ClassifyInput, fetchMissingTips(), Execute, hasCommit(), isSha(), Options, originalGit() (+17 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - "notifications.ts"
Cohesion: 0.09
Nodes (27): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+19 more)

### Community 123 - "lesson-selection.ts"
Cohesion: 0.16
Nodes (15): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, lessonText(), MAINTENANCE, MAX_LESSONS (+7 more)

### Community 124 - "github.ts"
Cohesion: 0.15
Nodes (19): GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS (+11 more)

### Community 125 - "transport.ts"
Cohesion: 0.11
Nodes (24): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+16 more)

### Community 126 - "recover-it-handoff.ts"
Cohesion: 0.26
Nodes (19): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+11 more)

### Community 127 - "state-parts.ts"
Cohesion: 0.18
Nodes (11): officeConfigSummary(), sanitizeObject(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+3 more)

### Community 128 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "security.ts"
Cohesion: 0.06
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.12
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "engine.ts"
Cohesion: 0.07
Nodes (13): ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+5 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 135 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.13
Nodes (24): configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), enqueueMetadataRecovery(), normalizeStatement(), configureKnowledge(), declineLessonIssue() (+16 more)

### Community 137 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (25): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+17 more)

### Community 138 - "proof-comment.ts"
Cohesion: 0.21
Nodes (20): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+12 more)

### Community 139 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 140 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 141 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 144 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (51): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+43 more)

### Community 145 - "deploy-outcome.ts"
Cohesion: 0.17
Nodes (17): exclusively(), unfinishedDeployments(), Commit, DeployOutcome, DeployStatus, Digest, RollbackFacts, acquireDeployLock() (+9 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (26): fs, main(), parse(), path, substantive(), walk(), association(), auditedDigests() (+18 more)

### Community 151 - "GitHubOperations"
Cohesion: 0.25
Nodes (7): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 152 - "time-ledger.ts"
Cohesion: 0.21
Nodes (16): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, ScopeRow, clearUnsent(), dueUnsent() (+8 more)

### Community 154 - "jira-attempts.ts"
Cohesion: 0.15
Nodes (17): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+9 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.22
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 156 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 157 - "service-ticks.ts"
Cohesion: 0.13
Nodes (31): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+23 more)

### Community 158 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (26): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), sourceGap, BoundedBytes, byteIdentity() (+18 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 162 - "delivery-task.ts"
Cohesion: 0.28
Nodes (9): APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), suppliedInstructionsBlock(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), suppliedReviewHistory() (+1 more)

### Community 163 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 164 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 165 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (42): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+34 more)

### Community 167 - "push-credentials.ts"
Cohesion: 0.35
Nodes (9): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+1 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 176 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 177 - ".activeClaims"
Cohesion: 0.16
Nodes (20): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+12 more)

### Community 178 - "write-boundary.ts"
Cohesion: 0.09
Nodes (33): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, githubIdentity() (+25 more)

### Community 179 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 180 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 181 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (28): plainWords(), tidy(), MAX_SIGN_IN_UNPARKS, waitingStep(), devUpdate(), HEADLINE, parksInJira(), OUTCOME (+20 more)

### Community 182 - "pre-tool-vendor-readback.ts"
Cohesion: 0.07
Nodes (50): Hash, MaintenanceReadback, names, Receipt, Text, historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+42 more)

### Community 183 - "learning-events.ts"
Cohesion: 0.21
Nodes (15): distinct(), identity(), improvementIncident(), improvementIncidentKey(), learningDigest(), recordLearningOpportunity(), baselined(), baselineLearning() (+7 more)

### Community 184 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 185 - "observe-prs.ts"
Cohesion: 0.16
Nodes (22): resumeProviderReviews(), observeFailedMergeChecks(), observe(), maintenanceVerifiedDraft(), returnDraftToPromotion(), checksReadAgain(), applyReviewWait(), executing() (+14 more)

### Community 186 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (25): readQuotaCandidate(), Candidate, checkAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+17 more)

### Community 190 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (52): initialBacklog(), initialManualStart(), originalBoardWrite(), settleOriginalBoard(), ProjectProgress, recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate() (+44 more)

### Community 191 - "wiki-inventory-claim.ts"
Cohesion: 0.33
Nodes (14): wikiInventoryClaim(), WikiInventoryClaimDisplaced, inventoryEffectSnapshot(), recoverableInventoryClaim(), subject(), redoFor(), observeInventoryWait(), requeue() (+6 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+3 more)

### Community 194 - "Store"
Cohesion: 0.04
Nodes (53): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), laneRefusal (+45 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.10
Nodes (41): nextAttemptAt(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal() (+33 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "github-backlog.ts"
Cohesion: 0.48
Nodes (6): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), GitHubBoard, TriageSettings

### Community 198 - "original-cache.ts"
Cohesion: 0.20
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 201 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 211 - "ref_zod"
Cohesion: 0.07
Nodes (33): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput (+25 more)

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workKey`, `ref_node_path`, `digest`, `.getEffect`, `HistoryRefusal`, `agents.ts`, `assignments.ts`, `run-retrospective.ts`, `board-preflight.ts`, `worker-runtime.ts`, `decide-review.ts`, `team-conversation-pump.ts`, `index.ts`, `resume-arrivals.ts`, `jiraBinding`, `accept-stage-result.ts`, `retired-completion.ts`, `implementation-recovery.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `publish-pr.ts`, `scheduled-captures.ts`, `requests.ts`, `OfficeScene.tsx`, `github-check-selection.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `source-review-evidence.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `.transaction`, `judge-resumes.ts`, `cms-handoff/capture.ts`, `outbox.ts`, `run-accounting.ts`, `EffectIntent`, `holdReason`, `command`, `vendor-issue.ts`, `verify-retirement.ts`, `pilot-delivery.ts`, `identity-runtime.ts`, `eligible.ts`, `azure.ts`, `JiraIssuePublisher`, `scheduled-captures.ts`, `coordination-pump.ts`, `accessibility-sources.ts`, `record-trigger.ts`, `redactEvidence`, `ticket-evidence.ts`, `shared.ts`, `worker-result.ts`, `Role`, `ref_node_sqlite`, `deploy-context.ts`, `route-activation.ts`, `ticket-evidence.ts`, `marker-correction.ts`, `refused-qa-result.ts`, `work.ts`, `cost-ledger.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `sanitize`, `indeterminate`, `OfficeSnapshot`, `store/effects.ts`, `bot-redo/ledger.ts`, `bound-writer.ts`, `request.ts`, `cost-ledger.ts`, `brain-maintenance.ts`, `linked-pickup.ts`, `controller-runtime.ts`, `api-routes.ts`, `spawn-command.ts`, `session-bridge.ts`, `session-context-client.ts`, `projects.ts`, `dependency-bots/adopt.ts`, `assignment-poll.ts`, `original-git.ts`, `notifications.ts`, `lesson-selection.ts`, `github.ts`, `recover-it-handoff.ts`, `state-parts.ts`, `time-scope.ts`, `session-bridge.ts`, `engine.ts`, `follow-production.ts`, `http/commands.ts`, `proof-comment.ts`, `interrupted-work-recovery.ts`, `investigations/ledger.ts`, `GitHubOperations`, `time-ledger.ts`, `jira-attempts.ts`, `owned-artifact.ts`, `prewriter.ts`, `delivery-task.ts`, `goal-reviews.ts`, `cms-handoff/ledger.ts`, `push-credentials.ts`, `.activeClaims`, `write-boundary.ts`, `sign-in-unpark.ts`, `pre-tool-vendor-readback.ts`, `learning-events.ts`, `observe-prs.ts`, `release-marker-stop.ts`, `covered-alert/observe.ts`, `wiki-inventory-claim.ts`, `dependabot-tracker-timeline.ts`, `restart-writer.ts`, `github-backlog.ts`, `inspect.ts`, `ref_zod`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.03555599330247217 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `shared.ts` to `workKey`, `ref_node_path`, `digest`, `.getEffect`, `engine.ts`, `http/commands.ts`, `board-preflight.ts`, `decide-review.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `implementation-recovery.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `publish-pr.ts`, `requests.ts`, `prewriter.ts`, `github-check-selection.ts`, `EffectIntent`, `holdReason`, `pilot-delivery.ts`, `observe-prs.ts`, `release-marker-stop.ts`, `covered-alert/observe.ts`, `wiki-inventory-claim.ts`, `coordination-pump.ts`, `restart-writer.ts`, `recovery-read-scope.ts`, `marker-correction.ts`, `ref_zod`, `refused-qa-result.ts`, `bot-redo/ledger.ts`, `request.ts`, `cost-ledger.ts`, `linked-pickup.ts`, `audit.ts`, `assignment-poll.ts`, `transport.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.046622191549727784 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `ref_node_path`, `digest`, `.getEffect`, `session-bridge.ts`, `engine.ts`, `agents.ts`, `assignments.ts`, `http/commands.ts`, `worker-runtime.ts`, `index.ts`, `jiraBinding`, `accept-stage-result.ts`, `retired-completion.ts`, `implementation-recovery.ts`, `GitHubOperations`, `time-ledger.ts`, `publish-pr.ts`, `scheduled-captures.ts`, `incidents/routes.ts`, `service-ticks.ts`, `requests.ts`, `command-registry.ts`, `scheduled-work.ts`, `cms-handoff/ledger.ts`, `source-review-evidence.ts`, `coordination.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `connectWith`, `.activeClaims`, `EffectIntent`, `holdReason`, `vendor-issue.ts`, `pre-tool-vendor-readback.ts`, `verify-retirement.ts`, `pilot-delivery.ts`, `call-scope.ts`, `identity-runtime.ts`, `deploy-plan.ts`, `covered-alert/observe.ts`, `azure.ts`, `JiraIssuePublisher`, `Store`, `restart-writer.ts`, `accessibility-sources.ts`, `ticket-evidence.ts`, `shared.ts`, `deploy-plan.ts`, `ref_node_sqlite`, `deploy-context.ts`, `marker-correction.ts`, `cost-ledger.ts`, `daily-cto.ts`, `bound-writer.ts`, `request.ts`, `brain-maintenance.ts`, `service-health.ts`, `controller-runtime.ts`, `api-routes.ts`, `spawn-command.ts`, `session-bridge.ts`, `projects.ts`, `original-git.ts`, `notifications.ts`, `github.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.03766964021477191 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.051675094816687736 - nodes in this community are weakly interconnected._