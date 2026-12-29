# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2023 files · ~922,549 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11158 nodes · 53155 edges · 229 communities (220 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1539 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0326b3c8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- plan-handoff.ts
- hasUncertainEffects
- cx
- officeTime
- workKey
- publish-metadata.ts
- MaintenanceRun
- run-retrospective.ts
- resume-arrivals.ts
- agents.ts
- deliveryInputSha256
- Engine
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- knowledge.ts
- digest
- scan.ts
- OfficeProject
- deployed-fixes.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- worker-runtime.ts
- display-check.ts
- .save
- review-dependencies.ts
- github.ts
- accessibility-sources.ts
- Role
- ref_node_crypto
- local-config.ts
- Coordinator
- .getEffect
- ref_node_sqlite
- original-git.ts
- project-bindings.ts
- project-graphql.ts
- MapView.tsx
- trial-pr-edit.ts
- covered-alert/observe.ts
- incidents.ts
- scheduled-captures.ts
- offices.ts
- installation-token.ts
- cx
- admit-improvement.ts
- process.ts
- features.ts
- credential-spans.ts
- stopped-record.ts
- native-reads.ts
- time-readback.ts
- holdReason
- maintenance/maintenance.ts
- lesson-selection.ts
- cms-handoff/capture.ts
- blocker-followups.ts
- remove-candidate.ts
- pilot-delivery.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- sign-in-unpark.ts
- Ticket
- coordination.ts
- pr-observation-graphql.ts
- Conversation.tsx
- delivery-retry.ts
- authorization.ts
- metadata-admission.ts
- investigations/ledger.ts
- judge-resumes.ts
- retrospective-facts.ts
- release-marker-stop.ts
- scheduled-work.ts
- provider-observation.ts
- spawn-command.ts
- pr-metadata.ts
- bot-redo/request.ts
- promotion-pr.ts
- run.ts
- report-evidence.ts
- features/commands.ts
- retry-publication.ts
- TimeBook.tsx
- on-merge-sync.cjs
- hours-history.ts
- board-preflight.ts
- replay.ts
- source-scan-archive.ts
- ref_node_child_process
- quota-governor.ts
- ref_zod
- TeamMessage
- common.cjs
- projectPolicy
- weekly-rollup.ts
- sealed-source-capture.ts
- preferences-store.ts
- state-parts.ts
- assignment-poll.ts
- release-manifest.ts
- ticket-evidence.ts
- source-comparison-packet.ts
- jiraBinding
- readiness/failed-check-diagnosis.ts
- snapshot-stores.ts
- failed-native-files.ts
- indeterminate
- run-accounting.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- intent.ts
- time-ledger.ts
- it-specialist.ts
- merge-wiki-sync.cjs
- daily-cto.ts
- readBoundedNoFollowSync
- credential-spans.ts
- publish-pr.ts
- observe-github-merges.ts
- quota-writer-attribution.ts
- jira-to-do.ts
- recovery-read-scope.ts
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- DeploymentFence
- work.ts
- workflow-log/capture.ts
- failed-check-execution.ts
- writer-admission.ts
- session-context-client.ts
- refused-qa-result.ts
- excerpts.ts
- session-inventory-worker.ts
- session-bridge.ts
- github-calls.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- .emit
- store/effects.ts
- time-scope.ts
- session-context-file.ts
- resolve-recipient.ts
- metadata-context.ts
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- github-delivery.ts
- RecoveryReadEvidence
- recorded-gh-command.ts
- npm-proof.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- scoped-reads.ts
- restoreInPlace
- session-context-file.ts
- refresh-issue-state.cjs
- shared.ts
- retrospective-subject.ts
- session-scope.ts
- recorded-gh-command.ts
- record-push.ts
- session-scope.ts
- marker-correction.ts
- normalize-question.ts
- GitHubOperations
- write-boundary.ts
- sanitize
- outbox.ts
- notifications.ts
- schema-refusal.ts
- dependabot-tracker-timeline.ts
- pnpm-age-violation.ts
- TicketJob
- Execute
- delivery-scratch.ts
- proof-comment.ts
- source-review-boundary.ts
- bareSpans
- reconcile-merges.cjs
- app-config.ts
- release-marker-policy.ts
- checkedProjectKey
- json-layers.ts
- packed-consumer-pnpm.ts
- interrupted-work-recovery.ts
- Execute
- redact-evidence.ts
- corrected-metadata.ts
- detail-html.cjs
- timed-statements.ts
- failed-native-archive.ts
- attested-metadata-advisories.ts
- bare-value.ts
- http/commands.ts
- QAResultsCard.tsx
- retired-links.cjs
- metadata-park-words.ts
- HistoryRefusal
- GitHubDelivery
- release-unpark.ts
- compare-handoffs.ts
- session-coverage.ts
- plan-competition.ts
- validate_pr_body.cjs
- extract-worker.mjs
- wait-idle.ts
- legacy-repair-binding.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- JiraWorklogTransport
- create-candidate.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 794 edges
2. `TicketJob` - 482 edges
3. `digest()` - 428 edges
4. `GitHubDelivery` - 264 edges
5. `command()` - 219 edges
6. `holdReason()` - 207 edges
7. `currentAssignment()` - 200 edges
8. `workKey()` - 172 edges
9. `StageResult` - 161 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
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

## Communities (229 total, 9 thin omitted)

### Community 0 - "plan-handoff.ts"
Cohesion: 0.16
Nodes (27): assertPlanIssue(), assertPlanOwner(), issueInputs(), planBinding(), planningCandidate(), planWorker(), readPlanBinding(), requireClearOwner() (+19 more)

### Community 1 - "hasUncertainEffects"
Cohesion: 0.06
Nodes (70): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+62 more)

### Community 2 - "cx"
Cohesion: 0.08
Nodes (79): Conversation(), Outbox(), FeatureConversation(), FeatureDocuments(), MarkdownBody, views, FeatureList(), FeatureOverview() (+71 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (79): followUpPicture(), publishITReport(), clockOptions, day, Instant, milliseconds, minutes, officeDate() (+71 more)

### Community 4 - "workKey"
Cohesion: 0.06
Nodes (63): hasLaneEffect(), Route, ClaimStore, originalClaimIds(), originalClaims(), accounting, DeliverySubject, nonDelivery (+55 more)

### Community 5 - "publish-metadata.ts"
Cohesion: 0.16
Nodes (34): assertMetadataRecheckCardsCurrent(), verifyPublishedMetadataComment(), verifyAttestedPostWrite(), assertAttestedSelection(), currentAttestedRecheck(), verifyCorrection(), assessPRMetadata(), captureAssessment() (+26 more)

### Community 6 - "MaintenanceRun"
Cohesion: 0.11
Nodes (25): CheckpointEligibility, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR (+17 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (113): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+105 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (95): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+87 more)

### Community 9 - "agents.ts"
Cohesion: 0.03
Nodes (74): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+66 more)

### Community 10 - "deliveryInputSha256"
Cohesion: 0.04
Nodes (142): assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), DECISION_KINDS, needsDecision() (+134 more)

### Community 11 - "Engine"
Cohesion: 0.06
Nodes (14): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+6 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.09
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+33 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (74): runningRevision(), runningRevision(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+66 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): effectIdGuard(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+68 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.06
Nodes (49): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), recordCitations() (+41 more)

### Community 16 - "digest"
Cohesion: 0.05
Nodes (123): recoverCTOInput(), pendingQuotaWriter(), inspectionOverrides(), namedRepairIds(), deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput (+115 more)

### Community 17 - "scan.ts"
Cohesion: 0.06
Nodes (77): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+69 more)

### Community 18 - "OfficeProject"
Cohesion: 0.08
Nodes (46): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+38 more)

### Community 19 - "deployed-fixes.ts"
Cohesion: 0.10
Nodes (39): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+31 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (67): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+59 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.10
Nodes (22): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+14 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.09
Nodes (37): planningOwner(), CitationSchema, SourceVersions, sourceVersions(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+29 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (92): employeeDecision(), lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation() (+84 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.10
Nodes (55): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+47 more)

### Community 25 - "deploy.ts"
Cohesion: 0.06
Nodes (79): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+71 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (68): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), assertBriefingScope(), clearUnblockBrief(), key() (+60 more)

### Community 27 - "display-check.ts"
Cohesion: 0.06
Nodes (61): ActionFact, actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction() (+53 more)

### Community 28 - ".save"
Cohesion: 0.08
Nodes (42): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+34 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (64): [cmd,...rawArgs], AppTrialCommandIO, record(), INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath() (+56 more)

### Community 30 - "github.ts"
Cohesion: 0.09
Nodes (25): withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues() (+17 more)

### Community 31 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (66): defaultPickupStatus(), ensurePickupCard(), PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number() (+58 more)

### Community 32 - "Role"
Cohesion: 0.09
Nodes (42): DeliverySlot, label(), personaContext(), Contribution, Experience, Limits, Mode, Specialty (+34 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.12
Nodes (62): coveredAuthority(), canonical(), checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+54 more)

### Community 34 - "local-config.ts"
Cohesion: 0.06
Nodes (64): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), FeaturePlanningBindings, ownAzureCheck() (+56 more)

### Community 35 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 36 - ".getEffect"
Cohesion: 0.06
Nodes (85): activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), settleNotLanded(), AlertIssue, alertIssueBody() (+77 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): assessmentSubject(), privateInventory(), backupDependencies(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+58 more)

### Community 38 - "original-git.ts"
Cohesion: 0.15
Nodes (35): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), fetchMissingTips() (+27 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.10
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 40 - "project-graphql.ts"
Cohesion: 0.07
Nodes (75): readBackLegacyLane(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), CARD_STATUS_QUERY (+67 more)

### Community 41 - "MapView.tsx"
Cohesion: 0.03
Nodes (112): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+104 more)

### Community 42 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (71): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+63 more)

### Community 43 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (53): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback() (+45 more)

### Community 44 - "incidents.ts"
Cohesion: 0.05
Nodes (90): attributedRecords(), foldsItsRun(), ObservedIncident, ObservedSubject, citationFault(), dismiss(), dismissalLapse(), invalidateDismissals() (+82 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (42): automaticPickupStatus(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+34 more)

### Community 46 - "offices.ts"
Cohesion: 0.04
Nodes (43): project, [projectId, jobId, ...extra], [id, job, ...extra], project, writerOutbox(), QuestionNotifications, connectInitiative(), BrainGraph (+35 more)

### Community 47 - "installation-token.ts"
Cohesion: 0.07
Nodes (30): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+22 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (84): writerRefused(), writerSuccessor(), hasIssueBody(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+76 more)

### Community 50 - "process.ts"
Cohesion: 0.08
Nodes (22): GitHubFeaturePublisher, JiraFeaturePublisher, credentialOptions(), checks, checkWikiMerge(), earlierChecker, Failure, markdown() (+14 more)

### Community 51 - "features.ts"
Cohesion: 0.07
Nodes (61): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+53 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+58 more)

### Community 54 - "native-reads.ts"
Cohesion: 0.50
Nodes (4): decode(), Native, NativeRead, nativeReads()

### Community 55 - "time-readback.ts"
Cohesion: 0.12
Nodes (25): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+17 more)

### Community 56 - "holdReason"
Cohesion: 0.03
Nodes (243): currentBoundWorker(), readBoundResult(), inspect(), acceptStageResult(), openFindingsStop(), acceptConflictRepair(), approachApplies(), closeoutReceipt() (+235 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (50): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+42 more)

### Community 58 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (54): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+46 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (36): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+28 more)

### Community 60 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), canFileGithubIssue() (+47 more)

### Community 61 - "remove-candidate.ts"
Cohesion: 0.10
Nodes (44): initialBacklog(), initialManualStart(), recordCandidateCleanup(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity() (+36 more)

### Community 62 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (39): approvedDelivery(), bindDelivery(), featureEffectGate(), bindFeature(), currentApproval(), enrolled(), featureGate(), predecessorComplete() (+31 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (64): original(), BaselineClaim, handoffFinding(), sourceHandoff(), readRetainedSource(), IssueEvidence, issueLines(), issueSource() (+56 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (62): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+54 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 66 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (35): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText() (+27 more)

### Community 67 - "Ticket"
Cohesion: 0.07
Nodes (39): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), jiraReconcilePrompt(), jiraStagePrompt(), resolvedDecisionNote() (+31 more)

### Community 68 - "coordination.ts"
Cohesion: 0.10
Nodes (39): compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), completeNativeCheckpoint(), BrainFollowup (+31 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+38 more)

### Community 70 - "Conversation.tsx"
Cohesion: 0.12
Nodes (30): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), DrawerHeading(), DrawerPage() (+22 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (71): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+63 more)

### Community 72 - "authorization.ts"
Cohesion: 0.08
Nodes (78): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+70 more)

### Community 73 - "metadata-admission.ts"
Cohesion: 0.17
Nodes (29): metadataCarriedAdvisoryIds(), ownedBefore(), reviewAdvisoryIds(), publishedMetadataRecheckCurrent(), recoverMetadataPark(), assertDescriptionScope(), reviewedDescription(), matchesAttestedRevision() (+21 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (34): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+26 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (53): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+45 more)

### Community 76 - "retrospective-facts.ts"
Cohesion: 0.05
Nodes (62): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+54 more)

### Community 77 - "release-marker-stop.ts"
Cohesion: 0.11
Nodes (30): CheckoutMismatch, Classification, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+22 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (51): conversationResolved(), readOnlyHistory(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+43 more)

### Community 79 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), observeWikiRepair(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.11
Nodes (26): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+18 more)

### Community 81 - "pr-metadata.ts"
Cohesion: 0.09
Nodes (32): Binding, Content, matchesAttestedWrite(), matchesPatchTarget(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+24 more)

### Community 82 - "bot-redo/request.ts"
Cohesion: 0.10
Nodes (52): MISSING_NATIVE_LINK, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase() (+44 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 85 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.17
Nodes (37): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption(), draftInputDigest() (+29 more)

### Community 87 - "retry-publication.ts"
Cohesion: 0.18
Nodes (10): Attempt, commit, date, files, id, pull, ref, refresh (+2 more)

### Community 88 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (34): LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+26 more)

### Community 89 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.18
Nodes (21): Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+13 more)

### Community 91 - "board-preflight.ts"
Cohesion: 0.07
Nodes (84): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+76 more)

### Community 92 - "replay.ts"
Cohesion: 0.11
Nodes (23): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+15 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.12
Nodes (15): CaptureRecipient, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, assertCurrentSourceAcceptance(), buildSourcePacket(), prepareSourceEvidence() (+7 more)

### Community 94 - "ref_node_child_process"
Cohesion: 0.09
Nodes (22): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+14 more)

### Community 95 - "quota-governor.ts"
Cohesion: 0.11
Nodes (20): GraphqlAnswer, graphqlAnswer(), responseBody(), CORE_RESERVE, PROBE_INTERVAL_MS, QuotaGovernor, QuotaRefusal, RefusalDeadline (+12 more)

### Community 96 - "ref_zod"
Cohesion: 0.11
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 97 - "TeamMessage"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), HandoffEvidence, certainReceipts() (+29 more)

### Community 98 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 99 - "projectPolicy"
Cohesion: 0.09
Nodes (29): file, run, runs, safeComparison(), sha, time, publisherReviewEvidence(), ReviewStart (+21 more)

### Community 100 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (27): expireLessons(), expiring(), graduateLessons(), graduating(), retire(), RollupResult, KnowledgeRunner, RETROSPECTIVE_TIMEOUT (+19 more)

### Community 101 - "sealed-source-capture.ts"
Cohesion: 0.27
Nodes (10): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+2 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.17
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 104 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (131): currentOutbox(), refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+123 more)

### Community 105 - "release-manifest.ts"
Cohesion: 0.11
Nodes (29): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+21 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (29): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+21 more)

### Community 107 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 108 - "jiraBinding"
Cohesion: 0.07
Nodes (37): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+29 more)

### Community 109 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (25): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+17 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 111 - "failed-native-files.ts"
Cohesion: 0.09
Nodes (25): withWriteCredential(), author, card, checkout, comment, commit, failure, final (+17 more)

### Community 112 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 113 - "run-accounting.ts"
Cohesion: 0.06
Nodes (54): BoundedRead, backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens, FIELDS (+46 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.09
Nodes (46): Body, DeploymentFenceState, fenceTokenDigest(), CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+38 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.06
Nodes (37): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+29 more)

### Community 117 - "intent.ts"
Cohesion: 0.13
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 118 - "time-ledger.ts"
Cohesion: 0.15
Nodes (25): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds() (+17 more)

### Community 119 - "it-specialist.ts"
Cohesion: 0.15
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+13 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (61): leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO (+53 more)

### Community 122 - "readBoundedNoFollowSync"
Cohesion: 0.22
Nodes (14): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 124 - "publish-pr.ts"
Cohesion: 0.16
Nodes (24): retryRead(), readCorrection(), correctionPush(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, lintPRContent() (+16 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "quota-writer-attribution.ts"
Cohesion: 0.20
Nodes (16): done(), readBoundedNoFollow(), attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader() (+8 more)

### Community 127 - "jira-to-do.ts"
Cohesion: 0.15
Nodes (22): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+14 more)

### Community 128 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (51): nextAttemptAt(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop() (+43 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.12
Nodes (15): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 133 - "work.ts"
Cohesion: 0.13
Nodes (20): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+12 more)

### Community 134 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (32): auditGhOptions, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+24 more)

### Community 135 - "failed-check-execution.ts"
Cohesion: 0.16
Nodes (18): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+10 more)

### Community 136 - "writer-admission.ts"
Cohesion: 0.22
Nodes (23): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+15 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 138 - "refused-qa-result.ts"
Cohesion: 0.13
Nodes (20): QA_STAGES, Reviewed, withoutReviewAdvisories(), originalCase(), refusal, assessment, caseAssessment, commit (+12 more)

### Community 139 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 140 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 141 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "github-calls.ts"
Cohesion: 0.14
Nodes (12): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, bindGitHubRunner() (+4 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): NOT_LANDED_SETTLE_MS, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+20 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - ".emit"
Cohesion: 0.08
Nodes (51): reconcileConversation(), createFeature(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), planningContext() (+43 more)

### Community 147 - "store/effects.ts"
Cohesion: 0.21
Nodes (17): CommentReceipt, botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), AppTrialResult, nextStep(), trialResult() (+9 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "resolve-recipient.ts"
Cohesion: 0.16
Nodes (15): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+7 more)

### Community 151 - "metadata-context.ts"
Cohesion: 0.22
Nodes (15): attestedPredecessor(), correctionHeads(), published(), validCorrectionHistory(), settledEarlierMetadataRepair(), dispatchedMetadataEffect(), savedMetadataReview(), Selection (+7 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (41): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+33 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "github-delivery.ts"
Cohesion: 0.03
Nodes (125): BasePreflightBoardRetry, readBoundRecovery(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore() (+117 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.07
Nodes (57): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+49 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "scoped-reads.ts"
Cohesion: 0.13
Nodes (22): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+14 more)

### Community 163 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 164 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "shared.ts"
Cohesion: 0.03
Nodes (142): ConversationRetry, isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), actionInventory(), NativeAction (+134 more)

### Community 167 - "retrospective-subject.ts"
Cohesion: 0.18
Nodes (16): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+8 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "record-push.ts"
Cohesion: 0.15
Nodes (16): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+8 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.09
Nodes (42): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, retain() (+34 more)

### Community 173 - "normalize-question.ts"
Cohesion: 0.27
Nodes (10): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId() (+2 more)

### Community 174 - "GitHubOperations"
Cohesion: 0.19
Nodes (10): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, validateGitHubIssue(), Assessment (+2 more)

### Community 175 - "write-boundary.ts"
Cohesion: 0.06
Nodes (66): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, prEditProofRefusal(), appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime (+58 more)

### Community 176 - "sanitize"
Cohesion: 0.06
Nodes (50): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+42 more)

### Community 177 - "outbox.ts"
Cohesion: 0.06
Nodes (63): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+55 more)

### Community 178 - "notifications.ts"
Cohesion: 0.07
Nodes (37): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+29 more)

### Community 179 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 180 - "dependabot-tracker-timeline.ts"
Cohesion: 0.15
Nodes (15): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+7 more)

### Community 181 - "pnpm-age-violation.ts"
Cohesion: 0.26
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 182 - "TicketJob"
Cohesion: 0.04
Nodes (111): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+103 more)

### Community 183 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 184 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 185 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 186 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+10 more)

### Community 187 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "app-config.ts"
Cohesion: 0.32
Nodes (14): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+6 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "checkedProjectKey"
Cohesion: 0.06
Nodes (78): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), normalizeStatement(), coverageInputs() (+70 more)

### Community 192 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 194 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 195 - "Execute"
Cohesion: 0.07
Nodes (56): Execute, readBackOrThrow(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR() (+48 more)

### Community 196 - "redact-evidence.ts"
Cohesion: 0.11
Nodes (17): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+9 more)

### Community 197 - "corrected-metadata.ts"
Cohesion: 0.29
Nodes (9): CLOSING_LINK_QUERY, queueCorrectedMetadata(), selection, sha, unpublished(), queueConflictCorrection(), Selection, reselectCorrection() (+1 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 200 - "failed-native-archive.ts"
Cohesion: 0.10
Nodes (27): dailyCheckpointRoute(), Project, checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory() (+19 more)

### Community 201 - "attested-metadata-advisories.ts"
Cohesion: 0.38
Nodes (8): acceptedConflictUpdate(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), retainsMetadataAdvisories(), conflictMetadataAdvisories(), uniquelyAdvisory(), publishedStep()

### Community 202 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 203 - "http/commands.ts"
Cohesion: 0.06
Nodes (55): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), explainRetirement(), laneRefusal, retryCaseLaneReadback(), commit (+47 more)

### Community 204 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 207 - "HistoryRefusal"
Cohesion: 0.07
Nodes (56): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+48 more)

### Community 208 - "GitHubDelivery"
Cohesion: 0.05
Nodes (112): assertDeliveryMayMutate(), majorBranch(), majorIdentityRefusal(), shown(), resumeProviderReviews(), GitHubDelivery, observe(), settleOwnerMergedStopped() (+104 more)

### Community 209 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 210 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 211 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 212 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 216 - "legacy-repair-binding.ts"
Cohesion: 0.50
Nodes (3): commit, LegacyRepairBinding, path

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "create-candidate.ts"
Cohesion: 0.17
Nodes (18): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+10 more)

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `plan-handoff.ts`, `hasUncertainEffects`, `workKey`, `MaintenanceRun`, `run-retrospective.ts`, `resume-arrivals.ts`, `agents.ts`, `deliveryInputSha256`, `Engine`, `index.ts`, `metadata-recheck-cards.ts`, `knowledge.ts`, `digest`, `OfficeProject`, `deployed-fixes.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `worker-runtime.ts`, `display-check.ts`, `.save`, `github.ts`, `accessibility-sources.ts`, `ref_node_crypto`, `.getEffect`, `ref_node_sqlite`, `project-bindings.ts`, `project-graphql.ts`, `trial-pr-edit.ts`, `covered-alert/observe.ts`, `incidents.ts`, `scheduled-captures.ts`, `offices.ts`, `admit-improvement.ts`, `process.ts`, `features.ts`, `stopped-record.ts`, `time-readback.ts`, `holdReason`, `maintenance/maintenance.ts`, `lesson-selection.ts`, `cms-handoff/capture.ts`, `blocker-followups.ts`, `remove-candidate.ts`, `pilot-delivery.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `sign-in-unpark.ts`, `Ticket`, `coordination.ts`, `pr-observation-graphql.ts`, `delivery-retry.ts`, `authorization.ts`, `metadata-admission.ts`, `investigations/ledger.ts`, `judge-resumes.ts`, `retrospective-facts.ts`, `release-marker-stop.ts`, `scheduled-work.ts`, `provider-observation.ts`, `pr-metadata.ts`, `bot-redo/request.ts`, `promotion-pr.ts`, `run.ts`, `features/commands.ts`, `hours-history.ts`, `board-preflight.ts`, `ref_zod`, `TeamMessage`, `weekly-rollup.ts`, `state-parts.ts`, `assignment-poll.ts`, `ticket-evidence.ts`, `source-comparison-packet.ts`, `jiraBinding`, `failed-native-files.ts`, `indeterminate`, `run-accounting.ts`, `service-health.ts`, `intent.ts`, `time-ledger.ts`, `it-specialist.ts`, `daily-cto.ts`, `readBoundedNoFollowSync`, `publish-pr.ts`, `observe-github-merges.ts`, `read-only-stop.ts`, `scheduler.ts`, `writer-admission.ts`, `refused-qa-result.ts`, `session-bridge.ts`, `time-scope.ts`, `cost-ledger.ts`, `.emit`, `store/effects.ts`, `metadata-context.ts`, `pre-tool-vendor-readback.ts`, `github-delivery.ts`, `workflow-audit/audit.ts`, `scoped-reads.ts`, `retrospective-subject.ts`, `record-push.ts`, `marker-correction.ts`, `GitHubOperations`, `write-boundary.ts`, `sanitize`, `outbox.ts`, `notifications.ts`, `dependabot-tracker-timeline.ts`, `TicketJob`, `Execute`, `delivery-scratch.ts`, `proof-comment.ts`, `source-review-boundary.ts`, `checkedProjectKey`, `interrupted-work-recovery.ts`, `Execute`, `redact-evidence.ts`, `corrected-metadata.ts`, `failed-native-archive.ts`, `attested-metadata-advisories.ts`, `http/commands.ts`, `HistoryRefusal`, `GitHubDelivery`, `release-unpark.ts`, `create-candidate.ts`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `hasUncertainEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.057967313585291114 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `recovery-read-scope.ts`, `hasUncertainEffects`, `plan-handoff.ts`, `scheduler.ts`, `workKey`, `publish-metadata.ts`, `MaintenanceRun`, `run-retrospective.ts`, `writer-admission.ts`, `resume-arrivals.ts`, `deliveryInputSha256`, `refused-qa-result.ts`, `call-scope.ts`, `cx`, `metadata-recheck-cards.ts`, `digest`, `scan.ts`, `metadata-context.ts`, `github-delivery.ts`, `workflow-audit/audit.ts`, `ref_node_crypto`, `.getEffect`, `shared.ts`, `original-git.ts`, `project-graphql.ts`, `retrospective-subject.ts`, `record-push.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `outbox.ts`, `stopped-record.ts`, `holdReason`, `delivery-scratch.ts`, `proof-comment.ts`, `remove-candidate.ts`, `pilot-delivery.ts`, `sign-in-unpark.ts`, `Execute`, `interrupted-work-recovery.ts`, `corrected-metadata.ts`, `coordination.ts`, `delivery-retry.ts`, `authorization.ts`, `metadata-admission.ts`, `attested-metadata-advisories.ts`, `QAResultsCard.tsx`, `release-marker-stop.ts`, `scheduled-work.ts`, `HistoryRefusal`, `GitHubDelivery`, `release-unpark.ts`, `pr-metadata.ts`, `bot-redo/request.ts`, `plan-competition.ts`, `board-preflight.ts`, `create-candidate.ts`, `projectPolicy`, `assignment-poll.ts`, `readiness/failed-check-diagnosis.ts`, `it-specialist.ts`, `daily-cto.ts`, `publish-pr.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.07757575757575758 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `MaintenanceRun`, `run-retrospective.ts`, `agents.ts`, `deliveryInputSha256`, `Engine`, `call-scope.ts`, `index.ts`, `session-bridge.ts`, `cost-ledger.ts`, `.emit`, `deployed-fixes.ts`, `OfficeProject`, `incidents/routes.ts`, `ref_node_fs`, `pre-tool-vendor-readback.ts`, `github-delivery.ts`, `deploy.ts`, `.save`, `worker-runtime.ts`, `github.ts`, `accessibility-sources.ts`, `.getEffect`, `ref_node_sqlite`, `shared.ts`, `original-git.ts`, `project-graphql.ts`, `project-bindings.ts`, `record-push.ts`, `offices.ts`, `GitHubOperations`, `admit-improvement.ts`, `notifications.ts`, `features.ts`, `TicketJob`, `time-readback.ts`, `holdReason`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `remove-candidate.ts`, `pilot-delivery.ts`, `checkedProjectKey`, `ticket-stage-runner.ts`, `source-review-evidence.ts`, `jira-time.ts`, `Ticket`, `coordination.ts`, `redact-evidence.ts`, `delivery-retry.ts`, `authorization.ts`, `failed-native-archive.ts`, `http/commands.ts`, `provider-observation.ts`, `GitHubDelivery`, `bot-redo/request.ts`, `hours-history.ts`, `board-preflight.ts`, `create-candidate.ts`, `source-scan-archive.ts`, `ref_zod`, `weekly-rollup.ts`, `release-manifest.ts`, `ticket-evidence.ts`, `jiraBinding`, `failed-native-files.ts`, `deploy-command.ts`, `service-health.ts`, `intent.ts`, `time-ledger.ts`, `publish-pr.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.0640533778148457 - nodes in this community are weakly interconnected._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.060784313725490195 - nodes in this community are weakly interconnected._