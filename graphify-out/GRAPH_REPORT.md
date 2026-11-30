# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1613 files · ~761,067 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9637 nodes · 40869 edges · 218 communities (207 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1274 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a619def6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- GitHubDelivery
- artifact
- TicketJob
- office-authors.ts
- superseded-wiki-pr.ts
- contracts/overseer.ts
- cx
- authorize.ts
- incidents.ts
- launcher-run.ts
- outbox.ts
- run-model.ts
- harness-parked-card.ts
- LoadingState
- sandbox-qualification.ts
- project-graphql.ts
- index.tsx
- accessibility-sources.ts
- ticket-stage-runner.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- github/issue-publication.ts
- dependency-bots/adopt.ts
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- index.ts
- work-summary.ts
- stopped-record.ts
- activation-recovery.ts
- OfficeScene.tsx
- jiraBinding
- assessDeliveryEligibility
- Ticket
- jiraBinding
- weekly-rollup.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- outbox.ts
- poll-timings.ts
- budget-ledger.ts
- incidents/routes.ts
- blocker-followups.ts
- brain-maintenance.ts
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- pr-discovery.ts
- build-image.ts
- agents.ts
- provider-observation.ts
- .transaction
- telemetry.ts
- lesson-selection.ts
- Refused
- github-check-selection.ts
- github.ts
- maintenance/maintenance.ts
- features.ts
- operationPaths
- contracts/stale-state.ts
- shared.ts
- conversations/conversations.ts
- scheduled-work.ts
- worker-runtime.ts
- http/commands.ts
- route-activation.ts
- subjectKey
- guest-identity.ts
- ref_node_crypto
- constellation-runtime.ts
- slack-mapping.ts
- owned-artifact.ts
- api-routes.ts
- MaintenanceRun
- investigations/ledger.ts
- office/readiness.ts
- record-trigger.ts
- cases.ts
- assignment-poll.ts
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- retrospective-subject.ts
- deploy-plan.ts
- office-lessons.ts
- credential-spans.ts
- runner-report.ts
- backup-stores.ts
- knowledge.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- follow-production.ts
- admit-improvement.ts
- discovery-recovery.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- extract-worker.mjs
- remove-candidate.ts
- call-scope.ts
- Offices
- common.cjs
- indeterminate
- draft-provenance.ts
- projects.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- it-specialist.ts
- session-context-client.ts
- engine.ts
- cost-ledger.ts
- ref_node_child_process
- sanitize
- LaunchDescription.swift
- office-config.ts
- InFlightOperations
- launch.mjs
- write-boundary.ts
- time-scope.ts
- jira-attempts.ts
- publish-pr.ts
- viewer.js
- refresh-issue-state.cjs
- Store
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- digest
- report-evidence.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- control-store.ts
- plans.cjs
- corroborate.ts
- checkpoint-completion.ts
- refresh-issue-state.cjs
- ref_zod
- useOfficePreferences.ts
- cpio-newc.ts
- provider-files.ts
- agreement.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- OfficeConfigView.tsx
- project-bindings.ts
- assignments.ts
- reader-profiles.ts
- security.ts
- ticket-evidence.ts
- restart-writer.ts
- retire.ts
- serve-graph.cjs
- pilot-delivery.ts
- fact-bounds.ts
- tarEntries
- DataPack
- OutboxLessonDecision.tsx
- fault
- hashlib
- timed-statements.ts
- reader_result.py
- reconcile-merges.cjs
- unsent-draft.ts
- SessionBridge
- install-service.mjs
- JiraWorklogTransport
- checkpoint-retry.ts
- restoreInPlace
- triage.ts
- intent.ts
- inventoryFault
- resume-control.ts
- second-opinion.ts
- guest-verdict.ts
- telemetry/report.ts
- QAResultsCard.tsx
- stages/stale-state.ts
- continueAccessOnlyPlan
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- incident-command.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- SoundPlayer
- evidenceText
- MachineConfiguration.swift
- validate_pr_body.cjs
- notifications.ts
- extract-worker.mjs
- deploy-command.ts
- validate_wiki_pr_body.cjs
- release-unpark.ts
- process.ts
- session-snapshot-cleanup.ts
- derive_material
- routing.js
- write-credential-scope.ts
- claude-session-inventory.ts
- slack-supersession.ts
- redactEvidence
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- qa-case-attestation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 574 edges
2. `TicketJob` - 312 edges
3. `digest()` - 247 edges
4. `GitHubDelivery` - 174 edges
5. `command()` - 171 edges
6. `holdReason()` - 157 edges
7. `currentAssignment()` - 151 edges
8. `artifact()` - 141 edges
9. `OfficeSnapshot` - 125 edges
10. `StageResult` - 124 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts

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
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`

## Communities (218 total, 11 thin omitted)

### Community 0 - "GitHubDelivery"
Cohesion: 0.06
Nodes (46): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+38 more)

### Community 1 - "artifact"
Cohesion: 0.04
Nodes (150): deliveryIntakeBlocker(), PrerequisitesSchema, closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+142 more)

### Community 2 - "TicketJob"
Cohesion: 0.03
Nodes (159): containedFile(), currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), StoppedWriter, assertNoModelFallback(), findingsBlock(), namedRepairIds() (+151 more)

### Community 3 - "office-authors.ts"
Cohesion: 0.15
Nodes (23): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), receipt(), trackingIssueAuthor(), trackingIssueBody(), trackingIssueTitle(), trackingMarker() (+15 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (48): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+40 more)

### Community 5 - "contracts/overseer.ts"
Cohesion: 0.09
Nodes (20): common, CorrectionCaseSchema, DispositionSchema, EventReferenceSchema, FalsePositive, FileReferenceSchema, HarnessDefect, hash (+12 more)

### Community 6 - "cx"
Cohesion: 0.07
Nodes (111): Conversation(), Outbox(), SlackDeliveryCard(), FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp(), labels (+103 more)

### Community 7 - "authorize.ts"
Cohesion: 0.08
Nodes (54): approveFeature(), createFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+46 more)

### Community 8 - "incidents.ts"
Cohesion: 0.08
Nodes (48): groupCandidates(), ObservedSubject, digest(), fingerprint(), incidentId(), details(), planSync(), Provenance (+40 more)

### Community 9 - "launcher-run.ts"
Cohesion: 0.03
Nodes (86): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+78 more)

### Community 10 - "outbox.ts"
Cohesion: 0.09
Nodes (58): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+50 more)

### Community 11 - "run-model.ts"
Cohesion: 0.06
Nodes (40): [cmd,...rawArgs], AppTrialCommandIO, LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, GroupState, groupState() (+32 more)

### Community 12 - "harness-parked-card.ts"
Cohesion: 0.67
Nodes (5): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), requeueParkedCardRefusals()

### Community 13 - "LoadingState"
Cohesion: 0.09
Nodes (35): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+27 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (101): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, RunDirectories, storageOverlaps() (+93 more)

### Community 15 - "project-graphql.ts"
Cohesion: 0.08
Nodes (68): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+60 more)

### Community 16 - "index.tsx"
Cohesion: 0.05
Nodes (86): OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation(), ApprovalPreview() (+78 more)

### Community 17 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (24): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), accessibilitySources(), actionable(), assignedAsExpected(), closingPull() (+16 more)

### Community 18 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (85): attemptKnowledge(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+77 more)

### Community 19 - "digest"
Cohesion: 0.07
Nodes (75): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+67 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.08
Nodes (80): admissible(), OWN_RECONCILIATION, STOPPED, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+72 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (73): MISSING_NATIVE_LINK, publicationReadArgs(), assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+65 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (67): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+59 more)

### Community 24 - "github/issue-publication.ts"
Cohesion: 0.14
Nodes (14): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+6 more)

### Community 25 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (67): readBackOrThrow(), adoptDependabot(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+59 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.05
Nodes (106): NODE_READ_FILES, PacketFileFacts, writePacketImage(), checkScratchDisk(), createScratchDisk(), readSector(), SCRATCH_HEADER_BYTES, ScratchDiskFacts (+98 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.07
Nodes (45): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader (+37 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.08
Nodes (24): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+16 more)

### Community 30 - "work-summary.ts"
Cohesion: 0.10
Nodes (35): compactSteps(), STAGE_LABELS, deliveryRepairProjection(), ACTIVE, maintenanceUpdate(), MergeApproval(), PMQueueItem, pmQueueItems() (+27 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, incidentNotices(), NOTICE_KINDS, STATUS, FailedMailCheck (+53 more)

### Community 32 - "activation-recovery.ts"
Cohesion: 0.07
Nodes (52): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+44 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+56 more)

### Community 34 - "jiraBinding"
Cohesion: 0.06
Nodes (69): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+61 more)

### Community 35 - "assessDeliveryEligibility"
Cohesion: 0.08
Nodes (44): writerRestartPending(), deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility(), closeoutRequestResolved(), metadataRequestResolved(), preparationRequestResolved(), scopeRepairRequestResolved() (+36 more)

### Community 36 - "Ticket"
Cohesion: 0.08
Nodes (38): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+30 more)

### Community 37 - "jiraBinding"
Cohesion: 0.13
Nodes (15): applyIntakeObservation(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, checkMail(), drainMail() (+7 more)

### Community 38 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (27): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+19 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (57): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+49 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 41 - "deploy.ts"
Cohesion: 0.14
Nodes (37): abandon(), advance(), controllerOf(), deploy(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+29 more)

### Community 42 - "outbox.ts"
Cohesion: 0.10
Nodes (25): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+17 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.12
Nodes (29): sourceVersions(), dismissalRequest(), PACKET_EVENTS, classify(), recordRunnerFailure(), readRepairIssue(), incidentsRoute(), IncidentsRouteContext (+21 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.12
Nodes (46): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoff() (+38 more)

### Community 47 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (16): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+8 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.06
Nodes (72): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+64 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (71): OfficeProposal, RetrospectiveRecord, WeeklyRollup, createConversationDrafts(), BrainDrawer(), LessonsView, lessonsView(), newest() (+63 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (50): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+42 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (45): enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+37 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.07
Nodes (36): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+28 more)

### Community 53 - "pr-discovery.ts"
Cohesion: 0.24
Nodes (10): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), discover(), hasRoutingRefs(), LinkedPickup, live() (+2 more)

### Community 54 - "build-image.ts"
Cohesion: 0.05
Nodes (56): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+48 more)

### Community 55 - "agents.ts"
Cohesion: 0.03
Nodes (95): implementationWorkerContext(), intakeEnumeration(), intakeMembership(), movedHeadNote(), cecPrompt(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt() (+87 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.08
Nodes (41): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+33 more)

### Community 57 - ".transaction"
Cohesion: 0.11
Nodes (39): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+31 more)

### Community 58 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (27): guidanceExcerpt(), EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS (+19 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (72): idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resumeProviderReviews(), mergedByOwner(), observe() (+64 more)

### Community 62 - "github.ts"
Cohesion: 0.15
Nodes (15): boardReadFailure(), withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), GRAPHQL_WORK, QuotaGate (+7 more)

### Community 63 - "maintenance/maintenance.ts"
Cohesion: 0.12
Nodes (21): sourceFindings, sourceReview(), SETTLED, skipOwnedCandidate(), Skipped, skippedCandidateLedger(), CmsFollowUpContext, cmsFollowUpInstructions() (+13 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+31 more)

### Community 65 - "operationPaths"
Cohesion: 0.22
Nodes (11): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), operationPaths(), createDeployToken(), readDeployToken() (+3 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.06
Nodes (40): ConversationRetry, matchingRetry(), reconcileConversation(), historyMapping, Kind, STOPPED, Mapping, SettlementReceipt (+32 more)

### Community 67 - "shared.ts"
Cohesion: 0.04
Nodes (99): jiraQueueProgress(), nextStage(), OwnerStepItem, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+91 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (31): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+23 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (46): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), gateFeatureWork() (+38 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (62): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), assertBriefingScope(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+54 more)

### Community 71 - "http/commands.ts"
Cohesion: 0.11
Nodes (56): hasForwardReceipt(), draftProvenanceRead(), harnessDraft(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), integratePublishedTarget() (+48 more)

### Community 72 - "route-activation.ts"
Cohesion: 0.08
Nodes (57): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+49 more)

### Community 73 - "subjectKey"
Cohesion: 0.04
Nodes (99): attributedRecords(), foldsItsRun(), ObservedIncident, citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions (+91 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "ref_node_crypto"
Cohesion: 0.20
Nodes (19): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+11 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (58): KnowledgeEdge, KnowledgeMap, KnowledgeNode, ATMOSPHERE, mapAtmosphere(), Particle, system(), unit() (+50 more)

### Community 77 - "slack-mapping.ts"
Cohesion: 0.18
Nodes (21): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+13 more)

### Community 78 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (23): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+15 more)

### Community 79 - "api-routes.ts"
Cohesion: 0.11
Nodes (32): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), assignableUsers(), isNotice(), readNotices(), respond(), goalHistory() (+24 more)

### Community 80 - "MaintenanceRun"
Cohesion: 0.21
Nodes (15): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), repeatedVendorReviewBlock(), stoppedInVendorReview() (+7 more)

### Community 81 - "investigations/ledger.ts"
Cohesion: 0.16
Nodes (20): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution() (+12 more)

### Community 82 - "office/readiness.ts"
Cohesion: 0.31
Nodes (7): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), BlockedCause

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+29 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (105): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), reconcileNoticeConfirmations(), enterBoundRetry(), parentPrerequisite(), Admission, admit() (+97 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (31): PROJECTS, withCECGoalEvidence(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+23 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (29): RFC-9580, AdmittedInput, AlpineExpectation, pythonTestCases(), BuilderDataPack, builderDataPack(), CLAUDE_PRIMARY_FINGERPRINT, object() (+21 more)

### Community 89 - "retrospective-subject.ts"
Cohesion: 0.15
Nodes (19): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey(), azurePrUrl(), findSubject(), jobSubject() (+11 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (41): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+33 more)

### Community 91 - "office-lessons.ts"
Cohesion: 0.15
Nodes (13): normalizeStatement(), decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson(), Input, promoteNoteLesson() (+5 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 93 - "runner-report.ts"
Cohesion: 0.05
Nodes (51): Digest, Evidence, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer, haltCondition(), HaltReport (+43 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "knowledge.ts"
Cohesion: 0.06
Nodes (40): officeKnowledgeSnapshot(), LessonBrainAudit, LessonBrainOverlap, lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT (+32 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.13
Nodes (25): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+17 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors(), fault() (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 100 - "admit-improvement.ts"
Cohesion: 0.14
Nodes (23): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+15 more)

### Community 101 - "discovery-recovery.ts"
Cohesion: 0.15
Nodes (16): AdmissionOwners, matchingOwner(), boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), Assessment, diagnosticProof(), discoveryRecoveryCandidate() (+8 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): githubPRDescription(), ChildRequest, headCheckRuns(), closingDirectives(), includeBody(), ObservedPR, readOpenPRs(), commitOf() (+40 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.13
Nodes (29): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fs (+21 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.08
Nodes (37): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+29 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.12
Nodes (22): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers (+14 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (30): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+22 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (68): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+60 more)

### Community 108 - "Offices"
Cohesion: 0.08
Nodes (11): QuestionNotifications, syncIncidents(), CommittedBrain, seedOfficeLessons(), file, project, root, projectById() (+3 more)

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (28): main(), parse(), connections(), fs, main(), path, fs, main() (+20 more)

### Community 110 - "indeterminate"
Cohesion: 0.07
Nodes (66): Classification, ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS (+58 more)

### Community 111 - "draft-provenance.ts"
Cohesion: 0.20
Nodes (18): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+10 more)

### Community 112 - "projects.ts"
Cohesion: 0.07
Nodes (58): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt (+50 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 116 - "it-specialist.ts"
Cohesion: 0.12
Nodes (22): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld(), recoveryWait() (+14 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 118 - "engine.ts"
Cohesion: 0.06
Nodes (11): AzureMonitor, enableNightly(), FeatureReviewRunner, FeatureWorkflow, noQuotaHold, ResumeProject, drainMaintenance(), reconcileMaintenance() (+3 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (37): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+29 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "sanitize"
Cohesion: 0.04
Nodes (131): FailureEvent, failureLine(), sanitize(), reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot() (+123 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "office-config.ts"
Cohesion: 0.19
Nodes (10): ServiceContext, OfficeConfigInputs, officeConfigRoute(), officeConfigSummary(), projectSettingsSummary(), DelayHistogram, LOOP_SAMPLE_MS, LoopDelay (+2 more)

### Community 125 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 126 - "write-boundary.ts"
Cohesion: 0.06
Nodes (53): GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource() (+45 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (27): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+19 more)

### Community 129 - "publish-pr.ts"
Cohesion: 0.12
Nodes (40): retryRead(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption() (+32 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 132 - "Store"
Cohesion: 0.04
Nodes (94): GitRead, nativeGitRead(), patchArgs, sha(), sourceCopyMatches(), sourceFiles(), absent(), candidateParent() (+86 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "digest"
Cohesion: 0.07
Nodes (67): readBoundResult(), inspect(), DeliveryAuthorityInput, accounting, DeliverySubject, nonDelivery, originalReads, resolveDeliveryWork() (+59 more)

### Community 137 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+32 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "control-store.ts"
Cohesion: 0.18
Nodes (8): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 141 - "plans.cjs"
Cohesion: 0.13
Nodes (33): fromArgs(), digest(), ensureInside(), remoteSlug(), slash(), wikiPath(), titleFromBody(), association() (+25 more)

### Community 142 - "corroborate.ts"
Cohesion: 0.18
Nodes (18): resolveRange(), corroborate(), CorroborationOutcome, coverageFault(), evidenceFault(), fallback(), Included, maskedWait() (+10 more)

### Community 143 - "checkpoint-completion.ts"
Cohesion: 0.17
Nodes (13): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+5 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.17
Nodes (28): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+20 more)

### Community 145 - "ref_zod"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 146 - "useOfficePreferences.ts"
Cohesion: 0.12
Nodes (19): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+11 more)

### Community 147 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.14
Nodes (22): admitInputs(), InputAdmissionError, readAdmitted(), buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS (+14 more)

### Community 149 - "agreement.ts"
Cohesion: 0.18
Nodes (15): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+7 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 155 - "project-bindings.ts"
Cohesion: 0.08
Nodes (46): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+38 more)

### Community 156 - "assignments.ts"
Cohesion: 0.06
Nodes (60): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+52 more)

### Community 157 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (27): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT (+19 more)

### Community 158 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 160 - "restart-writer.ts"
Cohesion: 0.19
Nodes (18): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES (+10 more)

### Community 161 - "retire.ts"
Cohesion: 0.27
Nodes (9): settleOriginalBoard(), retirementAction, inspectDashboard(), enqueueDashboardRetirement(), Intent, original(), retireDashboard(), DashboardReceipt (+1 more)

### Community 162 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 163 - "pilot-delivery.ts"
Cohesion: 0.16
Nodes (29): candidateBranchMoved(), continueImplementation(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility() (+21 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 165 - "tarEntries"
Cohesion: 0.44
Nodes (8): checksumOk(), normalizedPath(), octal(), paxRecords(), TAR_LIMITS, tarEntries(), TarError, text()

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "OutboxLessonDecision.tsx"
Cohesion: 0.19
Nodes (16): knowledgeOutbox(), LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST (+8 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 174 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 177 - "checkpoint-retry.ts"
Cohesion: 0.33
Nodes (8): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy, validateNativeContinuation(), Continuation

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "triage.ts"
Cohesion: 0.12
Nodes (25): budgetRequest(), readerPacketEntries(), PacketEntry, StaleStateProposal, BudgetedUse, collectOpinion(), collectTriage(), excludedSource() (+17 more)

### Community 180 - "intent.ts"
Cohesion: 0.07
Nodes (41): savedImplementation(), ContinuationIO, nativeIO, assertOwnership(), decideImplementation(), ImplementationDecision, implementationPreview(), OwnershipRead (+33 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.27
Nodes (8): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "second-opinion.ts"
Cohesion: 0.29
Nodes (8): LaunchFacts, collectSecondOpinion(), SecondOpinionRequest, Budgeted, CheckedOpinionInput, FrozenInput, otherProvider(), Provider

### Community 184 - "guest-verdict.ts"
Cohesion: 0.27
Nodes (9): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), sameFile(), TriageResult (+1 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 186 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 187 - "stages/stale-state.ts"
Cohesion: 0.36
Nodes (8): CorroborationRequest, key(), staleStateProposal(), validResult(), Opinion, SettlementCandidatesSchema, SettlementProposal, SettlementProposalSchema

### Community 188 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 192 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 197 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "notifications.ts"
Cohesion: 0.06
Nodes (51): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), currentOutbox(), clearCooldown(), coolDown() (+43 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.09
Nodes (46): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), deployCommand() (+38 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "release-unpark.ts"
Cohesion: 0.33
Nodes (8): due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, returnToPickup(), unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 206 - "process.ts"
Cohesion: 0.10
Nodes (19): GitHubFeaturePublisher, JiraFeaturePublisher, boundGitHubRunner(), credentialOptions(), FixIdentity, onMain(), PULL, readFix() (+11 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 213 - "write-credential-scope.ts"
Cohesion: 0.16
Nodes (17): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, assertPushCredential(), Execute, assertBoundPushDestination(), digest() (+9 more)

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "redactEvidence"
Cohesion: 0.07
Nodes (57): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+49 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1679 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `GitHubDelivery`, `artifact`, `TicketJob`, `office-authors.ts`, `superseded-wiki-pr.ts`, `authorize.ts`, `outbox.ts`, `project-graphql.ts`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `github/issue-publication.ts`, `dependency-bots/adopt.ts`, `run-accounting.ts`, `stopped-record.ts`, `activation-recovery.ts`, `OfficeScene.tsx`, `jiraBinding`, `assessDeliveryEligibility`, `Ticket`, `jiraBinding`, `weekly-rollup.ts`, `trial-comment.ts`, `scheduler.ts`, `outbox.ts`, `poll-timings.ts`, `blocker-followups.ts`, `brain-maintenance.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `pr-discovery.ts`, `agents.ts`, `provider-observation.ts`, `.transaction`, `github-check-selection.ts`, `github.ts`, `maintenance/maintenance.ts`, `contracts/stale-state.ts`, `shared.ts`, `conversations/conversations.ts`, `scheduled-work.ts`, `worker-runtime.ts`, `http/commands.ts`, `route-activation.ts`, `subjectKey`, `ref_node_crypto`, `slack-mapping.ts`, `owned-artifact.ts`, `api-routes.ts`, `MaintenanceRun`, `investigations/ledger.ts`, `record-trigger.ts`, `assignment-poll.ts`, `controller-runtime.ts`, `jira-time.ts`, `retrospective-subject.ts`, `office-lessons.ts`, `knowledge.ts`, `follow-production.ts`, `admit-improvement.ts`, `discovery-recovery.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `Offices`, `indeterminate`, `draft-provenance.ts`, `session-bridge.ts`, `it-specialist.ts`, `engine.ts`, `cost-ledger.ts`, `write-boundary.ts`, `time-scope.ts`, `jira-attempts.ts`, `publish-pr.ts`, `digest`, `control-store.ts`, `checkpoint-completion.ts`, `state-parts.ts`, `project-bindings.ts`, `assignments.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `pilot-delivery.ts`, `fact-bounds.ts`, `SessionBridge`, `checkpoint-retry.ts`, `intent.ts`, `notifications.ts`, `release-unpark.ts`, `process.ts`, `write-credential-scope.ts`, `redactEvidence`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `GitHubDelivery` be split into smaller, more focused modules?**
  _Cohesion score 0.0635814889336016 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `GitHubDelivery`, `publish-pr.ts`, `TicketJob`, `artifact`, `Store`, `office-authors.ts`, `jira-attempts.ts`, `authorize.ts`, `sandbox-qualification.ts`, `project-graphql.ts`, `checkpoint-completion.ts`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `digest`, `bot-redo/request.ts`, `github/issue-publication.ts`, `project-bindings.ts`, `assignments.ts`, `index.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `activation-recovery.ts`, `jiraBinding`, `pilot-delivery.ts`, `Ticket`, `jiraBinding`, `weekly-rollup.ts`, `scheduler.ts`, `poll-timings.ts`, `incidents/routes.ts`, `SessionBridge`, `brain-maintenance.ts`, `marker-correction.ts`, `intent.ts`, `agents.ts`, `provider-observation.ts`, `.transaction`, `github.ts`, `maintenance/maintenance.ts`, `worker-runtime.ts`, `http/commands.ts`, `notifications.ts`, `deploy-command.ts`, `api-routes.ts`, `assignment-poll.ts`, `controller-runtime.ts`, `jira-time.ts`, `redactEvidence`, `deploy-plan.ts`, `admit-improvement.ts`, `extract-worker.mjs`, `remove-candidate.ts`, `indeterminate`, `session-bridge.ts`, `engine.ts`, `cost-ledger.ts`, `write-boundary.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `artifact` be split into smaller, more focused modules?**
  _Cohesion score 0.04050022217990224 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `GitHubDelivery`, `publish-pr.ts`, `artifact`, `Store`, `superseded-wiki-pr.ts`, `cx`, `digest`, `outbox.ts`, `harness-parked-card.ts`, `project-graphql.ts`, `checkpoint-completion.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `dependency-bots/adopt.ts`, `work-summary.ts`, `stopped-record.ts`, `restart-writer.ts`, `activation-recovery.ts`, `assessDeliveryEligibility`, `pilot-delivery.ts`, `fact-bounds.ts`, `trial-comment.ts`, `scheduler.ts`, `outbox.ts`, `marker-correction.ts`, `pr-discovery.ts`, `QAResultsCard.tsx`, `github-check-selection.ts`, `shared.ts`, `scheduled-work.ts`, `http/commands.ts`, `notifications.ts`, `release-unpark.ts`, `record-trigger.ts`, `assignment-poll.ts`, `retrospective-subject.ts`, `discovery-recovery.ts`, `remove-candidate.ts`, `call-scope.ts`, `indeterminate`, `draft-provenance.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.034848318110120687 - nodes in this community are weakly interconnected._