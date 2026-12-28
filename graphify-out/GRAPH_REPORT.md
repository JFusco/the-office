# Graph Report - the-office  (2026-12-28)

## Corpus Check
- 2012 files · ~913,061 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11079 nodes · 52450 edges · 233 communities (225 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1519 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0a362b7d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- github-delivery.ts
- project-graphql.ts
- dependencies.ts
- officeTime
- metadata-admission.ts
- publish-metadata.ts
- github.ts
- run-retrospective.ts
- resume-arrivals.ts
- metadata-park-words.ts
- decide-review.ts
- .emit
- app-readiness.ts
- index.ts
- metadata-recheck-cards.ts
- offices.ts
- sanitize
- scan.ts
- activeEffectId
- display-check.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- knowledge.ts
- ref_zod
- .save
- review-dependencies.ts
- assignment-poll.ts
- features.ts
- Role
- ref_node_crypto
- http/commands.ts
- review-advisories.ts
- brain/reader.ts
- ref_node_sqlite
- original-git.ts
- project-bindings.ts
- shared.ts
- incident-command.ts
- trial-comment.ts
- covered-alert/observe.ts
- incidents.ts
- scheduled-captures.ts
- project-binding-blocks.ts
- Effects
- cx
- Lesson
- goal-reporting.ts
- process.ts
- credential-spans.ts
- stopped-record.ts
- failed-native-files.ts
- enrollment-gate.ts
- worker-runtime.ts
- maintenance/maintenance.ts
- MapView.tsx
- cms-handoff/capture.ts
- scheduled-captures.ts
- readback-evidence.ts
- config.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- Conversation.tsx
- read-only-stop.ts
- coordination.ts
- pr-observation-graphql.ts
- weekly-rollup.ts
- pr-observation-graphql.ts
- marker-correction.ts
- RecoveryReadEvidence
- investigations/ledger.ts
- judge-resumes.ts
- retrospective-facts.ts
- automation-merge.ts
- scheduled-work.ts
- azure.ts
- spawn-command.ts
- call-scope.ts
- request.ts
- promotion-pr.ts
- outbox.ts
- agents.ts
- features/commands.ts
- verified-ci-retry.ts
- TimeBook.tsx
- commit-object.ts
- hours-history.ts
- restart-writer.ts
- attested-metadata-intent.ts
- source-scan-archive.ts
- major-upgrades/assignment.ts
- time-readback.ts
- promotion-pr.ts
- it-request.ts
- quota-writer-attribution.ts
- effect.ts
- observe-failed-merge-checks.ts
- Offices
- preferences-store.ts
- state-parts.ts
- GitHubDelivery
- service-plist.ts
- ticket-evidence.ts
- writer-admission.ts
- report-evidence.ts
- owned-artifact.ts
- snapshot-stores.ts
- lifecycle/contract.ts
- indeterminate
- route-activation.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- redact-evidence.ts
- trial-pr-edit.ts
- .getEffect
- merge-wiki-sync.cjs
- goal-reviews.ts
- installation-token.ts
- credential-spans.ts
- notifications.ts
- merge-wiki-sync.cjs
- run-accounting.ts
- scan
- contracts/write-identity.ts
- audit-plan-candidates.cjs
- own-work.ts
- scheduler.ts
- engine.ts
- work.ts
- time-ledger.ts
- readiness/failed-check-diagnosis.ts
- Store
- session-context-client.ts
- proof-comment.ts
- workflow-log/capture.ts
- owner-merged-stopped.ts
- session-bridge.ts
- push-credentials.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- metadata-context.ts
- AgentDesk.tsx
- time-scope.ts
- session-context-file.ts
- publish-pr.ts
- JiraIssuePublisher
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- on-merge-sync.cjs
- move-aside.ts
- recorded-gh-command.ts
- security.ts
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- accept-stage-result.ts
- local-config.ts
- session-context-file.ts
- refresh-issue-state.cjs
- digest
- resume-after-sign-in.ts
- session-scope.ts
- recorded-gh-command.ts
- github-readiness.ts
- session-scope.ts
- unpublished-candidate.ts
- http/context.ts
- daily-cto.ts
- app-config.ts
- conversations/conversations.ts
- metadata-review.ts
- wait-idle.ts
- ControlStore
- packed-consumer-pnpm.ts
- .now
- ref_node_util
- common.cjs
- dependabot-tracker-timeline.ts
- pr-metadata.ts
- control-store.ts
- prewriter.ts
- reconcile-merges.cjs
- github-proof.ts
- release-marker-policy.ts
- wiki-check.ts
- transport.ts
- bot-redo/ledger.ts
- compare-handoffs.ts
- recovery-ledger.ts
- controller-runtime.ts
- launch-profile.ts
- detail-html.cjs
- workflow-log/assignment.ts
- windowFor
- scheduled
- claude-session-context.ts
- cms-handoff/selection.ts
- source-comparison-packet.ts
- retired-links.cjs
- session-coverage.ts
- HistoryRefusal
- ref_node_path
- reuse-quality.mjs
- DeploymentFence
- command-registry.ts
- evidence-artifacts.ts
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- live-reach.ts
- extract-worker.mjs
- ref_node_child_process
- handover-cms.ts
- plan-competition.ts
- link-draft-issue.ts
- highestStableAtLeast
- session-snapshot-cleanup.ts
- unit-test-scope.mjs
- covered-alert-inventory.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 785 edges
2. `TicketJob` - 476 edges
3. `digest()` - 411 edges
4. `GitHubDelivery` - 258 edges
5. `command()` - 219 edges
6. `holdReason()` - 207 edges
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
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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

## Communities (233 total, 8 thin omitted)

### Community 0 - "github-delivery.ts"
Cohesion: 0.03
Nodes (143): BasePreflightBoardRetry, scratchInstructions(), verifySuccessorRun(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+135 more)

### Community 1 - "project-graphql.ts"
Cohesion: 0.06
Nodes (86): resumeBasePreflightBoard(), readQuotaEffects(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+78 more)

### Community 2 - "dependencies.ts"
Cohesion: 0.08
Nodes (46): replacedReadback(), WriterEvidence, coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites() (+38 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (111): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+103 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.12
Nodes (40): metadataParkRecheck(), recoverMetadataPark(), assertDescriptionScope(), reviewedDescription(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite() (+32 more)

### Community 5 - "publish-metadata.ts"
Cohesion: 0.15
Nodes (34): CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush() (+26 more)

### Community 6 - "github.ts"
Cohesion: 0.07
Nodes (45): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, GraphqlAnswer, graphqlAnswer(), responseBody(), boardStatusIdentity(), Field (+37 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (96): bindLegacyRetries(), LEGACY_LIMIT, reportTicket(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction() (+88 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (88): writerOutbox(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+80 more)

### Community 9 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 10 - "decide-review.ts"
Cohesion: 0.05
Nodes (111): reviewedImplementer(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach(), classifyStop() (+103 more)

### Community 11 - ".emit"
Cohesion: 0.03
Nodes (154): reconcileConversation(), recoverCompletedQuota(), cleanupDeliveryScratch(), resumeLinkedDelivery(), needsReconciliation(), recordJobApproach(), observePrerequisites(), acceptCorrection() (+146 more)

### Community 12 - "app-readiness.ts"
Cohesion: 0.07
Nodes (19): GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER (+11 more)

### Community 13 - "index.ts"
Cohesion: 0.06
Nodes (62): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+54 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (91): requireDeliveryAuthority(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+83 more)

### Community 15 - "offices.ts"
Cohesion: 0.06
Nodes (89): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+81 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (91): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+83 more)

### Community 17 - "scan.ts"
Cohesion: 0.07
Nodes (63): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+55 more)

### Community 18 - "activeEffectId"
Cohesion: 0.10
Nodes (60): hasOrdinaryLaneWrite(), laneEffectKey(), activeEffectId(), shown(), guardBoardMerge(), restoreBlockedDecision(), blockEffects(), BlockReadPhase (+52 more)

### Community 19 - "display-check.ts"
Cohesion: 0.05
Nodes (88): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+80 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (66): activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish(), start() (+58 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.06
Nodes (52): knowledgeOutbox(), TeamView, DailyCTOSummary, vendorReadbackDetail(), checkpointWorkHistory(), runStatusLabels, Conversation(), DAYS (+44 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (60): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+52 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (121): OfficeProposal, RetrospectiveRecord, WeeklyRollup, lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), ApprovalPreview() (+113 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (71): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+63 more)

### Community 25 - "deploy.ts"
Cohesion: 0.10
Nodes (53): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), abandon(), advance() (+45 more)

### Community 26 - "knowledge.ts"
Cohesion: 0.05
Nodes (85): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+77 more)

### Community 27 - "ref_zod"
Cohesion: 0.09
Nodes (28): ActionFact, harperReviewed(), maintenanceAction(), coveredMaintenanceStop(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion() (+20 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (71): assignmentKnowledge(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+63 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (62): INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), restoreInventory() (+54 more)

### Community 30 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (64): currentOutbox(), refreshBacklogPromotionOutbox(), cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions() (+56 more)

### Community 31 - "features.ts"
Cohesion: 0.06
Nodes (51): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+43 more)

### Community 32 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+32 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.11
Nodes (65): canonical(), displayBySubject(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+57 more)

### Community 34 - "http/commands.ts"
Cohesion: 0.05
Nodes (60): recoverCTOInput(), pendingQuotaBaseRecovery(), boardPreflightCandidate(), enqueueMetadataRecovery(), hash, originalMetadataWorker(), readerStage, laneRefusal (+52 more)

### Community 35 - "review-advisories.ts"
Cohesion: 0.53
Nodes (5): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed

### Community 36 - "brain/reader.ts"
Cohesion: 0.10
Nodes (19): knowledgeActivity(), knowledgeActivityPage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+11 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (64): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+56 more)

### Community 38 - "original-git.ts"
Cohesion: 0.21
Nodes (24): fetchMissingTips(), MarkerObservation, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable() (+16 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.09
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 40 - "shared.ts"
Cohesion: 0.06
Nodes (45): namedRepairIds(), DECISION_KINDS, publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+37 more)

### Community 41 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 42 - "trial-comment.ts"
Cohesion: 0.11
Nodes (42): CommentReceipt, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitBound() (+34 more)

### Community 43 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (78): maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity() (+70 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), incidentId() (+44 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (57): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+49 more)

### Community 46 - "project-binding-blocks.ts"
Cohesion: 0.12
Nodes (30): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), azureSchema (+22 more)

### Community 47 - "Effects"
Cohesion: 0.07
Nodes (50): pendingQuotaWriter(), initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), candidateDirectoryIdentity(), CandidateRemoval (+42 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 49 - "Lesson"
Cohesion: 0.07
Nodes (66): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, assessLessonGap(), assessment, sentence, checkExistingWork() (+58 more)

### Community 50 - "goal-reporting.ts"
Cohesion: 0.12
Nodes (33): githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB (+25 more)

### Community 51 - "process.ts"
Cohesion: 0.06
Nodes (67): [id, job, ...extra], project, approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+59 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): capabilityBlockedReviews(), latestReviews(), decidedFor(), ActionStores, currentContract(), finding(), readback, Source (+54 more)

### Community 54 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 55 - "enrollment-gate.ts"
Cohesion: 0.29
Nodes (14): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), DeliveryPreflight, deliveryPreflight() (+6 more)

### Community 56 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (90): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+82 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (46): maintenancePolicies(), CheckpointEligibility, sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+38 more)

### Community 58 - "MapView.tsx"
Cohesion: 0.03
Nodes (101): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+93 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+51 more)

### Community 61 - "readback-evidence.ts"
Cohesion: 0.04
Nodes (138): closeoutReceipt(), verifyQuotaWriterReview(), quotaProposal(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+130 more)

### Community 62 - "config.ts"
Cohesion: 0.11
Nodes (36): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+28 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (86): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), handoffFinding(), sourceHandoff(), readRetainedSource() (+78 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (77): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+69 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+31 more)

### Community 66 - "Conversation.tsx"
Cohesion: 0.13
Nodes (28): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage() (+20 more)

### Community 67 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (57): parksInJira(), jiraReadbackPrompt(), plainResume(), readbackDispatchGuidance(), historicalQAInterruptions(), ticketHistory(), currentEnvironmentWait(), environmentWait() (+49 more)

### Community 68 - "coordination.ts"
Cohesion: 0.06
Nodes (39): MergeNotifications, savePickup(), dependencyCompletionKey(), deliverySource(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint() (+31 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): withGitHubOperation(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+43 more)

### Community 70 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (45): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+37 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (69): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+61 more)

### Community 72 - "marker-correction.ts"
Cohesion: 0.08
Nodes (53): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+45 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (69): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), acceptedCompletionResolution() (+61 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (41): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+33 more)

### Community 76 - "retrospective-facts.ts"
Cohesion: 0.10
Nodes (38): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+30 more)

### Community 77 - "automation-merge.ts"
Cohesion: 0.18
Nodes (24): majorBranch(), majorIdentityRefusal(), majorTurn(), MISSING_NATIVE_LINK, retirable(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy() (+16 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+42 more)

### Community 79 - "azure.ts"
Cohesion: 0.07
Nodes (54): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+46 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.12
Nodes (20): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+12 more)

### Community 81 - "call-scope.ts"
Cohesion: 0.04
Nodes (94): openPullInventory(), boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows() (+86 more)

### Community 82 - "request.ts"
Cohesion: 0.11
Nodes (41): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl() (+33 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "outbox.ts"
Cohesion: 0.07
Nodes (46): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+38 more)

### Community 85 - "agents.ts"
Cohesion: 0.03
Nodes (108): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+100 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.17
Nodes (36): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption(), draftInputDigest() (+28 more)

### Community 87 - "verified-ci-retry.ts"
Cohesion: 0.09
Nodes (20): shaPattern, Attempt, commit, date, files, id, pull, ref (+12 more)

### Community 88 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (34): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+26 more)

### Community 89 - "commit-object.ts"
Cohesion: 0.33
Nodes (10): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), VerifiedMapping (+2 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.15
Nodes (24): Finding, spentHours(), Project, Registry, ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection() (+16 more)

### Community 91 - "restart-writer.ts"
Cohesion: 0.08
Nodes (52): ATTEMPT_DELAYS_MS, nextAttemptAt(), quotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+44 more)

### Community 92 - "attested-metadata-intent.ts"
Cohesion: 0.15
Nodes (20): Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), acceptedConflictUpdate(), attestedMetadataAdvisories() (+12 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (26): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+18 more)

### Community 94 - "major-upgrades/assignment.ts"
Cohesion: 0.17
Nodes (20): assessMajor(), Candidate, majorCandidate(), CandidateMismatch, candidateProof(), requireMatch(), legacyMismatch, oid() (+12 more)

### Community 95 - "time-readback.ts"
Cohesion: 0.13
Nodes (21): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+13 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.07
Nodes (53): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+45 more)

### Community 97 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 98 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 99 - "effect.ts"
Cohesion: 0.06
Nodes (61): HarnessEffect, NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR (+53 more)

### Community 100 - "observe-failed-merge-checks.ts"
Cohesion: 0.13
Nodes (20): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+12 more)

### Community 101 - "Offices"
Cohesion: 0.13
Nodes (6): QuestionNotifications, connectInitiative(), queueImprovements(), recoveryReadProject(), Offices, markCaptureStart()

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "GitHubDelivery"
Cohesion: 0.06
Nodes (85): backlogPromotionActionFields(), AlertContext, deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+77 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.10
Nodes (35): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+27 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (31): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+23 more)

### Community 107 - "writer-admission.ts"
Cohesion: 0.11
Nodes (37): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+29 more)

### Community 108 - "report-evidence.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 109 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (21): acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf(), contractCli() (+13 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "lifecycle/contract.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+3 more)

### Community 112 - "indeterminate"
Cohesion: 0.11
Nodes (36): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+28 more)

### Community 113 - "route-activation.ts"
Cohesion: 0.09
Nodes (45): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding() (+37 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.08
Nodes (58): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+50 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.12
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+13 more)

### Community 117 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 118 - "trial-pr-edit.ts"
Cohesion: 0.09
Nodes (41): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+33 more)

### Community 119 - ".getEffect"
Cohesion: 0.03
Nodes (120): defaultPickupStatus(), CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), officeMergeProvenance(), reconcileMergeScannerRetry() (+112 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 122 - "installation-token.ts"
Cohesion: 0.16
Nodes (15): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+7 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 124 - "notifications.ts"
Cohesion: 0.05
Nodes (51): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+43 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.06
Nodes (52): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+44 more)

### Community 127 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 128 - "contracts/write-identity.ts"
Cohesion: 0.35
Nodes (10): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), PatchEdit, PatchObservation, PatchSnapshot (+2 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "own-work.ts"
Cohesion: 0.08
Nodes (33): jiraQueueProgress(), consecutiveReadOnlyStops(), readOnlyStop(), MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), dueRetry(), leftToPerson (+25 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.15
Nodes (14): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 132 - "engine.ts"
Cohesion: 0.07
Nodes (12): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 133 - "work.ts"
Cohesion: 0.06
Nodes (45): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+37 more)

### Community 134 - "time-ledger.ts"
Cohesion: 0.18
Nodes (17): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), timeLedger(), syncing, TimeLedger, dueReadback() (+9 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (37): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+29 more)

### Community 136 - "Store"
Cohesion: 0.07
Nodes (62): ConversationRetry, unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route (+54 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 139 - "workflow-log/capture.ts"
Cohesion: 0.12
Nodes (25): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+17 more)

### Community 140 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (19): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+11 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "push-credentials.ts"
Cohesion: 0.18
Nodes (15): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+7 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.12
Nodes (30): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+22 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+16 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "metadata-context.ts"
Cohesion: 0.21
Nodes (16): attestedPredecessor(), correctionHeads(), published(), validCorrectionHistory(), metadataAdmissionRefusal(), settledEarlierMetadataRepair(), dispatchedMetadataEffect(), savedMetadataReview() (+8 more)

### Community 147 - "AgentDesk.tsx"
Cohesion: 0.11
Nodes (31): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+23 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "publish-pr.ts"
Cohesion: 0.16
Nodes (18): retryRead(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent (+10 more)

### Community 151 - "JiraIssuePublisher"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 155 - "move-aside.ts"
Cohesion: 0.38
Nodes (12): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+4 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.09
Nodes (43): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+35 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (110): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, withoutReviewAdvisories(), draftNoteIds(), Job, lastBefore() (+102 more)

### Community 163 - "local-config.ts"
Cohesion: 0.10
Nodes (32): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), FeaturePlanningBindings, goalEvidencePath() (+24 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "digest"
Cohesion: 0.07
Nodes (47): StoppedWriter, OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+39 more)

### Community 167 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "github-readiness.ts"
Cohesion: 0.24
Nodes (13): publishedClosingIssues(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), currentMergeChecks(), finishLeadReview(), merge(), verifyPR() (+5 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "unpublished-candidate.ts"
Cohesion: 0.18
Nodes (16): readQuotaCandidate(), CheckoutMismatch, Candidate, checkAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+8 more)

### Community 173 - "http/context.ts"
Cohesion: 0.16
Nodes (8): ITSpecialist, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 174 - "daily-cto.ts"
Cohesion: 0.21
Nodes (12): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), SeenReports (+4 more)

### Community 175 - "app-config.ts"
Cohesion: 0.15
Nodes (21): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+13 more)

### Community 176 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (27): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+19 more)

### Community 177 - "metadata-review.ts"
Cohesion: 0.33
Nodes (13): verifyAttestedPostWrite(), readAttestedLeadResult(), isAttestedMetadataFinding(), retainsMetadataAdvisories(), assertAttestedSelection(), currentAttestedRecheck(), metadataAppliesToHead(), acceptMetadataReview() (+5 more)

### Community 178 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 179 - "ControlStore"
Cohesion: 0.15
Nodes (3): Briefing, saveReviewBriefing(), ControlStore

### Community 181 - ".now"
Cohesion: 0.15
Nodes (6): Clock, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 182 - "ref_node_util"
Cohesion: 0.05
Nodes (109): readBoundResult(), inspect(), unsettledFor(), assertOriginal(), assertQuotaEffectsSettled(), verifyMergeActions(), inheritedOverrides, inspectionOverrides() (+101 more)

### Community 183 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 184 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 185 - "pr-metadata.ts"
Cohesion: 0.21
Nodes (12): errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource, refField(), DescriptionAttribution, AttestedMetadataSelection (+4 more)

### Community 186 - "control-store.ts"
Cohesion: 0.23
Nodes (7): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot()

### Community 187 - "prewriter.ts"
Cohesion: 0.22
Nodes (15): historyOid(), CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions() (+7 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "github-proof.ts"
Cohesion: 0.20
Nodes (10): file, run, runs, safeComparison(), sha, time, positive, PublisherRecovery (+2 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 192 - "transport.ts"
Cohesion: 0.20
Nodes (10): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, descriptorEnd(), validExtraFields() (+2 more)

### Community 193 - "bot-redo/ledger.ts"
Cohesion: 0.41
Nodes (10): belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+2 more)

### Community 194 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 195 - "recovery-ledger.ts"
Cohesion: 0.29
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 196 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+10 more)

### Community 197 - "launch-profile.ts"
Cohesion: 0.32
Nodes (8): captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "workflow-log/assignment.ts"
Cohesion: 0.38
Nodes (9): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+1 more)

### Community 200 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 201 - "scheduled"
Cohesion: 0.48
Nodes (7): interval(), runEvidence(), earlier(), runKey(), scheduled(), lineage(), root()

### Community 202 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 203 - "cms-handoff/selection.ts"
Cohesion: 0.31
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_COVERAGE_SOURCE

### Community 204 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 207 - "HistoryRefusal"
Cohesion: 0.08
Nodes (43): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+35 more)

### Community 208 - "ref_node_path"
Cohesion: 0.04
Nodes (65): qualify(), removeAdoptedClone(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+57 more)

### Community 209 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 210 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 211 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 212 - "evidence-artifacts.ts"
Cohesion: 0.33
Nodes (10): evidenceDirectory(), readEvidence(), storeEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+2 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 216 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "ref_node_child_process"
Cohesion: 0.12
Nodes (12): file, folder, logs, root, { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+4 more)

### Community 219 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 220 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 221 - "link-draft-issue.ts"
Cohesion: 0.11
Nodes (32): NOT_AT_TARGET, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, runHarnessStage(), harnessStageResult(), receipt() (+24 more)

### Community 222 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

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

- **Why does `Store` connect `Store` to `github-delivery.ts`, `project-graphql.ts`, `dependencies.ts`, `metadata-admission.ts`, `publish-metadata.ts`, `github.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `decide-review.ts`, `.emit`, `index.ts`, `metadata-recheck-cards.ts`, `offices.ts`, `sanitize`, `activeEffectId`, `display-check.ts`, `Outbox.tsx`, `incidents/routes.ts`, `ref_node_fs`, `knowledge.ts`, `ref_zod`, `.save`, `assignment-poll.ts`, `features.ts`, `ref_node_crypto`, `http/commands.ts`, `review-advisories.ts`, `brain/reader.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `shared.ts`, `trial-comment.ts`, `covered-alert/observe.ts`, `scheduled-captures.ts`, `Effects`, `Lesson`, `goal-reporting.ts`, `process.ts`, `stopped-record.ts`, `enrollment-gate.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `readback-evidence.ts`, `config.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `read-only-stop.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `weekly-rollup.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `judge-resumes.ts`, `retrospective-facts.ts`, `automation-merge.ts`, `scheduled-work.ts`, `azure.ts`, `request.ts`, `promotion-pr.ts`, `agents.ts`, `features/commands.ts`, `hours-history.ts`, `restart-writer.ts`, `attested-metadata-intent.ts`, `major-upgrades/assignment.ts`, `time-readback.ts`, `promotion-pr.ts`, `it-request.ts`, `effect.ts`, `Offices`, `state-parts.ts`, `GitHubDelivery`, `ticket-evidence.ts`, `writer-admission.ts`, `owned-artifact.ts`, `indeterminate`, `route-activation.ts`, `trial-pr-edit.ts`, `.getEffect`, `goal-reviews.ts`, `notifications.ts`, `merge-wiki-sync.cjs`, `run-accounting.ts`, `own-work.ts`, `scheduler.ts`, `engine.ts`, `time-ledger.ts`, `readiness/failed-check-diagnosis.ts`, `proof-comment.ts`, `workflow-log/capture.ts`, `owner-merged-stopped.ts`, `session-bridge.ts`, `push-credentials.ts`, `time-scope.ts`, `cost-ledger.ts`, `metadata-context.ts`, `AgentDesk.tsx`, `publish-pr.ts`, `JiraIssuePublisher`, `pre-tool-vendor-readback.ts`, `recorded-gh-command.ts`, `accept-stage-result.ts`, `digest`, `resume-after-sign-in.ts`, `github-readiness.ts`, `unpublished-candidate.ts`, `conversations/conversations.ts`, `.now`, `ref_node_util`, `dependabot-tracker-timeline.ts`, `pr-metadata.ts`, `control-store.ts`, `prewriter.ts`, `bot-redo/ledger.ts`, `recovery-ledger.ts`, `controller-runtime.ts`, `workflow-log/assignment.ts`, `source-comparison-packet.ts`, `ref_node_path`, `evidence-artifacts.ts`, `link-draft-issue.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03306447305165322 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `github-delivery.ts`, `project-graphql.ts`, `dependencies.ts`, `own-work.ts`, `metadata-admission.ts`, `publish-metadata.ts`, `officeTime`, `run-retrospective.ts`, `readiness/failed-check-diagnosis.ts`, `resume-arrivals.ts`, `decide-review.ts`, `proof-comment.ts`, `.emit`, `owner-merged-stopped.ts`, `metadata-recheck-cards.ts`, `workflow-log/capture.ts`, `sanitize`, `scan.ts`, `metadata-context.ts`, `activeEffectId`, `publish-pr.ts`, `ref_zod`, `assignment-poll.ts`, `ref_node_crypto`, `accept-stage-result.ts`, `review-advisories.ts`, `http/commands.ts`, `original-git.ts`, `digest`, `shared.ts`, `github-readiness.ts`, `covered-alert/observe.ts`, `unpublished-candidate.ts`, `Effects`, `metadata-review.ts`, `goal-reporting.ts`, `stopped-record.ts`, `ref_node_util`, `enrollment-gate.ts`, `worker-runtime.ts`, `prewriter.ts`, `github-proof.ts`, `readback-evidence.ts`, `ticket-stage-runner.ts`, `bot-redo/ledger.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `workflow-log/assignment.ts`, `automation-merge.ts`, `scheduled-work.ts`, `ref_node_path`, `call-scope.ts`, `request.ts`, `outbox.ts`, `agents.ts`, `verified-ci-retry.ts`, `restart-writer.ts`, `attested-metadata-intent.ts`, `link-draft-issue.ts`, `plan-competition.ts`, `major-upgrades/assignment.ts`, `effect.ts`, `observe-failed-merge-checks.ts`, `GitHubDelivery`, `writer-admission.ts`, `.getEffect`, `merge-wiki-sync.cjs`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06370785019325603 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `own-work.ts`, `readiness/failed-check-diagnosis.ts`, `Store`, `index.ts`, `metadata-recheck-cards.ts`, `incidents/routes.ts`, `pre-tool-vendor-readback.ts`, `security.ts`, `features.ts`, `ref_node_crypto`, `project-bindings.ts`, `trial-comment.ts`, `Effects`, `conversations/conversations.ts`, `goal-reporting.ts`, `process.ts`, `worker-runtime.ts`, `pr-metadata.ts`, `transport.ts`, `read-only-stop.ts`, `workflow-log/assignment.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `retrospective-facts.ts`, `scheduled-work.ts`, `azure.ts`, `ref_node_path`, `spawn-command.ts`, `promotion-pr.ts`, `outbox.ts`, `agents.ts`, `restart-writer.ts`, `it-request.ts`, `observe-failed-merge-checks.ts`, `GitHubDelivery`, `service-health.ts`, `redact-evidence.ts`, `trial-pr-edit.ts`, `.getEffect`, `notifications.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `dependencies.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0764423076923077 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.061398467432950195 - nodes in this community are weakly interconnected._