# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2051 files · ~923,659 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11221 nodes · 52760 edges · 222 communities (212 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1512 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75e1e100`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- read-only-stop.ts
- github-delivery.ts
- store.ts
- InspectorContent.tsx
- StageResult
- board-preflight.ts
- GitHubDelivery
- index.tsx
- resume-arrivals.ts
- OfficeSnapshot
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- sanitizeObject
- delivery-retry.ts
- Ticket
- sanitize
- Store
- metadata-recheck-cards.ts
- engine.ts
- officeUrl
- handsOff
- lesson-selection.ts
- incidents/routes.ts
- ref_node_fs
- EffectIntent
- source-review-evidence.ts
- admit-repair-waits.ts
- .save
- App.tsx
- write-boundary.ts
- provider-observation.ts
- display-check.ts
- deploy-command.ts
- review-dependencies.ts
- assignment-poll.ts
- conversations/conversations.ts
- qa/assignment.ts
- conversations/conversations.ts
- project-graphql.ts
- owned-artifact.ts
- route-activation.ts
- retrospective-subject.ts
- ref_node_path
- ref_node_crypto
- index.ts
- constellation-runtime.ts
- identity-runtime.ts
- retire-backlogged.ts
- deploy.ts
- observe-github-merges.ts
- ref_zod
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- scheduled-captures.ts
- blocker-followups.ts
- features/commands.ts
- metadata-context.ts
- admit-improvement.ts
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- recovery-read-scope.ts
- telemetry/subscription/boundary.ts
- defaultPickupStatus
- history-budget.ts
- it-specialist.ts
- jiraBinding
- snapshot-stores.ts
- process.ts
- pr-observation-graphql.ts
- JiraIssuePublisher
- officeTime
- dependabot-tracker-timeline.ts
- archive-plan.cjs
- marker-correction.ts
- knowledge/routes.ts
- run.ts
- subscription/request.ts
- cms-handoff/ledger.ts
- useOfficePreferences.ts
- investigations/ledger.ts
- RecoveryReadEvidence
- checkedProjectKey
- close-office-improvement.ts
- time-ledger.ts
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- projects.ts
- store/effects.ts
- TelemetryPanel.tsx
- coordination.ts
- deploy-plan.ts
- agents.ts
- call-scope.ts
- promotion-pr.ts
- supersedingDelivery
- admit.ts
- covered-alert/observe.ts
- accessibility-sources.ts
- scan.ts
- evidence-artifacts.ts
- draft-provenance.ts
- hours-history.ts
- conversations/outbox.ts
- .now
- repair.ts
- closeout-supervision-proof.ts
- source-scan-archive.ts
- security.ts
- daily-cto.ts
- workflow-audit/audit.ts
- session-bridge.ts
- controller-runtime.ts
- rate-limit-samples.ts
- indeterminate
- admit.ts
- scheduler.ts
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- publish-refresh.cjs
- features.ts
- merge-wiki-sync.cjs
- workflow-log/capture.ts
- expired-refusal.ts
- DeploymentFence
- original-git.ts
- transport.ts
- tracking-issue.ts
- connectWith
- telemetry/report.ts
- jira-time.ts
- scoped-reads.ts
- service-health.ts
- launch-profile.ts
- cost-ledger.ts
- http/commands.ts
- session-context-client.ts
- MaintenanceRun
- QuotaGovernor
- exercise.cjs
- resume-control.ts
- coordination-pump.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- pilot-delivery.ts
- poll-timings.ts
- harper-requests.ts
- authorize.ts
- github-check-selection.ts
- github-readiness.ts
- recorded-gh-command.ts
- wiki-check.ts
- goal-reviews.ts
- plans.cjs
- notifications.ts
- reviews.ts
- work.ts
- shared.ts
- Offices
- bot-redo/request.ts
- SoundPlayer
- packed-consumer-pnpm.ts
- session-scope.ts
- common.cjs
- windowFor
- write-credential-scope.ts
- validTicket
- observe-prs.ts
- InFlightOperations
- scheduled
- state-parts.ts
- unit-test-scope.mjs
- admit.ts
- ref_node_child_process
- provider-evidence.ts
- time-readback.ts
- readRepo
- retired-links.cjs
- evidence-text.ts
- workKey
- verify-retirement.ts
- OfficeProject
- release-marker-policy.ts
- restoreInPlace
- failed-native-archive.ts
- run-accounting.ts
- result.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- unpublished-candidate.ts
- pre-push-boundary.ts
- retired-links.cjs
- pr-conversation-comment.ts
- incidents.ts
- knowledge.ts
- retire-bot-closed-pr.ts
- original-cache.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- claude-session-context.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- compare-handoffs.ts
- session-coverage.ts
- backlog-promotion.ts
- reuse-quality.mjs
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
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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

## Communities (222 total, 10 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.12
Nodes (27): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+19 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.02
Nodes (180): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), file, run, runs, safeComparison(), sha (+172 more)

### Community 2 - "store.ts"
Cohesion: 0.04
Nodes (118): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+110 more)

### Community 3 - "InspectorContent.tsx"
Cohesion: 0.06
Nodes (71): Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+63 more)

### Community 4 - "StageResult"
Cohesion: 0.04
Nodes (132): outputs, reviewedImplementer(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+124 more)

### Community 5 - "board-preflight.ts"
Cohesion: 0.10
Nodes (55): pendingQuotaBaseRecovery(), hasOrdinaryLaneWrite(), assertCurrent(), acceptConflictRepair(), BlockReadPhase, assertBoardAdmissionClaim(), blockedBoardHistory(), assertBlockedBoardWork() (+47 more)

### Community 6 - "GitHubDelivery"
Cohesion: 0.04
Nodes (83): removeAdoptedClone(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), namedRepairIds(), assertDeliveryMayMutate() (+75 more)

### Community 7 - "index.tsx"
Cohesion: 0.06
Nodes (96): lessonDecisionState(), OutboxLessonDecision(), LinkedFeatures(), Briefing(), EmployeeJournal(), MemoryRow(), ReviewTable(), Thread() (+88 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (83): writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+75 more)

### Community 9 - "OfficeSnapshot"
Cohesion: 0.10
Nodes (28): ProgressionItem, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+20 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (115): bindLegacyRetries(), LEGACY_LIMIT, ActionFact, harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger() (+107 more)

### Community 11 - "it-request.ts"
Cohesion: 0.17
Nodes (32): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+24 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (95): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+87 more)

### Community 13 - "sanitizeObject"
Cohesion: 0.09
Nodes (39): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+31 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (57): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+49 more)

### Community 15 - "Ticket"
Cohesion: 0.06
Nodes (68): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+60 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+81 more)

### Community 17 - "Store"
Cohesion: 0.04
Nodes (74): ConversationRetry, Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership (+66 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (93): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+85 more)

### Community 19 - "engine.ts"
Cohesion: 0.07
Nodes (22): noQuotaHold, ResumeProject, enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows() (+14 more)

### Community 20 - "officeUrl"
Cohesion: 0.06
Nodes (54): ChatMarkdown(), ChatMarkdown, MessageText(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+46 more)

### Community 21 - "handsOff"
Cohesion: 0.06
Nodes (87): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+79 more)

### Community 22 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (61): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+53 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (71): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+63 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (60): record(), INVENTORY_FILE, writeDurableIfAbsent(), recoveryFile(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+52 more)

### Community 25 - "EffectIntent"
Cohesion: 0.07
Nodes (46): dependabotTrackerEffects(), TrackerEffects, verifiedEffect(), FeaturePublisher, PublicationReceipt, bindingOf(), changeDigest(), Assign (+38 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (64): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence (+56 more)

### Community 27 - "admit-repair-waits.ts"
Cohesion: 0.10
Nodes (26): dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded (+18 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (69): errorDetail(), observeMetadataPatch(), retryCaseLaneReadback(), enqueueCaseReadback(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch (+61 more)

### Community 29 - "App.tsx"
Cohesion: 0.04
Nodes (70): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf(), LessonReviewAction (+62 more)

### Community 30 - "write-boundary.ts"
Cohesion: 0.05
Nodes (116): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+108 more)

### Community 31 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 32 - "display-check.ts"
Cohesion: 0.08
Nodes (61): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+53 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.08
Nodes (59): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+51 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (65): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+57 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (75): currentOutbox(), maintenanceCandidate(), cleanupDue(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+67 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (39): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+31 more)

### Community 37 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (28): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+20 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (68): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+60 more)

### Community 39 - "project-graphql.ts"
Cohesion: 0.05
Nodes (110): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+102 more)

### Community 40 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (25): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+17 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (60): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+52 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (40): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+32 more)

### Community 43 - "ref_node_path"
Cohesion: 0.03
Nodes (251): PrerequisitesSchema, closeoutReceipt(), checkAdoption(), resumeReviewedMerge(), assessMajor(), Candidate, majorEvidence(), majorSeal() (+243 more)

### Community 44 - "ref_node_crypto"
Cohesion: 0.10
Nodes (35): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), planningContext(), DELAYS (+27 more)

### Community 45 - "index.ts"
Cohesion: 0.05
Nodes (56): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+48 more)

### Community 46 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (54): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget() (+46 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+18 more)

### Community 48 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (39): initialManualStart(), recordCandidateCleanup(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding() (+31 more)

### Community 49 - "deploy.ts"
Cohesion: 0.07
Nodes (58): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+50 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.11
Nodes (26): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+18 more)

### Community 51 - "ref_zod"
Cohesion: 0.05
Nodes (63): commit, comparison, sha, artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry (+55 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.05
Nodes (85): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates() (+77 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (26): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+18 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (42): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+34 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), NO_RECORD (+45 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.15
Nodes (41): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+33 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.04
Nodes (157): retryRead(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+149 more)

### Community 59 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (91): writerRefused(), writerSuccessor(), proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement() (+83 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (47): readOnlyHistory(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+39 more)

### Community 61 - "incidents.ts"
Cohesion: 0.10
Nodes (35): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+27 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (80): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+72 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (45): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+37 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.09
Nodes (35): examples(), rehearsal(), replayTime, CODEX_EFFORTS, codexPricedModels(), compareBoundary(), discussion(), Invocation (+27 more)

### Community 65 - "defaultPickupStatus"
Cohesion: 0.24
Nodes (11): defaultPickupStatus(), assignProducedIssue(), Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner(), SETTLED, maintenanceIntakeOwner() (+3 more)

### Community 66 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.17
Nodes (18): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), recoverBoardPreflights(), ITContext, recoveryHeld(), recoveryWait() (+10 more)

### Community 68 - "jiraBinding"
Cohesion: 0.04
Nodes (100): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+92 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 70 - "process.ts"
Cohesion: 0.05
Nodes (58): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+50 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+46 more)

### Community 72 - "JiraIssuePublisher"
Cohesion: 0.14
Nodes (8): verifyFeatureEnhance(), JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 73 - "officeTime"
Cohesion: 0.08
Nodes (84): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+76 more)

### Community 74 - "dependabot-tracker-timeline.ts"
Cohesion: 0.20
Nodes (11): TRACKER_WRITE_WINDOW_MS, completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect, projectAutomationActor(), trackerStatusEventFields, Field (+3 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.07
Nodes (66): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+58 more)

### Community 77 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (31): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+23 more)

### Community 78 - "run.ts"
Cohesion: 0.11
Nodes (28): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+20 more)

### Community 79 - "subscription/request.ts"
Cohesion: 0.16
Nodes (18): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_ROLES, ModelRoute, DEVELOPER_EFFORT, DEVELOPER_MODEL, codexArguments(), codexDiscussionArguments() (+10 more)

### Community 80 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+27 more)

### Community 81 - "useOfficePreferences.ts"
Cohesion: 0.11
Nodes (19): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+11 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (40): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+32 more)

### Community 84 - "checkedProjectKey"
Cohesion: 0.06
Nodes (88): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), approvedGap(), coverageGuidance() (+80 more)

### Community 85 - "close-office-improvement.ts"
Cohesion: 0.17
Nodes (19): displayDescendant(), inHistoryOf(), regression(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+11 more)

### Community 86 - "time-ledger.ts"
Cohesion: 0.18
Nodes (16): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified() (+8 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+32 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 89 - "projects.ts"
Cohesion: 0.05
Nodes (74): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+66 more)

### Community 90 - "store/effects.ts"
Cohesion: 0.21
Nodes (11): featureById(), Link, linkFeature(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), featureRoute() (+3 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (44): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+36 more)

### Community 92 - "coordination.ts"
Cohesion: 0.05
Nodes (43): reconcileNoticeConfirmations(), PickupSchema, savePickup(), dependencyCompletionKey(), completeNativeCheckpoint(), checkpointOutcome(), Outcome, queueCheckpointRetry() (+35 more)

### Community 93 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+34 more)

### Community 94 - "agents.ts"
Cohesion: 0.04
Nodes (73): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+65 more)

### Community 95 - "call-scope.ts"
Cohesion: 0.06
Nodes (56): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+48 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 97 - "supersedingDelivery"
Cohesion: 0.23
Nodes (13): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input (+5 more)

### Community 98 - "admit.ts"
Cohesion: 0.08
Nodes (39): beginAttempt(), completed(), Approach, caseIds(), cases, CaseSet, excerpt(), excerpts (+31 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (54): assessOriginal(), privatePath(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition() (+46 more)

### Community 100 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (29): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+21 more)

### Community 101 - "scan.ts"
Cohesion: 0.12
Nodes (26): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+18 more)

### Community 102 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+1 more)

### Community 103 - "draft-provenance.ts"
Cohesion: 0.09
Nodes (33): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+25 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.17
Nodes (23): Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+15 more)

### Community 105 - "conversations/outbox.ts"
Cohesion: 0.06
Nodes (67): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved(), priorConversationResolution() (+59 more)

### Community 106 - ".now"
Cohesion: 0.18
Nodes (5): checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 107 - "repair.ts"
Cohesion: 0.09
Nodes (52): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+44 more)

### Community 108 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 111 - "daily-cto.ts"
Cohesion: 0.05
Nodes (52): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult, lastFriday() (+44 more)

### Community 112 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (16): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+8 more)

### Community 115 - "rate-limit-samples.ts"
Cohesion: 0.12
Nodes (18): GraphqlAnswer, graphqlAnswer(), responseBody(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS (+10 more)

### Community 116 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 117 - "admit.ts"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): systemClock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.06
Nodes (55): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun() (+47 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.10
Nodes (38): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+30 more)

### Community 121 - "process.ts"
Cohesion: 0.09
Nodes (33): NOTIFY_HELPER, BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch() (+25 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (28): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+20 more)

### Community 127 - "expired-refusal.ts"
Cohesion: 0.12
Nodes (31): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+23 more)

### Community 128 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 129 - "original-git.ts"
Cohesion: 0.14
Nodes (34): Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+26 more)

### Community 130 - "transport.ts"
Cohesion: 0.20
Nodes (7): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, DocumentMetadata, KnowledgeDocumentText

### Community 131 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (76): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+68 more)

### Community 132 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 133 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): CostEntry, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.11
Nodes (34): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+26 more)

### Community 135 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 136 - "service-health.ts"
Cohesion: 0.08
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 137 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "http/commands.ts"
Cohesion: 0.05
Nodes (88): configureNotices(), retryRecipientLookup(), recoverCTOInput(), assertQuotaEffectsSettled(), inheritedOverrides, inspectionEnv, inspectionOverrides(), retiredStageClaim() (+80 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "MaintenanceRun"
Cohesion: 0.08
Nodes (32): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, Handoff, independentBrainIssueHandoff() (+24 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 145 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (39): automaticPickupStatus(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+31 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 150 - "pilot-delivery.ts"
Cohesion: 0.17
Nodes (33): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+25 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "harper-requests.ts"
Cohesion: 0.48
Nodes (5): harperGrant(), harperProfile(), profiles, SuggestionText, harperOffer()

### Community 153 - "authorize.ts"
Cohesion: 0.08
Nodes (50): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+42 more)

### Community 154 - "github-check-selection.ts"
Cohesion: 0.16
Nodes (27): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+19 more)

### Community 155 - "github-readiness.ts"
Cohesion: 0.14
Nodes (34): MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy() (+26 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 158 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (35): leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake() (+27 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "notifications.ts"
Cohesion: 0.05
Nodes (50): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+42 more)

### Community 161 - "reviews.ts"
Cohesion: 0.13
Nodes (12): feed, gate, importer, invoice, outbox, panel, quiet, rebalance (+4 more)

### Community 162 - "work.ts"
Cohesion: 0.08
Nodes (31): effectiveCause(), REPLACED, repairWaitFor(), sameStop(), standingStop(), Stands, Work, BLOCKED_CAUSES (+23 more)

### Community 163 - "shared.ts"
Cohesion: 0.05
Nodes (70): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+62 more)

### Community 164 - "Offices"
Cohesion: 0.17
Nodes (7): connectInitiative(), employeeDecisionCount(), hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart(), employeeDecision()

### Community 165 - "bot-redo/request.ts"
Cohesion: 0.11
Nodes (47): accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo() (+39 more)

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
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "observe-prs.ts"
Cohesion: 0.18
Nodes (22): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+14 more)

### Community 175 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 176 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 177 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 178 - "admit.ts"
Cohesion: 0.11
Nodes (29): controller, messages, account(), codexRevision(), emailAddress, expiration(), admit(), active() (+21 more)

### Community 179 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 180 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 181 - "time-readback.ts"
Cohesion: 0.12
Nodes (24): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+16 more)

### Community 182 - "readRepo"
Cohesion: 0.12
Nodes (28): coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert(), fixedPrewriter(), closeAlertIssue(), Attempt (+20 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 185 - "workKey"
Cohesion: 0.09
Nodes (30): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), draftStoppedByInvestigation(), isInvestigationClaim(), resumeLinkedDelivery() (+22 more)

### Community 188 - "verify-retirement.ts"
Cohesion: 0.17
Nodes (19): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+11 more)

### Community 189 - "OfficeProject"
Cohesion: 0.14
Nodes (17): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+9 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (41): withWriteCredential(), dailyCheckpointRoute(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold (+33 more)

### Community 193 - "run-accounting.ts"
Cohesion: 0.05
Nodes (76): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader (+68 more)

### Community 194 - "result.ts"
Cohesion: 0.12
Nodes (29): Provider, codexResult(), inspectCodexThread(), matchesReply(), exercise(), claudeRefusalAssistant(), claudeResult(), codexRefusal() (+21 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (32): qualify(), maintenancePolicies(), sourceReviewFindings, BrainMaintenance, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+24 more)

### Community 199 - "unpublished-candidate.ts"
Cohesion: 0.23
Nodes (8): readQuotaCandidate(), CheckoutMismatch, remoteRefs(), Candidate, readUnpublishedCheckout(), Candidate, ownerCompletionCheckout(), ReturnPublication

### Community 200 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 204 - "pr-conversation-comment.ts"
Cohesion: 0.39
Nodes (7): Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment(), sendPrComment()

### Community 206 - "incidents.ts"
Cohesion: 0.06
Nodes (53): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+45 more)

### Community 207 - "knowledge.ts"
Cohesion: 0.04
Nodes (66): brainMaintenance(), PUBLICATION_EVIDENCE, clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey (+58 more)

### Community 209 - "retire-bot-closed-pr.ts"
Cohesion: 0.33
Nodes (9): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+1 more)

### Community 210 - "original-cache.ts"
Cohesion: 0.20
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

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

### Community 217 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 218 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 219 - "backlog-promotion.ts"
Cohesion: 0.15
Nodes (23): refreshBacklogPromotionOutbox(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore (+15 more)

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 228 - ".getEffect"
Cohesion: 0.07
Nodes (51): hasLaneEffect(), readBackLegacyLane(), Route, activeEffectId(), HarnessEffect, NEEDS_EFFECT_ID, runGuard(), NOT_LANDED_SETTLE_MS (+43 more)

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `read-only-stop.ts`, `github-delivery.ts`, `store.ts`, `StageResult`, `board-preflight.ts`, `GitHubDelivery`, `resume-arrivals.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `it-request.ts`, `OfficeSnapshot`, `sanitizeObject`, `delivery-retry.ts`, `Ticket`, `sanitize`, `metadata-recheck-cards.ts`, `engine.ts`, `handsOff`, `lesson-selection.ts`, `incidents/routes.ts`, `EffectIntent`, `source-review-evidence.ts`, `admit-repair-waits.ts`, `.save`, `write-boundary.ts`, `provider-observation.ts`, `review-dependencies.ts`, `assignment-poll.ts`, `conversations/conversations.ts`, `project-graphql.ts`, `route-activation.ts`, `retrospective-subject.ts`, `ref_node_path`, `ref_node_crypto`, `index.ts`, `identity-runtime.ts`, `retire-backlogged.ts`, `deploy.ts`, `observe-github-merges.ts`, `ref_zod`, `stopped-record.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `features/commands.ts`, `metadata-context.ts`, `admit-improvement.ts`, `scheduled-captures.ts`, `worker-runtime.ts`, `defaultPickupStatus`, `history-budget.ts`, `it-specialist.ts`, `jiraBinding`, `process.ts`, `pr-observation-graphql.ts`, `JiraIssuePublisher`, `dependabot-tracker-timeline.ts`, `marker-correction.ts`, `knowledge/routes.ts`, `run.ts`, `cms-handoff/ledger.ts`, `investigations/ledger.ts`, `checkedProjectKey`, `close-office-improvement.ts`, `time-ledger.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `store/effects.ts`, `coordination.ts`, `agents.ts`, `promotion-pr.ts`, `supersedingDelivery`, `covered-alert/observe.ts`, `accessibility-sources.ts`, `evidence-artifacts.ts`, `draft-provenance.ts`, `hours-history.ts`, `conversations/outbox.ts`, `.now`, `closeout-supervision-proof.ts`, `daily-cto.ts`, `session-bridge.ts`, `controller-runtime.ts`, `indeterminate`, `admit.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `process.ts`, `workflow-log/capture.ts`, `expired-refusal.ts`, `original-git.ts`, `tracking-issue.ts`, `jira-time.ts`, `scoped-reads.ts`, `http/commands.ts`, `MaintenanceRun`, `coordination-pump.ts`, `time-scope.ts`, `pilot-delivery.ts`, `harper-requests.ts`, `authorize.ts`, `github-readiness.ts`, `goal-reviews.ts`, `notifications.ts`, `shared.ts`, `Offices`, `bot-redo/request.ts`, `write-credential-scope.ts`, `state-parts.ts`, `time-readback.ts`, `readRepo`, `workKey`, `verify-retirement.ts`, `failed-native-archive.ts`, `run-accounting.ts`, `maintenance/maintenance.ts`, `unpublished-candidate.ts`, `pr-conversation-comment.ts`, `incidents.ts`, `knowledge.ts`, `backlog-promotion.ts`, `source-comparison-packet.ts`, `.getEffect`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12183908045977011 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `github-delivery.ts`, `original-git.ts`, `store.ts`, `connectWith`, `GitHubDelivery`, `jira-time.ts`, `service-health.ts`, `http/commands.ts`, `sanitizeObject`, `delivery-retry.ts`, `Ticket`, `sanitize`, `Store`, `coordination-pump.ts`, `MaintenanceRun`, `engine.ts`, `handsOff`, `incidents/routes.ts`, `authorize.ts`, `EffectIntent`, `github-readiness.ts`, `.save`, `wiki-check.ts`, `source-review-evidence.ts`, `provider-observation.ts`, `notifications.ts`, `display-check.ts`, `review-dependencies.ts`, `assignment-poll.ts`, `deploy-command.ts`, `project-graphql.ts`, `owned-artifact.ts`, `ref_node_path`, `ref_node_crypto`, `index.ts`, `identity-runtime.ts`, `retire-backlogged.ts`, `deploy.ts`, `observe-github-merges.ts`, `ref_zod`, `admit.ts`, `time-readback.ts`, `metadata-context.ts`, `admit-improvement.ts`, `verify-retirement.ts`, `worker-runtime.ts`, `failed-native-archive.ts`, `defaultPickupStatus`, `jiraBinding`, `maintenance/maintenance.ts`, `JiraIssuePublisher`, `marker-correction.ts`, `pr-conversation-comment.ts`, `knowledge/routes.ts`, `cms-handoff/ledger.ts`, `checkedProjectKey`, `close-office-improvement.ts`, `time-ledger.ts`, `pre-tool-vendor-readback.ts`, `coordination.ts`, `deploy-plan.ts`, `agents.ts`, `call-scope.ts`, `.getEffect`, `accessibility-sources.ts`, `hours-history.ts`, `daily-cto.ts`, `session-bridge.ts`, `controller-runtime.ts`, `admit.ts`, `expired-refusal.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.02408494778664604 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `GitHubDelivery` to `github-delivery.ts`, `store.ts`, `tracking-issue.ts`, `StageResult`, `board-preflight.ts`, `transport.ts`, `resume-arrivals.ts`, `http/commands.ts`, `coordination-pump.ts`, `metadata-recheck-cards.ts`, `Store`, `handsOff`, `github-check-selection.ts`, `github-readiness.ts`, `assignment-poll.ts`, `bot-redo/request.ts`, `project-graphql.ts`, `ref_node_path`, `observe-prs.ts`, `retire-backlogged.ts`, `observe-github-merges.ts`, `readRepo`, `workKey`, `metadata-context.ts`, `OfficeProject`, `recovery-read-scope.ts`, `process.ts`, `unpublished-candidate.ts`, `marker-correction.ts`, `retire-bot-closed-pr.ts`, `backlog-promotion.ts`, `coordination.ts`, `covered-alert/observe.ts`, `.getEffect`, `workflow-audit/audit.ts`, `readiness/failed-check-diagnosis.ts`, `workflow-log/capture.ts`, `expired-refusal.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04153784110767576 - nodes in this community are weakly interconnected._
- **Should `InspectorContent.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.060246360582306833 - nodes in this community are weakly interconnected._