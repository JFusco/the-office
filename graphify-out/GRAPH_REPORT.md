# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2004 files · ~909,444 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11026 nodes · 52243 edges · 218 communities (210 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aa8d46ab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- read-only-stop.ts
- currentAssignment
- base-preflight-read.ts
- continue-ownership-read.ts
- StageResult
- GitHubDelivery
- queue-repairs.ts
- index.tsx
- resume-arrivals.ts
- OfficeSnapshot
- run-retrospective.ts
- outbox.ts
- OfficeSnapshot
- OfficeProject
- delivery-retry.ts
- ticket-stage-runner.ts
- records.ts
- ticket-key.ts
- metadata-recheck-cards.ts
- project-bindings.ts
- Button
- assignment-poll.ts
- lesson-selection.ts
- acceptStageResult
- ref_node_fs
- accessibility-sources.ts
- source-review-evidence.ts
- record-event.ts
- .save
- App.tsx
- trial-pr-edit.ts
- provider-observation.ts
- display-check.ts
- deploy-command.ts
- review-dependencies.ts
- github.ts
- sanitize
- stage-result-schema.ts
- conversations/conversations.ts
- .getEffect
- source-scan-archive.ts
- route-activation.ts
- retrospective-subject.ts
- ref_node_path
- ref_node_crypto
- security.ts
- constellation-runtime.ts
- TicketJob
- restart-writer.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- enrollment-gate.ts
- blocker-followups.ts
- features/commands.ts
- metadata-context.ts
- checkedProjectKey
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- recovery-read-scope.ts
- Ticket
- ref_zod
- Execute
- it-specialist.ts
- retire-backlogged.ts
- snapshot-stores.ts
- verify-retirement.ts
- pr-observation-graphql.ts
- jiraBinding
- officeTime
- wiki-observation.ts
- archive-plan.cjs
- marker-correction.ts
- knowledge/routes.ts
- local-config.ts
- writer-admission.ts
- cms-handoff/selection.ts
- SoundPlayer
- run.ts
- display-slack.ts
- office-lessons.ts
- process.ts
- unsent-time.ts
- vendor-readback-action.ts
- source-review-boundary.ts
- projects.ts
- RateLimitSamples
- TelemetryPanel.tsx
- Coordinator
- service-plist.ts
- agents.ts
- call-scope.ts
- promotion-pr.ts
- draft-retry.ts
- admit-improvement.ts
- covered-alert/observe.ts
- useLiveTiming.ts
- state-parts.ts
- ticket-evidence.ts
- draft-provenance.ts
- hours-history.ts
- MaintenanceRun
- continue-access-only-plan.ts
- scan.ts
- turn.ts
- source-scan-archive.ts
- credential-spans.ts
- weekly-rollup.ts
- jira-azure/issue-publication.ts
- session-bridge.ts
- controller-runtime.ts
- RecoveryReadEvidence
- indeterminate
- admit.ts
- Store
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- ref_node_child_process
- QuestionStepper.tsx
- merge-wiki-sync.cjs
- bareSpans
- json-layers.ts
- DeploymentFence
- original-git.ts
- workflow-log/capture.ts
- publish-pr.ts
- readBoundedNoFollowSync
- telemetry/report.ts
- jira-time.ts
- checkout-status.ts
- service-health.ts
- quota-writer-attribution.ts
- cost-ledger.ts
- stale-base-update.ts
- session-context-client.ts
- retired-completion.ts
- seeded-office-lessons.ts
- remove-candidate.ts
- resume-control.ts
- coordination.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- evidence-artifacts.ts
- poll-timings.ts
- initiative/candidate.ts
- .transaction
- bare-value.ts
- github-delivery.ts
- recorded-gh-command.ts
- authorization.ts
- daily-cto.ts
- plans.cjs
- .emit
- claude-session-context.ts
- work.ts
- shared.ts
- Offices
- github-readiness.ts
- owner-merged-stopped.ts
- source-comparison-packet.ts
- session-scope.ts
- common.cjs
- LessonReviewState.tsx
- merge-scanner-retry.ts
- validTicket
- lifecycle/contract.ts
- learningDigest
- unsettledEffects
- store.ts
- interrupted-work-recovery.ts
- session-coverage.ts
- unit-test-scope.mjs
- workflow-audit/audit.ts
- jira-attempts.ts
- tracking-issue.ts
- retired-links.cjs
- reuse-quality.mjs
- workKey
- schema-refusal.ts
- OfficeConfigView.tsx
- handover-cms.ts
- publisher-wait.ts
- release-marker-policy.ts
- delivery-ownership.ts
- failed-native-files.ts
- telemetry.ts
- failed-invocation.ts
- wait-idle.ts
- JiraWorklogTransport
- reuse-quality.mjs
- maintenance/maintenance.ts
- legacy-repair-binding.ts
- record-push.ts
- retired-links.cjs
- DailyCTO.tsx
- release-unpark.ts
- judge-resumes.ts
- knowledge.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 784 edges
2. `TicketJob` - 473 edges
3. `digest()` - 409 edges
4. `GitHubDelivery` - 255 edges
5. `command()` - 219 edges
6. `holdReason()` - 205 edges
7. `currentAssignment()` - 191 edges
8. `workKey()` - 170 edges
9. `StageResult` - 159 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts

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

## Communities (218 total, 8 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.04
Nodes (77): finishedSubjectResolution(), historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies(), interruptedRunNote() (+69 more)

### Community 1 - "currentAssignment"
Cohesion: 0.04
Nodes (129): readBoundRecovery(), readBoundResult(), inspect(), unsettledFor(), assertOriginal(), recoverCompletedQuota(), unreplayableQuotaWriter(), placedAfter() (+121 more)

### Community 2 - "base-preflight-read.ts"
Cohesion: 0.31
Nodes (13): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+5 more)

### Community 3 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 4 - "StageResult"
Cohesion: 0.05
Nodes (119): pendingQuotaBaseRecovery(), reviewedImplementer(), findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+111 more)

### Community 5 - "GitHubDelivery"
Cohesion: 0.05
Nodes (65): notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), coveredAuthority(), coveringOwner(), pendingCoveredBinding(), deliveryHumanHeld(), subjectEffects() (+57 more)

### Community 6 - "queue-repairs.ts"
Cohesion: 0.12
Nodes (35): removeAdoptedClone(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks(), CIFailure, assertCIRepairCurrent(), guardCIRepair() (+27 more)

### Community 7 - "index.tsx"
Cohesion: 0.07
Nodes (67): Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, ChatMarkdown, MessageText(), SlackDeliveryCard(), BrainSuggestions() (+59 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (83): restartStoppedWriters(), unchangedSinceAccepted(), canonical(), displayBySubject(), admitRepairWaits(), COVERING, expiryEvent(), expiryId() (+75 more)

### Community 9 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (46): OwnerStepItem, NO_RECORD, knowledgeOutbox(), OwnerSteps, checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS (+38 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (94): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), recordLearningOpportunity() (+86 more)

### Community 11 - "outbox.ts"
Cohesion: 0.06
Nodes (71): ctoInputIdentityMatches(), ctoInputRecovered(), finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction() (+63 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (92): writerOutbox(), packageAgeDetail(), withoutPackageAgeDetail(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+84 more)

### Community 13 - "OfficeProject"
Cohesion: 0.13
Nodes (25): IntakeView, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+17 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (44): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+36 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (76): OPEN_FINDINGS_STOP, afterDraft(), APPROACH_GUARD_REJECTION, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+68 more)

### Community 16 - "records.ts"
Cohesion: 0.14
Nodes (32): directions, changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview() (+24 more)

### Community 17 - "ticket-key.ts"
Cohesion: 0.11
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceFiles(), ContinuationIO, nativeIO (+18 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (81): ProjectCard, effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE (+73 more)

### Community 19 - "project-bindings.ts"
Cohesion: 0.11
Nodes (30): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), escaped(), IntakeBinding (+22 more)

### Community 20 - "Button"
Cohesion: 0.06
Nodes (72): KnowledgeNode, ChatMarkdown(), authors, FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+64 more)

### Community 21 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (156): currentOutbox(), refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+148 more)

### Community 22 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (53): AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary, BrainNote (+45 more)

### Community 23 - "acceptStageResult"
Cohesion: 0.09
Nodes (60): currentBoundWorker(), hasOrdinaryLaneWrite(), acceptStageResult(), openFindingsStop(), acceptConflictRepair(), revalidateWriterAdoption(), restoreBlockedDecision(), BlockReadPhase (+52 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest (+48 more)

### Community 25 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (85): Write, PublicationReceipt, GitHubOperations, changeDigest(), Assign, Board, Content, GitHubIssuePublisher (+77 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (51): original(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+43 more)

### Community 27 - "record-event.ts"
Cohesion: 0.05
Nodes (79): citationFault(), CitationSchema, SourceVersions, CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+71 more)

### Community 28 - ".save"
Cohesion: 0.10
Nodes (56): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+48 more)

### Community 29 - "App.tsx"
Cohesion: 0.04
Nodes (74): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+66 more)

### Community 30 - "trial-pr-edit.ts"
Cohesion: 0.04
Nodes (125): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+117 more)

### Community 31 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 32 - "display-check.ts"
Cohesion: 0.06
Nodes (49): ActionFact, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source (+41 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.08
Nodes (50): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+42 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (74): project, [projectId, jobId, ...extra], originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver() (+66 more)

### Community 35 - "github.ts"
Cohesion: 0.08
Nodes (33): withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues() (+25 more)

### Community 36 - "sanitize"
Cohesion: 0.06
Nodes (50): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+42 more)

### Community 37 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (53): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS (+45 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 39 - ".getEffect"
Cohesion: 0.05
Nodes (129): resumeBasePreflightBoard(), readQuotaEffects(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+121 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (25): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+17 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.04
Nodes (114): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+106 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (47): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+39 more)

### Community 43 - "ref_node_path"
Cohesion: 0.02
Nodes (304): recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject() (+296 more)

### Community 44 - "ref_node_crypto"
Cohesion: 0.07
Nodes (62): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), currentApproval(), featureGate() (+54 more)

### Community 45 - "security.ts"
Cohesion: 0.04
Nodes (93): planningOwner(), sourceVersions(), activeDisplayRepair(), requireIdleDisplay(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+85 more)

### Community 46 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 47 - "TicketJob"
Cohesion: 0.07
Nodes (44): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), decisionMarker(), Park (+36 more)

### Community 48 - "restart-writer.ts"
Cohesion: 0.07
Nodes (57): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+49 more)

### Community 49 - "deploy.ts"
Cohesion: 0.07
Nodes (72): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), ControllerEffects, DEPLOY_PROJECT (+64 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+58 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 55 - "enrollment-gate.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertEnrollable(), assertFeatureGate(), bindFeature() (+51 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.05
Nodes (84): failureOutranks(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+76 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.16
Nodes (38): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+30 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.05
Nodes (122): runHarnessStage(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+114 more)

### Community 59 - "checkedProjectKey"
Cohesion: 0.07
Nodes (60): writerRefused(), writerSuccessor(), proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, assessLessonGap() (+52 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (54): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+46 more)

### Community 61 - "incidents.ts"
Cohesion: 0.06
Nodes (66): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), clip(), clipLapse() (+58 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (79): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+71 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (45): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+37 more)

### Community 64 - "Ticket"
Cohesion: 0.09
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 65 - "ref_zod"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 66 - "Execute"
Cohesion: 0.25
Nodes (5): HistoryBudget, closure(), comment(), ClassifyInput, Execute

### Community 67 - "it-specialist.ts"
Cohesion: 0.10
Nodes (32): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), completedConflictDraftUnresolved() (+24 more)

### Community 68 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (32): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, removeCandidate(), cleanupDue(), retryCandidateCleanup() (+24 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 70 - "verify-retirement.ts"
Cohesion: 0.18
Nodes (19): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+11 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 72 - "jiraBinding"
Cohesion: 0.18
Nodes (7): contentSchema(), JiraIssuePublisher, jiraText(), publicationDescription(), jiraBinding(), jiraAssignmentOwners(), readJiraAssignments()

### Community 73 - "officeTime"
Cohesion: 0.06
Nodes (128): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+120 more)

### Community 74 - "wiki-observation.ts"
Cohesion: 0.09
Nodes (33): DeclaredReviewInput, writerHandoffSchema, checkInput(), observeComparisonInputs(), comparisonEvaluator(), evaluate(), confirmed, ConfirmedWindows (+25 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.07
Nodes (70): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+62 more)

### Community 77 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (43): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainReader, GraphNode, GraphPage, hash (+35 more)

### Community 78 - "local-config.ts"
Cohesion: 0.12
Nodes (27): AlertContext, autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS (+19 more)

### Community 79 - "writer-admission.ts"
Cohesion: 0.17
Nodes (29): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 80 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 82 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 83 - "display-slack.ts"
Cohesion: 0.08
Nodes (35): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+27 more)

### Community 84 - "office-lessons.ts"
Cohesion: 0.08
Nodes (60): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), approvedGap(), coverageGuidance(), coverageInputs() (+52 more)

### Community 85 - "process.ts"
Cohesion: 0.10
Nodes (26): credentialOptions(), displayDescendant(), inHistoryOf(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+18 more)

### Community 86 - "unsent-time.ts"
Cohesion: 0.18
Nodes (16): JiraWorklogAttempt, JiraWorklogReconcile, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, dueUnsent() (+8 more)

### Community 87 - "vendor-readback-action.ts"
Cohesion: 0.06
Nodes (66): ProducedIssue, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair (+58 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+11 more)

### Community 89 - "projects.ts"
Cohesion: 0.08
Nodes (39): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, LEGACY_JIRA_CONNECTION, OfficeConfigInputs, DEFAULT_STAGE_STATUSES (+31 more)

### Community 90 - "RateLimitSamples"
Cohesion: 0.12
Nodes (7): GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.18
Nodes (21): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+13 more)

### Community 92 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 93 - "service-plist.ts"
Cohesion: 0.14
Nodes (25): BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare(), parts(), satisfiesRange() (+17 more)

### Community 94 - "agents.ts"
Cohesion: 0.04
Nodes (73): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+65 more)

### Community 95 - "call-scope.ts"
Cohesion: 0.06
Nodes (58): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+50 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (38): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+30 more)

### Community 97 - "draft-retry.ts"
Cohesion: 0.14
Nodes (21): draftStoppedByInvestigation(), isInvestigationClaim(), BOARD_STOP, boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref() (+13 more)

### Community 98 - "admit-improvement.ts"
Cohesion: 0.16
Nodes (29): admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), checkExistingWork(), completedRepairCoverage(), ExistingWork (+21 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (57): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+49 more)

### Community 100 - "useLiveTiming.ts"
Cohesion: 0.16
Nodes (18): args, build, buildDisplay, confirmed, LiveAnchor, AzureBuild, lastWall, sample() (+10 more)

### Community 101 - "state-parts.ts"
Cohesion: 0.17
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 102 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (20): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+12 more)

### Community 103 - "draft-provenance.ts"
Cohesion: 0.08
Nodes (35): Execute, installDependencies(), major(), withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+27 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.10
Nodes (35): scope, withWriteCredential(), Attempt, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+27 more)

### Community 105 - "MaintenanceRun"
Cohesion: 0.07
Nodes (40): CheckpointEligibility, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), BrainStatusSchema, identity (+32 more)

### Community 106 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 107 - "scan.ts"
Cohesion: 0.06
Nodes (85): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+77 more)

### Community 108 - "turn.ts"
Cohesion: 0.18
Nodes (23): meetingBrief(), acceptTurn(), Answer, assessor(), contribution, contributionFor(), finish(), role (+15 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 111 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (34): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), Input, BRAIN_SCOPE (+26 more)

### Community 112 - "jira-azure/issue-publication.ts"
Cohesion: 0.14
Nodes (17): normalizeRound(), Assignment, coverageFields, coverageNode, readableCoverageNode(), Transition, descriptionPreimage(), plain() (+9 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.16
Nodes (12): StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController(), DEFAULT_TIMINGS (+4 more)

### Community 116 - "indeterminate"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 117 - "admit.ts"
Cohesion: 0.16
Nodes (26): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 118 - "Store"
Cohesion: 0.05
Nodes (32): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), GitHubFeaturePublisher, verifyFeatureEnhance(), JiraFeaturePublisher (+24 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (21): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.10
Nodes (39): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, describe(), diagnoseFailedCheck() (+31 more)

### Community 121 - "process.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, Execute, keychainKeySource(), BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment() (+14 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 123 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 124 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 126 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 127 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 128 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 129 - "original-git.ts"
Cohesion: 0.15
Nodes (33): Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+25 more)

### Community 130 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (35): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+27 more)

### Community 131 - "publish-pr.ts"
Cohesion: 0.15
Nodes (20): checkCompetingCheckout(), retryRead(), publicationClosingQuery, publishedClosingIssues(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, linkDraftIssue() (+12 more)

### Community 132 - "readBoundedNoFollowSync"
Cohesion: 0.20
Nodes (15): savedStageCompletion(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+7 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 135 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 136 - "service-health.ts"
Cohesion: 0.16
Nodes (17): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), PROJECT_BINDINGS, claudeSignedOut(), claudeStatus() (+9 more)

### Community 137 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (23): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+15 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "stale-base-update.ts"
Cohesion: 0.06
Nodes (64): assertQuotaEffectsSettled(), inheritedOverrides, inspectionOverrides(), namedRepairIds(), METADATA_FINDING, intent(), receipt(), completedBaseRequestClaim() (+56 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "retired-completion.ts"
Cohesion: 0.18
Nodes (15): brainCheckpointCompletion(), publishedWorkCleanedUp(), completion, digest, file, followup, pr, publicPath (+7 more)

### Community 142 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 143 - "remove-candidate.ts"
Cohesion: 0.17
Nodes (24): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+16 more)

### Community 144 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 145 - "coordination.ts"
Cohesion: 0.11
Nodes (37): compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), BrainFollowup, Result (+29 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 150 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+1 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "initiative/candidate.ts"
Cohesion: 0.49
Nodes (9): checkEmployeeTarget(), permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), teamFor() (+1 more)

### Community 153 - ".transaction"
Cohesion: 0.06
Nodes (61): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+53 more)

### Community 154 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 155 - "github-delivery.ts"
Cohesion: 0.03
Nodes (137): queueMergeNotice(), exhaustBasePreflight(), assertNoModelFallback(), scratchInstructions(), coveredSubjects(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+129 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "authorization.ts"
Cohesion: 0.17
Nodes (22): employeeTargetChanged, hasSource(), initiativePolicy, proposalDigest(), readEmployeeTarget(), gitRead(), verifiedReferences(), narrowScope() (+14 more)

### Community 158 - "daily-cto.ts"
Cohesion: 0.05
Nodes (67): leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), knowledgeEntries() (+59 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - ".emit"
Cohesion: 0.03
Nodes (88): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+80 more)

### Community 161 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 162 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 163 - "shared.ts"
Cohesion: 0.05
Nodes (77): jiraQueueProgress(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, DailyCTOSummary (+69 more)

### Community 164 - "Offices"
Cohesion: 0.10
Nodes (7): QuestionNotifications, connectInitiative(), CommittedBrain, hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart()

### Community 165 - "github-readiness.ts"
Cohesion: 0.04
Nodes (117): accountedWrite(), publishedHead(), sha(), file, run, runs, safeComparison(), sha (+109 more)

### Community 166 - "owner-merged-stopped.ts"
Cohesion: 0.36
Nodes (9): dependencyEligibility(), closeableIssue(), effectsSettled(), eligible(), prerequisitesMet(), settle(), settleOwnerMergedStopped(), STAGES (+1 more)

### Community 167 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 171 - "merge-scanner-retry.ts"
Cohesion: 0.50
Nodes (8): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs()

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "lifecycle/contract.ts"
Cohesion: 0.24
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+3 more)

### Community 174 - "learningDigest"
Cohesion: 0.09
Nodes (45): deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile(), profiles, SuggestionText (+37 more)

### Community 175 - "unsettledEffects"
Cohesion: 0.12
Nodes (30): harperRequests(), nativeRecoveryAuthority(), dailyCheckpointRoute(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+22 more)

### Community 176 - "store.ts"
Cohesion: 0.05
Nodes (58): ConversationRetry, reconcileConversation(), Assessment, fingerprint(), systemClock, DELIVERY_CONCURRENCY, LOCAL_BINDINGS, projectData() (+50 more)

### Community 177 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 178 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 179 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.06
Nodes (50): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+42 more)

### Community 181 - "jira-attempts.ts"
Cohesion: 0.39
Nodes (8): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent()

### Community 182 - "tracking-issue.ts"
Cohesion: 0.04
Nodes (97): observeCoveredAlert(), fixedPrewriter(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+89 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 185 - "workKey"
Cohesion: 0.10
Nodes (28): mergedByOwner(), mergedByOfficeBot(), ownerMerged(), completedPRReview(), completedPRReviews(), completedPreparation(), Assessment, bindDiscoveryResume() (+20 more)

### Community 186 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 187 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 188 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 189 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 192 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 193 - "telemetry.ts"
Cohesion: 0.08
Nodes (33): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+25 more)

### Community 194 - "failed-invocation.ts"
Cohesion: 0.50
Nodes (4): captureDeliveryFailures(), steps, captureGitHubFailures(), GitHubFailure

### Community 195 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), GitHubMaintenance (+29 more)

### Community 199 - "legacy-repair-binding.ts"
Cohesion: 0.50
Nodes (3): commit, LegacyRepairBinding, path

### Community 200 - "record-push.ts"
Cohesion: 0.12
Nodes (26): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+18 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "DailyCTO.tsx"
Cohesion: 0.15
Nodes (18): TeamView, GoalProgress, Briefing(), ReviewTable(), Thread(), useTeam(), change(), CTOReview() (+10 more)

### Community 205 - "release-unpark.ts"
Cohesion: 0.23
Nodes (9): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts(), returnSelection() (+1 more)

### Community 206 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (45): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+37 more)

### Community 207 - "knowledge.ts"
Cohesion: 0.06
Nodes (58): assignmentKnowledge(), assignmentQuery(), digest(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, LessonSelection (+50 more)

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `read-only-stop.ts`, `currentAssignment`, `base-preflight-read.ts`, `continue-ownership-read.ts`, `StageResult`, `GitHubDelivery`, `queue-repairs.ts`, `resume-arrivals.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `outbox.ts`, `OfficeSnapshot`, `OfficeProject`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `records.ts`, `ticket-key.ts`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `lesson-selection.ts`, `acceptStageResult`, `accessibility-sources.ts`, `source-review-evidence.ts`, `record-event.ts`, `.save`, `trial-pr-edit.ts`, `provider-observation.ts`, `display-check.ts`, `review-dependencies.ts`, `github.ts`, `sanitize`, `.getEffect`, `route-activation.ts`, `retrospective-subject.ts`, `ref_node_path`, `ref_node_crypto`, `security.ts`, `TicketJob`, `restart-writer.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `enrollment-gate.ts`, `blocker-followups.ts`, `features/commands.ts`, `metadata-context.ts`, `checkedProjectKey`, `scheduled-captures.ts`, `worker-runtime.ts`, `Ticket`, `ref_zod`, `Execute`, `it-specialist.ts`, `retire-backlogged.ts`, `verify-retirement.ts`, `pr-observation-graphql.ts`, `jiraBinding`, `wiki-observation.ts`, `marker-correction.ts`, `knowledge/routes.ts`, `local-config.ts`, `writer-admission.ts`, `run.ts`, `display-slack.ts`, `office-lessons.ts`, `process.ts`, `unsent-time.ts`, `vendor-readback-action.ts`, `source-review-boundary.ts`, `agents.ts`, `promotion-pr.ts`, `draft-retry.ts`, `admit-improvement.ts`, `covered-alert/observe.ts`, `state-parts.ts`, `ticket-evidence.ts`, `draft-provenance.ts`, `hours-history.ts`, `MaintenanceRun`, `continue-access-only-plan.ts`, `turn.ts`, `weekly-rollup.ts`, `jira-azure/issue-publication.ts`, `session-bridge.ts`, `controller-runtime.ts`, `indeterminate`, `admit.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `original-git.ts`, `workflow-log/capture.ts`, `publish-pr.ts`, `readBoundedNoFollowSync`, `jira-time.ts`, `stale-base-update.ts`, `retired-completion.ts`, `remove-candidate.ts`, `resume-control.ts`, `coordination.ts`, `routing.cjs`, `time-scope.ts`, `evidence-artifacts.ts`, `initiative/candidate.ts`, `.transaction`, `github-delivery.ts`, `authorization.ts`, `daily-cto.ts`, `.emit`, `Offices`, `github-readiness.ts`, `source-comparison-packet.ts`, `learningDigest`, `unsettledEffects`, `store.ts`, `interrupted-work-recovery.ts`, `jira-attempts.ts`, `tracking-issue.ts`, `workKey`, `maintenance/maintenance.ts`, `record-push.ts`, `release-unpark.ts`, `judge-resumes.ts`, `knowledge.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04488078541374474 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `currentAssignment`, `base-preflight-read.ts`, `publish-pr.ts`, `StageResult`, `GitHubDelivery`, `queue-repairs.ts`, `original-git.ts`, `resume-arrivals.ts`, `workflow-log/capture.ts`, `run-retrospective.ts`, `outbox.ts`, `OfficeSnapshot`, `stale-base-update.ts`, `delivery-retry.ts`, `remove-candidate.ts`, `ticket-stage-runner.ts`, `coordination.ts`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `acceptStageResult`, `initiative/candidate.ts`, `github-delivery.ts`, `authorization.ts`, `trial-pr-edit.ts`, `daily-cto.ts`, `App.tsx`, `shared.ts`, `github-readiness.ts`, `owner-merged-stopped.ts`, `.getEffect`, `retrospective-subject.ts`, `ref_node_path`, `merge-scanner-retry.ts`, `OfficeSnapshot`, `restart-writer.ts`, `interrupted-work-recovery.ts`, `observe-github-merges.ts`, `stopped-record.ts`, `tracking-issue.ts`, `enrollment-gate.ts`, `workKey`, `metadata-context.ts`, `scheduled-captures.ts`, `worker-runtime.ts`, `recovery-read-scope.ts`, `failed-invocation.ts`, `it-specialist.ts`, `retire-backlogged.ts`, `verify-retirement.ts`, `record-push.ts`, `officeTime`, `wiki-observation.ts`, `marker-correction.ts`, `release-unpark.ts`, `writer-admission.ts`, `call-scope.ts`, `draft-retry.ts`, `covered-alert/observe.ts`, `draft-provenance.ts`, `MaintenanceRun`, `scan.ts`, `Store`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.0377071034088745 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `metadata-context.ts` to `currentAssignment`, `base-preflight-read.ts`, `publish-pr.ts`, `StageResult`, `GitHubDelivery`, `queue-repairs.ts`, `continue-ownership-read.ts`, `quota-writer-attribution.ts`, `outbox.ts`, `stale-base-update.ts`, `ticket-key.ts`, `metadata-recheck-cards.ts`, `acceptStageResult`, `initiative/candidate.ts`, `accessibility-sources.ts`, `source-review-evidence.ts`, `github-delivery.ts`, `authorization.ts`, `trial-pr-edit.ts`, `.emit`, `sanitize`, `github-readiness.ts`, `.getEffect`, `ref_node_path`, `TicketJob`, `restart-writer.ts`, `unsettledEffects`, `store.ts`, `workflow-audit/audit.ts`, `tracking-issue.ts`, `workKey`, `scheduled-captures.ts`, `release-marker-policy.ts`, `worker-runtime.ts`, `failed-native-files.ts`, `ref_zod`, `verify-retirement.ts`, `maintenance/maintenance.ts`, `record-push.ts`, `wiki-observation.ts`, `marker-correction.ts`, `release-unpark.ts`, `knowledge.ts`, `office-lessons.ts`, `vendor-readback-action.ts`, `covered-alert/observe.ts`, `draft-provenance.ts`, `Store`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `StageResult` be split into smaller, more focused modules?**
  _Cohesion score 0.04721362229102167 - nodes in this community are weakly interconnected._
- **Should `GitHubDelivery` be split into smaller, more focused modules?**
  _Cohesion score 0.05491268672417421 - nodes in this community are weakly interconnected._