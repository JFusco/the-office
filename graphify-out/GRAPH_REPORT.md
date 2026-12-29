# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2042 files · ~935,285 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11294 nodes · 53813 edges · 232 communities (224 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1549 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10cebf28`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- display-slack.ts
- conversations/conversations.ts
- Button
- officeTime
- hasUncertainEffects
- TicketJob
- ref_zod
- run-retrospective.ts
- resume-arrivals.ts
- agents.ts
- github-context.ts
- shared.ts
- metered-runner.ts
- index.ts
- metadata-recheck-cards.ts
- park-unadmitted-metadata.ts
- stale-base-update.ts
- work-results.ts
- security.ts
- credential-spans.ts
- App.tsx
- outbox.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- run.ts
- display-check.ts
- .save
- review-dependencies.ts
- worker-runtime.ts
- store/effects.ts
- PeoplePanel.tsx
- resume-arrivals.ts
- local-config.ts
- ref_node_util
- readRepo
- ref_node_sqlite
- routing.ts
- ticket-evidence.ts
- retry-entry.ts
- lesson-selection.ts
- covered-alert/observe.ts
- trial-packet.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- installation-token.ts
- cx
- admit-improvement.ts
- OfficeSnapshot
- features.ts
- credential-spans.ts
- stopped-record.ts
- constellation-runtime.ts
- knowledge/routes.ts
- workKey
- maintenance/maintenance.ts
- knowledge.ts
- cms-handoff/capture.ts
- blocker-followups.ts
- pre-push-boundary.ts
- qa/assignment.ts
- accessibility-sources.ts
- Ticket
- jira-time.ts
- provider-observation.ts
- currentAssignment
- trial-comment.ts
- pr-observation-query.ts
- store.ts
- delivery-retry.ts
- Role
- observe-reservations.ts
- investigations/ledger.ts
- judge-resumes.ts
- jira-azure/issue-publication.ts
- original-git.ts
- scheduled-work.ts
- Store
- rate-limit-samples.ts
- repair.ts
- trial-pr-edit.ts
- promotion-pr.ts
- readable-jira-comment.ts
- cx
- .transaction
- read-only-stop.ts
- setup-stop-cap.ts
- on-merge-sync.cjs
- hours-history.ts
- activeEffectId
- pnpm-age-violation.ts
- source-scan-archive.ts
- write-boundary.ts
- readback-evidence.ts
- wiki-observation.ts
- project-binding-blocks.ts
- common.cjs
- DailyCTO.tsx
- original-evidence.ts
- TelemetryPanel.tsx
- useOfficePreferences.ts
- state-parts.ts
- scope.ts
- deploy-plan.ts
- conversations/slack.ts
- failed-native-archive.ts
- ref_node_path
- ownedPath
- snapshot-stores.ts
- cto-collector.ts
- classify-marked-commits.ts
- github-delivery.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- intent.ts
- time-ledger.ts
- it-specialist.ts
- merge-wiki-sync.cjs
- ControlStore
- weekly-rollup.ts
- bareSpans
- inspect.ts
- observe-github-merges.ts
- run-accounting.ts
- OfficeProject
- recovery-read-scope.ts
- audit-plan-candidates.cjs
- sign-in-unpark.ts
- DeploymentFence
- ITDeskBlockers.tsx
- work.ts
- transport.ts
- goal-reviews.ts
- retry-publication.ts
- session-context-client.ts
- write-credential-scope.ts
- compare-handoffs.ts
- notifications.ts
- session-bridge.ts
- call-ledger.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- provider-evidence.ts
- pr-metadata.ts
- QuestionStepper.tsx
- session-context-file.ts
- intake-owner.ts
- holdReason
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- OfficeConfigView.tsx
- RecoveryReadEvidence
- recorded-gh-command.ts
- pr-observation-graphql.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- json-layers.ts
- validate_wiki_pr_body.cjs
- session-context-file.ts
- refresh-issue-state.cjs
- GitHubDelivery
- incident-command.ts
- cms-handoff/ledger.ts
- recorded-gh-command.ts
- CommandFailure
- session-scope.ts
- marker-correction.ts
- remove-candidate.ts
- scan.ts
- office-authors.ts
- it-request.ts
- vendor-readback-action.ts
- resolve-recipient.ts
- daily-cto.ts
- http/context.ts
- bare-value.ts
- expired-refusal.ts
- Execute
- source-comparison-packet.ts
- work-results/scheduled.ts
- source-review-boundary.ts
- GitHubOperations
- reconcile-merges.cjs
- schema-refusal.ts
- release-marker-policy.ts
- checkedProjectKey
- windowFor
- queue-progress.ts
- publisher/checkout.ts
- .emit
- evidence-text.ts
- claude-session-context.ts
- detail-html.cjs
- daily-goal-coverage.ts
- requests.ts
- telemetry/report.ts
- session-coverage.ts
- retrospective-subject.ts
- merge-notice-evidence.ts
- retired-links.cjs
- observeGitHubMergeNotices
- HistoryRefusal
- redactEvidence
- merge-summary.ts
- merge-notice-cooldown.ts
- create-candidate.ts
- delivery-subject.ts
- validate_pr_body.cjs
- extract-worker.mjs
- normalize-question.ts
- directory-connection.ts
- extract-worker.mjs
- unit-test-scope.mjs
- reuse-quality.mjs
- install-service.mjs
- jira-stage.ts
- action-maintenance.ts
- session-snapshot-cleanup.ts
- merge-reads.cjs
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 798 edges
2. `TicketJob` - 486 edges
3. `digest()` - 436 edges
4. `GitHubDelivery` - 269 edges
5. `command()` - 219 edges
6. `holdReason()` - 211 edges
7. `currentAssignment()` - 202 edges
8. `workKey()` - 175 edges
9. `StageResult` - 162 edges
10. `OfficeSnapshot` - 161 edges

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
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/scheduling/requests.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (232 total, 8 thin omitted)

### Community 0 - "display-slack.ts"
Cohesion: 0.17
Nodes (13): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+5 more)

### Community 1 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (44): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+36 more)

### Community 2 - "Button"
Cohesion: 0.07
Nodes (57): KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+49 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (122): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+114 more)

### Community 4 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (103): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), unsettledFor(), pendingQuotaBaseRecovery(), placedAfter() (+95 more)

### Community 5 - "TicketJob"
Cohesion: 0.04
Nodes (141): retryRead(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+133 more)

### Community 6 - "ref_zod"
Cohesion: 0.07
Nodes (33): Fetch, NpmPublication, statementSchema, CheckpointEligibility, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion() (+25 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (106): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+98 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (90): writerOutbox(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress (+82 more)

### Community 9 - "agents.ts"
Cohesion: 0.04
Nodes (69): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), coherentSendReceipt(), Receipt (+61 more)

### Community 10 - "github-context.ts"
Cohesion: 0.05
Nodes (122): assertOriginal(), assertQuotaEffectsSettled(), recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask() (+114 more)

### Community 11 - "shared.ts"
Cohesion: 0.04
Nodes (98): pendingQuotaWriter(), unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate() (+90 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.11
Nodes (35): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+27 more)

### Community 13 - "index.ts"
Cohesion: 0.07
Nodes (45): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+37 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (88): NOT_LANDED_SETTLE_MS, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark() (+80 more)

### Community 15 - "park-unadmitted-metadata.ts"
Cohesion: 0.32
Nodes (11): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+3 more)

### Community 16 - "stale-base-update.ts"
Cohesion: 0.07
Nodes (66): inheritedOverrides, inspectionOverrides(), namedRepairIds(), DeliveryAuthorityInput, retiredStageClaim(), METADATA_FINDING, intent(), receipt() (+58 more)

### Community 17 - "work-results.ts"
Cohesion: 0.12
Nodes (19): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+11 more)

### Community 18 - "security.ts"
Cohesion: 0.06
Nodes (53): archiveOldReports(), RETAINED_REPORTS, attemptKnowledge(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+45 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 20 - "App.tsx"
Cohesion: 0.06
Nodes (52): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish() (+44 more)

### Community 21 - "outbox.ts"
Cohesion: 0.08
Nodes (42): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+34 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (69): planningOwner(), citationFault(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), dismiss(), DISMISSAL_CITATIONS (+61 more)

### Community 23 - "index.tsx"
Cohesion: 0.06
Nodes (78): lessonDecisionState(), OutboxLessonDecision(), MemoryRow(), BrainSuggestions(), save(), Page, ratings, LearningCoverage() (+70 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.06
Nodes (72): MergeNotifications, settleNotLanded(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+64 more)

### Community 25 - "deploy.ts"
Cohesion: 0.06
Nodes (67): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+59 more)

### Community 26 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 27 - "display-check.ts"
Cohesion: 0.05
Nodes (83): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+75 more)

### Community 28 - ".save"
Cohesion: 0.10
Nodes (40): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+32 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (64): [cmd,...rawArgs], AppTrialCommandIO, record(), INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath() (+56 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (38): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), markerReceipt(), dispatchExposure(), prepareExposure(), CODEX_DEFAULTS, CODEX_EFFORTS, ModelRoute (+30 more)

### Community 31 - "store/effects.ts"
Cohesion: 0.07
Nodes (41): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+33 more)

### Community 32 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (37): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+29 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (84): writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+76 more)

### Community 34 - "local-config.ts"
Cohesion: 0.10
Nodes (34): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+26 more)

### Community 35 - "ref_node_util"
Cohesion: 0.05
Nodes (93): ctoInputIdentityMatches(), ctoInputRecovered(), closeoutReceipt(), originalRefusalResult(), readAttestedLeadResult(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+85 more)

### Community 36 - "readRepo"
Cohesion: 0.04
Nodes (91): AlertContext, observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody() (+83 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): privateInventory(), pruneCompletedReads(), pruneStoredReads(), READ_OPERATIONS, RETAINED_PER_ACTION, backupDependencies(), RecoveryDependency, backupObserver() (+59 more)

### Community 38 - "routing.ts"
Cohesion: 0.08
Nodes (34): validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+26 more)

### Community 39 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (27): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+19 more)

### Community 40 - "retry-entry.ts"
Cohesion: 0.08
Nodes (46): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), activeRetry(), enterBoundRetry(), parentPrerequisite(), AttestedCloseoutWait, harnessCloseout() (+38 more)

### Community 41 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (60): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+52 more)

### Community 42 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (32): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore (+24 more)

### Community 43 - "trial-packet.ts"
Cohesion: 0.10
Nodes (34): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, admitBound() (+26 more)

### Community 44 - "incidents.ts"
Cohesion: 0.09
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, expectedWait(), digest(), fingerprint() (+39 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+46 more)

### Community 47 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (94): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+86 more)

### Community 50 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (52): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+44 more)

### Community 51 - "features.ts"
Cohesion: 0.05
Nodes (91): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+83 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): WriterEvidence, boundedEvidence(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, normalizeCause() (+55 more)

### Community 54 - "constellation-runtime.ts"
Cohesion: 0.06
Nodes (41): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, Constellation() (+33 more)

### Community 55 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (37): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+29 more)

### Community 56 - "workKey"
Cohesion: 0.04
Nodes (158): checkAdoption(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+150 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (51): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+43 more)

### Community 58 - "knowledge.ts"
Cohesion: 0.07
Nodes (41): learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, AssignmentLookups, assignmentLookups, Binding, lookupInstructions() (+33 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+47 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 62 - "qa/assignment.ts"
Cohesion: 0.09
Nodes (37): stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), latestQA(), notPassedInLatestQA(), QACoverage (+29 more)

### Community 63 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (92): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+84 more)

### Community 64 - "Ticket"
Cohesion: 0.05
Nodes (75): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), approachFingerprint() (+67 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (51): twgProfile(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 66 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 67 - "currentAssignment"
Cohesion: 0.04
Nodes (104): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+96 more)

### Community 68 - "trial-comment.ts"
Cohesion: 0.15
Nodes (33): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+25 more)

### Community 69 - "pr-observation-query.ts"
Cohesion: 0.10
Nodes (21): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, CHILD_PAGE, HEAD_QUERY, MAX_SUITES (+13 more)

### Community 70 - "store.ts"
Cohesion: 0.03
Nodes (78): project, [projectId, jobId, ...extra], [id, job, ...extra], project, ConversationRetry, reconcileConversation(), packedConsumerPnpmRepair(), sha256() (+70 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (63): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+55 more)

### Community 72 - "Role"
Cohesion: 0.07
Nodes (91): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+83 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.07
Nodes (66): material(), reservationOutbox(), failedTargetRun(), failing, passing, PushEvidence, PushResult, targetPush() (+58 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (33): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+25 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (33): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, judgeResumes(), JudgeResumesInput (+25 more)

### Community 76 - "jira-azure/issue-publication.ts"
Cohesion: 0.11
Nodes (17): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+9 more)

### Community 77 - "original-git.ts"
Cohesion: 0.14
Nodes (36): fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation() (+28 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): readOnlyHistory(), stoppedDeliveryTitle(), deliverySlot(), PairedQAError, pairedQASummary(), Ownership, ownershipContext, refreshDeliveryOwnership() (+39 more)

### Community 79 - "Store"
Cohesion: 0.04
Nodes (27): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), GitHubFeaturePublisher, verifyFeatureEnhance(), JiraFeaturePublisher (+19 more)

### Community 80 - "rate-limit-samples.ts"
Cohesion: 0.07
Nodes (27): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+19 more)

### Community 81 - "repair.ts"
Cohesion: 0.12
Nodes (40): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, hash() (+32 more)

### Community 82 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (31): PIN_COURIER_PR_QUERY, bindEditPacket(), editPatchTarget(), editPreState(), describeReads(), SCOPED_READS, ScopedRead, ScopedReadName (+23 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (45): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS (+37 more)

### Community 84 - "readable-jira-comment.ts"
Cohesion: 0.14
Nodes (23): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+15 more)

### Community 85 - "cx"
Cohesion: 0.12
Nodes (33): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+25 more)

### Community 86 - ".transaction"
Cohesion: 0.09
Nodes (69): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext() (+61 more)

### Community 87 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (29): nextAttemptAt(), consecutiveReadOnlyStops(), localReadContractStop(), readOnlyFailure(), readOnlyStop(), readOnlyStopBlocker(), readOnlyStopReason(), Run (+21 more)

### Community 88 - "setup-stop-cap.ts"
Cohesion: 0.12
Nodes (25): rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP, setupStopCapConfirmed(), setupStopOn() (+17 more)

### Community 89 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.09
Nodes (40): OPERATOR_LOGIN, Finding, Attempt, spentHours(), Project, Registry, ticketNumber(), correctedPublication() (+32 more)

### Community 91 - "activeEffectId"
Cohesion: 0.04
Nodes (172): refreshBacklogPromotionOutbox(), basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+164 more)

### Community 92 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.16
Nodes (21): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal() (+13 more)

### Community 95 - "readback-evidence.ts"
Cohesion: 0.08
Nodes (49): HarnessControl, withHarnessWork(), ancestry, deferred, nodeCases(), observedCases(), pass, plan (+41 more)

### Community 96 - "wiki-observation.ts"
Cohesion: 0.12
Nodes (22): recordAcceptedKnowledge(), recordObservedAction(), observeChecks(), Receipt, Run, sealed, checks, checkWikiMerge() (+14 more)

### Community 97 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 98 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 99 - "DailyCTO.tsx"
Cohesion: 0.17
Nodes (17): Briefing(), ReviewTable(), Thread(), useTeam(), change(), CTOReview(), goalState, DailyCTO() (+9 more)

### Community 100 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 101 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+31 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), checkpointLabel(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+16 more)

### Community 104 - "scope.ts"
Cohesion: 0.04
Nodes (123): deliveryIntakeBlocker(), gateRegisteredDelivery(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+115 more)

### Community 105 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (36): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+28 more)

### Community 106 - "conversations/slack.ts"
Cohesion: 0.17
Nodes (14): comparableSlackText(), labelIsUrl(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeAuthorized(), goalNoticeNeverDispatched() (+6 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (42): withWriteCredential(), receipt, sourceStop(), accessibilitySources(), dailyCheckpointRoute(), Project, checkFailedNative(), completedClaim() (+34 more)

### Community 108 - "ref_node_path"
Cohesion: 0.07
Nodes (45): qualify(), Execute, installDependencies(), major(), removeAdoptedClone(), Check, harnessChecks(), harnessValidate() (+37 more)

### Community 109 - "ownedPath"
Cohesion: 0.08
Nodes (41): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), outputs, actionInventory(), NativeAction (+33 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "cto-collector.ts"
Cohesion: 0.18
Nodes (18): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+10 more)

### Community 112 - "classify-marked-commits.ts"
Cohesion: 0.09
Nodes (36): Classification, ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS (+28 more)

### Community 113 - "github-delivery.ts"
Cohesion: 0.04
Nodes (110): BasePreflightBoardRetry, assertNoModelFallback(), OPEN_FINDINGS_STOP, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+102 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (59): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+51 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+15 more)

### Community 117 - "intent.ts"
Cohesion: 0.07
Nodes (47): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+39 more)

### Community 118 - "time-ledger.ts"
Cohesion: 0.16
Nodes (23): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+15 more)

### Community 119 - "it-specialist.ts"
Cohesion: 0.15
Nodes (20): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+12 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "ControlStore"
Cohesion: 0.16
Nodes (7): DailyCTO, EvidenceRequestConflict, queueGoalEvidenceRequest(), Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 122 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (35): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), expireLessons(), expiring() (+27 more)

### Community 123 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 124 - "inspect.ts"
Cohesion: 0.18
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.56
Nodes (7): isMergeCommit(), issueOf(), noticePolicyFingerprint(), predatesEveryDestination(), recordNoMergeNotice(), settledWithoutNotice(), NoticePolicy

### Community 126 - "run-accounting.ts"
Cohesion: 0.05
Nodes (72): BoundedRead, done(), readBoundedNoFollow(), attributedThread(), add(), CodexRequest, CodexRollout, CodexTokens (+64 more)

### Community 127 - "OfficeProject"
Cohesion: 0.17
Nodes (15): IntakeView, concernsInvestigation(), assignmentSubject(), contextPacket(), assignmentPrompt(), duration(), projectContext(), PromptInput (+7 more)

### Community 128 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (40): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+32 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop() (+13 more)

### Community 131 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 132 - "ITDeskBlockers.tsx"
Cohesion: 0.27
Nodes (12): followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), ITDeskBlockers() (+4 more)

### Community 133 - "work.ts"
Cohesion: 0.06
Nodes (46): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+38 more)

### Community 134 - "transport.ts"
Cohesion: 0.11
Nodes (25): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+17 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.20
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+8 more)

### Community 136 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "write-credential-scope.ts"
Cohesion: 0.23
Nodes (14): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+6 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 140 - "notifications.ts"
Cohesion: 0.21
Nodes (12): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), configureNotices(), NoticeSettings, noticeState() (+4 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+21 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "provider-evidence.ts"
Cohesion: 0.15
Nodes (14): id, job, pageSchema, repository, RunBinding, runSchema, sha, step (+6 more)

### Community 147 - "pr-metadata.ts"
Cohesion: 0.19
Nodes (20): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+12 more)

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "intake-owner.ts"
Cohesion: 0.42
Nodes (7): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects()

### Community 151 - "holdReason"
Cohesion: 0.08
Nodes (72): hasOrdinaryLaneWrite(), cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory() (+64 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (39): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+31 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (38): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+30 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.12
Nodes (29): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+21 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 163 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "GitHubDelivery"
Cohesion: 0.04
Nodes (171): accountedWrite(), publishedHead(), sha(), findingsBlock(), assessDeliveryEligibility(), deliveryHumanHeld(), assertDeliveryMayMutate(), majorBranch() (+163 more)

### Community 167 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 168 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (37): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+29 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "CommandFailure"
Cohesion: 0.08
Nodes (34): NOTIFY_HELPER, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+26 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.07
Nodes (67): readQuotaCandidate(), CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+59 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.21
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 174 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 175 - "office-authors.ts"
Cohesion: 0.07
Nodes (68): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+60 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "vendor-readback-action.ts"
Cohesion: 0.11
Nodes (31): currentOutbox(), admitRecheck(), dispatchRecheck(), queueAnsweredRecheck(), resumablePilots(), slackSubject(), target(), Topic (+23 more)

### Community 178 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 179 - "daily-cto.ts"
Cohesion: 0.21
Nodes (9): evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, SeenReports, WAITING (+1 more)

### Community 180 - "http/context.ts"
Cohesion: 0.19
Nodes (7): ITSpecialist, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 181 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 182 - "expired-refusal.ts"
Cohesion: 0.12
Nodes (29): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+21 more)

### Community 183 - "Execute"
Cohesion: 0.23
Nodes (6): boundedOutput(), HistoryBudget, closure(), comment(), moveBranch(), Execute

### Community 184 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 185 - "work-results/scheduled.ts"
Cohesion: 0.29
Nodes (10): runEvidence(), group(), ExaminedRun, earlier(), Lineage, Root, runKey(), scheduled() (+2 more)

### Community 186 - "source-review-boundary.ts"
Cohesion: 0.15
Nodes (23): sourceGap, readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+15 more)

### Community 187 - "GitHubOperations"
Cohesion: 0.42
Nodes (4): GitHubOperations, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "checkedProjectKey"
Cohesion: 0.06
Nodes (83): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), approvedGap(), coverageGuidance() (+75 more)

### Community 192 - "windowFor"
Cohesion: 0.33
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 193 - "queue-progress.ts"
Cohesion: 0.31
Nodes (8): jiraQueueProgress(), pilotReleaseAtOrAfter(), pilotReleasedAt(), RELEASE_RECEIPT, verifiedReleases(), nextStage(), STAGE_ROLE, jiraProgress()

### Community 194 - "publisher/checkout.ts"
Cohesion: 0.50
Nodes (7): readCandidate(), Candidate, invalid(), owned(), publisherCheckout(), registration(), Repo

### Community 195 - ".emit"
Cohesion: 0.03
Nodes (162): queueMergeNotice(), reconcileNoticeConfirmations(), retryCandidateCleanup(), automaticPickupStatus(), implementationLane(), rejectStalePromotions(), confirmedGone(), goneQuery() (+154 more)

### Community 196 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 197 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "daily-goal-coverage.ts"
Cohesion: 0.25
Nodes (7): dailyGoalCoverage(), repeats(), DailyCTOBriefing, DailyCTOResult, GoalEvidenceRequest, GoalProgress, GoalStatus

### Community 200 - "requests.ts"
Cohesion: 0.05
Nodes (63): recoverCTOInput(), CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known (+55 more)

### Community 201 - "telemetry/report.ts"
Cohesion: 0.23
Nodes (15): telemetryRoute(), TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 202 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 203 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (49): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+41 more)

### Community 204 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.07
Nodes (57): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+49 more)

### Community 208 - "redactEvidence"
Cohesion: 0.07
Nodes (39): sourceVersions(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), admitRepairWaits() (+31 more)

### Community 209 - "merge-summary.ts"
Cohesion: 0.36
Nodes (7): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), mergeText()

### Community 210 - "merge-notice-cooldown.ts"
Cohesion: 0.43
Nodes (6): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits

### Community 211 - "create-candidate.ts"
Cohesion: 0.48
Nodes (5): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute

### Community 212 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "normalize-question.ts"
Cohesion: 0.57
Nodes (5): normalizeRound(), folded(), normalizeQuestion(), optionId(), RawQuestion

### Community 216 - "directory-connection.ts"
Cohesion: 0.47
Nodes (3): DirectoryConnection, withSlackDirectory(), directoryFailure()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 219 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 220 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 221 - "jira-stage.ts"
Cohesion: 0.05
Nodes (65): jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, address, github, issue (+57 more)

### Community 222 - "action-maintenance.ts"
Cohesion: 0.53
Nodes (4): ActionFact, harperReviewed(), maintenanceAction(), nativeReadbackOwner()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `display-slack.ts`, `conversations/conversations.ts`, `hasUncertainEffects`, `TicketJob`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `agents.ts`, `github-context.ts`, `shared.ts`, `metadata-recheck-cards.ts`, `stale-base-update.ts`, `security.ts`, `outbox.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `run.ts`, `display-check.ts`, `.save`, `worker-runtime.ts`, `store/effects.ts`, `resume-arrivals.ts`, `local-config.ts`, `ref_node_util`, `readRepo`, `ref_node_sqlite`, `routing.ts`, `ticket-evidence.ts`, `retry-entry.ts`, `lesson-selection.ts`, `covered-alert/observe.ts`, `trial-packet.ts`, `scheduled-captures.ts`, `admit-improvement.ts`, `OfficeSnapshot`, `features.ts`, `stopped-record.ts`, `knowledge/routes.ts`, `workKey`, `maintenance/maintenance.ts`, `knowledge.ts`, `cms-handoff/capture.ts`, `blocker-followups.ts`, `qa/assignment.ts`, `accessibility-sources.ts`, `Ticket`, `jira-time.ts`, `provider-observation.ts`, `currentAssignment`, `trial-comment.ts`, `store.ts`, `delivery-retry.ts`, `Role`, `observe-reservations.ts`, `investigations/ledger.ts`, `judge-resumes.ts`, `jira-azure/issue-publication.ts`, `original-git.ts`, `scheduled-work.ts`, `rate-limit-samples.ts`, `trial-pr-edit.ts`, `promotion-pr.ts`, `readable-jira-comment.ts`, `.transaction`, `read-only-stop.ts`, `setup-stop-cap.ts`, `hours-history.ts`, `activeEffectId`, `write-boundary.ts`, `readback-evidence.ts`, `wiki-observation.ts`, `original-evidence.ts`, `state-parts.ts`, `scope.ts`, `conversations/slack.ts`, `failed-native-archive.ts`, `ref_node_path`, `ownedPath`, `classify-marked-commits.ts`, `github-delivery.ts`, `intent.ts`, `time-ledger.ts`, `it-specialist.ts`, `weekly-rollup.ts`, `inspect.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `OfficeProject`, `sign-in-unpark.ts`, `goal-reviews.ts`, `write-credential-scope.ts`, `notifications.ts`, `session-bridge.ts`, `time-scope.ts`, `cost-ledger.ts`, `pr-metadata.ts`, `intake-owner.ts`, `holdReason`, `pre-tool-vendor-readback.ts`, `pr-observation-graphql.ts`, `workflow-audit/audit.ts`, `GitHubDelivery`, `cms-handoff/ledger.ts`, `CommandFailure`, `marker-correction.ts`, `remove-candidate.ts`, `office-authors.ts`, `it-request.ts`, `vendor-readback-action.ts`, `expired-refusal.ts`, `source-comparison-packet.ts`, `source-review-boundary.ts`, `checkedProjectKey`, `.emit`, `requests.ts`, `telemetry/report.ts`, `retrospective-subject.ts`, `HistoryRefusal`, `redactEvidence`, `merge-notice-cooldown.ts`, `create-candidate.ts`, `delivery-subject.ts`, `jira-stage.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `conversations/conversations.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.062456140350877196 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `recovery-read-scope.ts`, `sign-in-unpark.ts`, `officeTime`, `hasUncertainEffects`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `github-context.ts`, `shared.ts`, `metadata-recheck-cards.ts`, `park-unadmitted-metadata.ts`, `stale-base-update.ts`, `outbox.ts`, `holdReason`, `workflow-audit/audit.ts`, `resume-arrivals.ts`, `ref_node_util`, `readRepo`, `GitHubDelivery`, `routing.ts`, `retry-entry.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `remove-candidate.ts`, `scan.ts`, `features.ts`, `stopped-record.ts`, `expired-refusal.ts`, `workKey`, `qa/assignment.ts`, `publisher/checkout.ts`, `currentAssignment`, `trial-comment.ts`, `.emit`, `store.ts`, `delivery-retry.ts`, `requests.ts`, `observe-reservations.ts`, `Role`, `retrospective-subject.ts`, `merge-notice-evidence.ts`, `original-git.ts`, `scheduled-work.ts`, `Store`, `HistoryRefusal`, `create-candidate.ts`, `delivery-subject.ts`, `activeEffectId`, `readback-evidence.ts`, `wiki-observation.ts`, `original-evidence.ts`, `scope.ts`, `conversations/slack.ts`, `ref_node_path`, `ownedPath`, `cto-collector.ts`, `github-delivery.ts`, `it-specialist.ts`, `inspect.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.06750700280112044 - nodes in this community are weakly interconnected._
- **Why does `FeatureWorkflow` connect `features.ts` to `store.ts`, `.transaction`, `Store`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.055345911949685536 - nodes in this community are weakly interconnected._
- **Should `hasUncertainEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.03709004174120453 - nodes in this community are weakly interconnected._