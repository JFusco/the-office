# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 1998 files · ~906,316 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 10987 nodes · 52059 edges · 223 communities (213 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e60fcf7a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- read-only-stop.ts
- Store
- retry-entry.ts
- continue-ownership-read.ts
- technical-review/assignment.ts
- http/commands.ts
- delivery-repairs.ts
- index.tsx
- resume-arrivals.ts
- OfficeSnapshot
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- OfficeProject
- delivery-retry.ts
- ticket-stage-runner.ts
- Role
- intent.ts
- metadata-recheck-cards.ts
- jiraBinding
- Button
- handsOff
- lesson-selection.ts
- incidents/routes.ts
- ref_node_fs
- github/issue-publication.ts
- source-review-evidence.ts
- deployed-fixes.ts
- .save
- App.tsx
- trial-comment.ts
- provider-observation.ts
- display-check.ts
- deploy-command.ts
- review-dependencies.ts
- assignment-poll.ts
- conversations/conversations.ts
- change-scope.ts
- conversations/conversations.ts
- TicketJob
- source-scan-archive.ts
- route-activation.ts
- retrospective-subject.ts
- digest
- .emit
- index.ts
- MapView.tsx
- identity-runtime.ts
- shared.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- scheduled-captures.ts
- blocker-followups.ts
- config.ts
- metadata-context.ts
- checkedProjectKey
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- recovery-read-scope.ts
- .getEffect
- reconcileGitHubWrite
- history-budget.ts
- it-specialist.ts
- jira-stage.ts
- snapshot-stores.ts
- process.ts
- pr-observation-graphql.ts
- jira-azure/issue-publication.ts
- cx
- store/effects.ts
- archive-plan.cjs
- marker-correction.ts
- knowledge/routes.ts
- local-config.ts
- quota/assignment.ts
- cms-handoff/selection.ts
- preferences-store.ts
- investigations/ledger.ts
- ITDeskBlockers.tsx
- observed.ts
- close-office-improvement.ts
- unsent-time.ts
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- projects.ts
- features/workflow.ts
- TelemetryPanel.tsx
- coordination.ts
- ref_node_fs
- agents.ts
- call-scope.ts
- promotion-pr.ts
- outbox.ts
- admit-improvement.ts
- HistoryRefusal
- accessibility-sources.ts
- scan.ts
- ticket-evidence.ts
- draft-provenance.ts
- hours-history.ts
- vendor-readback-action.ts
- Ticket
- repair.ts
- turn.ts
- source-scan-archive.ts
- credential-spans.ts
- weekly-rollup.ts
- original-evidence.ts
- session-bridge.ts
- controller-runtime.ts
- write-boundary.ts
- indeterminate
- admit.ts
- scheduler.ts
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- publish-refresh.cjs
- QuestionStepper.tsx
- merge-wiki-sync.cjs
- inspect.ts
- github-proof.ts
- DeploymentFence
- original-git.ts
- transport.ts
- dependency-bots/adopt.ts
- owned-artifact.ts
- telemetry/report.ts
- jira-time.ts
- trial-pr-edit.ts
- service-health.ts
- quota-writer-attribution.ts
- cost-ledger.ts
- stale-base-update.ts
- session-context-client.ts
- ref_zod
- migrations.ts
- move-aside.ts
- offices.ts
- coordination-pump.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- pnpm-age-violation.ts
- poll-timings.ts
- initiative/candidate.ts
- features.ts
- goal-reviews.ts
- GitHubDelivery
- recorded-gh-command.ts
- authorization.ts
- cto-collector.ts
- plans.cjs
- notifications.ts
- daily-cto.ts
- work.ts
- OrgChart.tsx
- Offices
- request.ts
- DailyCTOReport
- packed-consumer-pnpm.ts
- session-scope.ts
- common.cjs
- windowFor
- write-credential-scope.ts
- validTicket
- lifecycle/contract.ts
- InFlightOperations
- failed-native-archive.ts
- control-store.ts
- interrupted-work-recovery.ts
- ControlStore
- ref_node_child_process
- workflow-audit/audit.ts
- time-readback.ts
- covered-alert/observe.ts
- retired-links.cjs
- evidence-text.ts
- discovery-recovery.ts
- recovery-ledger.ts
- OfficeConfigView.tsx
- lesson-issue-ready.ts
- publisher-wait.ts
- release-marker-policy.ts
- restoreInPlace
- failed-native-files.ts
- run-accounting.ts
- history-archive.ts
- intake-owner.ts
- alert-scan-health.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- SessionBridge
- record-push.ts
- QuestionNotifications
- retired-links.cjs
- leadership.ts
- action-maintenance.ts
- highestStableAtLeast
- judge-resumes.ts
- knowledge.ts
- sanitize
- validate_pr_body.cjs
- claude-session-inventory.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- compare-handoffs.ts
- session-snapshot-cleanup.ts
- GitHubOperations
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
5. `command()` - 216 edges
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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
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
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (223 total, 10 thin omitted)

### Community 0 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run (+25 more)

### Community 1 - "Store"
Cohesion: 0.03
Nodes (225): ConversationRetry, BasePreflightBoardRetry, currentBoundWorker(), draftStoppedByInvestigation(), isInvestigationClaim(), DraftAdmission, ref(), unsettledFor() (+217 more)

### Community 2 - "retry-entry.ts"
Cohesion: 0.07
Nodes (54): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+46 more)

### Community 3 - "continue-ownership-read.ts"
Cohesion: 0.16
Nodes (19): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadHistory(), ownershipReadSource() (+11 more)

### Community 4 - "technical-review/assignment.ts"
Cohesion: 0.05
Nodes (92): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), pendingQuotaBaseRecovery(), reviewedImplementer(), scratchInstructions() (+84 more)

### Community 5 - "http/commands.ts"
Cohesion: 0.07
Nodes (50): configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), requeueWaitedImplement(), decideImplementation(), Accepted, acceptRetrospective() (+42 more)

### Community 6 - "delivery-repairs.ts"
Cohesion: 0.06
Nodes (50): CheckoutMismatch, checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+42 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (88): lessonDecisionState(), OutboxLessonDecision(), BrainSuggestions(), save(), Page, ratings, lessonIssueFeedback(), LessonShape() (+80 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (72): currentOutbox(), releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), displayBySubject(), assessResumes(), Standing (+64 more)

### Community 9 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (49): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS (+41 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (110): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), grant, harperGrant(), harperProfile(), profiles (+102 more)

### Community 11 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (117): jiraQueueProgress(), packageAgeDetail(), withoutPackageAgeDetail(), clockOptions, day, Instant, milliseconds, minutes (+109 more)

### Community 13 - "OfficeProject"
Cohesion: 0.08
Nodes (42): IntakeView, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+34 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (48): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+40 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (72): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+64 more)

### Community 16 - "Role"
Cohesion: 0.12
Nodes (39): directions, meetingBrief(), changeTeam(), id, patch, revision, text, contradictedAssignments() (+31 more)

### Community 17 - "intent.ts"
Cohesion: 0.12
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark(), finishMetadataPark() (+68 more)

### Community 19 - "jiraBinding"
Cohesion: 0.15
Nodes (27): deliveryIntakeBlocker(), featureGate(), DeliveryPreflight, deliveryPreflight(), sameBinding(), noQuotaHold, checkMail(), drainMail() (+19 more)

### Community 20 - "Button"
Cohesion: 0.06
Nodes (68): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), authors, FeatureConversation(), ApprovalPreview() (+60 more)

### Community 21 - "handsOff"
Cohesion: 0.09
Nodes (68): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+60 more)

### Community 22 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (62): knowledgeActivity(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote() (+54 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (47): planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+39 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+49 more)

### Community 25 - "github/issue-publication.ts"
Cohesion: 0.08
Nodes (39): GitHubFeaturePublisher, PublicationReceipt, changeDigest(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+31 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (68): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+60 more)

### Community 27 - "deployed-fixes.ts"
Cohesion: 0.10
Nodes (33): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+25 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (57): assignableUsers(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+49 more)

### Community 29 - "App.tsx"
Cohesion: 0.05
Nodes (70): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+62 more)

### Community 30 - "trial-comment.ts"
Cohesion: 0.08
Nodes (58): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+50 more)

### Community 31 - "provider-observation.ts"
Cohesion: 0.12
Nodes (26): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+18 more)

### Community 32 - "display-check.ts"
Cohesion: 0.06
Nodes (60): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+52 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.09
Nodes (43): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), report(), status(), unfinishedDeployments(), Commit (+35 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (66): assessmentSubject(), privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+58 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (64): cleanupDue(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), defaultPickupStatus(), adoptDependabot() (+56 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (35): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+27 more)

### Community 37 - "change-scope.ts"
Cohesion: 0.10
Nodes (36): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+28 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (62): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 39 - "TicketJob"
Cohesion: 0.03
Nodes (230): resumeBasePreflightBoard(), recheckBasePreflight(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+222 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (66): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+58 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (51): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+43 more)

### Community 43 - "digest"
Cohesion: 0.02
Nodes (300): readBoundRecovery(), readBoundResult(), inspect(), recoverCompletedQuota(), cleanupDeliveryScratch(), accountQuotaWait(), verifyQuotaWriterReview(), checkAdoption() (+292 more)

### Community 44 - ".emit"
Cohesion: 0.07
Nodes (34): reconcileConversation(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha (+26 more)

### Community 45 - "index.ts"
Cohesion: 0.05
Nodes (62): followupAction(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+54 more)

### Community 46 - "MapView.tsx"
Cohesion: 0.05
Nodes (65): committedKnowledgeMap(), focusedPage(), byAssignment(), knowledgeMap(), KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose (+57 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+18 more)

### Community 48 - "shared.ts"
Cohesion: 0.03
Nodes (159): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+151 more)

### Community 49 - "deploy.ts"
Cohesion: 0.07
Nodes (65): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+57 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.04
Nodes (88): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+80 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (55): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+47 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (41): createFeature(), assertEnrollable(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+33 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+51 more)

### Community 57 - "config.ts"
Cohesion: 0.09
Nodes (68): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), currentApproval(), predecessorComplete(), automaticIntakeWait(), planningContext() (+60 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.04
Nodes (154): retryRead(), runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+146 more)

### Community 59 - "checkedProjectKey"
Cohesion: 0.09
Nodes (50): writerRefused(), writerSuccessor(), proposalIssue(), assessLessonGap(), assessment, sentence, attemptedFiling(), checkExistingWork() (+42 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (52): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), gateRegisteredDelivery(), deliverySlot(), closeoutRequestResolved() (+44 more)

### Community 61 - "incidents.ts"
Cohesion: 0.09
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), fingerprint() (+39 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (57): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), prepareExposure(), assertBriefingScope(), taskBriefing(), clearUnblockBrief() (+49 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 64 - ".getEffect"
Cohesion: 0.08
Nodes (38): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+30 more)

### Community 65 - "reconcileGitHubWrite"
Cohesion: 0.10
Nodes (41): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor() (+33 more)

### Community 66 - "history-budget.ts"
Cohesion: 0.11
Nodes (18): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+10 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.26
Nodes (11): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), delays, recoverAttempt() (+3 more)

### Community 68 - "jira-stage.ts"
Cohesion: 0.05
Nodes (65): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+57 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 70 - "process.ts"
Cohesion: 0.09
Nodes (20): [id, job, ...extra], project, Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree() (+12 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+46 more)

### Community 72 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (14): JiraFeaturePublisher, FeatureError, intakeJql(), Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher (+6 more)

### Community 73 - "cx"
Cohesion: 0.06
Nodes (109): officeDate(), FeatureList(), reportHistory(), ServiceHealthPanel(), labels, ServiceHealthRow(), Evidence(), LessonCard() (+101 more)

### Community 74 - "store/effects.ts"
Cohesion: 0.10
Nodes (35): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+27 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.08
Nodes (65): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+57 more)

### Community 77 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (22): initiativeRoute(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode (+14 more)

### Community 78 - "local-config.ts"
Cohesion: 0.08
Nodes (43): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+35 more)

### Community 79 - "quota/assignment.ts"
Cohesion: 0.11
Nodes (22): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+14 more)

### Community 80 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 81 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (60): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationEvidence() (+52 more)

### Community 83 - "ITDeskBlockers.tsx"
Cohesion: 0.13
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), itRecoveryRequest(), archiveOldReports(), deskBlockerSummary() (+15 more)

### Community 84 - "observed.ts"
Cohesion: 0.06
Nodes (73): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), lessonInProject(), Assignment (+65 more)

### Community 85 - "close-office-improvement.ts"
Cohesion: 0.19
Nodes (18): displayDescendant(), inHistoryOf(), regression(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+10 more)

### Community 86 - "unsent-time.ts"
Cohesion: 0.17
Nodes (15): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), readBackTime() (+7 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (41): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+33 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 89 - "projects.ts"
Cohesion: 0.09
Nodes (38): intakeLocation(), azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DATA, LEGACY_JIRA_CONNECTION (+30 more)

### Community 90 - "features/workflow.ts"
Cohesion: 0.14
Nodes (12): approveFeature(), featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), reserveIdentity() (+4 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (36): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+28 more)

### Community 92 - "coordination.ts"
Cohesion: 0.06
Nodes (22): savePickup(), completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy, validateNativeContinuation() (+14 more)

### Community 93 - "ref_node_fs"
Cohesion: 0.08
Nodes (50): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease() (+42 more)

### Community 94 - "agents.ts"
Cohesion: 0.04
Nodes (60): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, canFileGithubIssue(), implementationWorkerContext() (+52 more)

### Community 95 - "call-scope.ts"
Cohesion: 0.04
Nodes (73): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+65 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 97 - "outbox.ts"
Cohesion: 0.09
Nodes (34): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+26 more)

### Community 98 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (30): admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), checkExistingWork(), completedRepairCoverage(), ExistingWork (+22 more)

### Community 99 - "HistoryRefusal"
Cohesion: 0.10
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+37 more)

### Community 100 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (38): disqualifiedPlacements, initialBacklogStatus(), readRepo(), boardStatusIdentity(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+30 more)

### Community 101 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 102 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 103 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+14 more)

### Community 105 - "vendor-readback-action.ts"
Cohesion: 0.13
Nodes (25): vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS (+17 more)

### Community 106 - "Ticket"
Cohesion: 0.14
Nodes (17): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, unpack(), Document, document(), isAccessOnlyPlan() (+9 more)

### Community 107 - "repair.ts"
Cohesion: 0.07
Nodes (63): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+55 more)

### Community 108 - "turn.ts"
Cohesion: 0.17
Nodes (25): gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution, contributionFor(), finish() (+17 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 111 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (37): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retired(), retrospectivePrompt() (+29 more)

### Community 112 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (20): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+12 more)

### Community 115 - "write-boundary.ts"
Cohesion: 0.10
Nodes (33): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+25 more)

### Community 116 - "indeterminate"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 117 - "admit.ts"
Cohesion: 0.15
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+21 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (48): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES (+40 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (30): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+22 more)

### Community 121 - "process.ts"
Cohesion: 0.10
Nodes (25): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+17 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+16 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (28): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+20 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 126 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 127 - "github-proof.ts"
Cohesion: 0.11
Nodes (17): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+9 more)

### Community 128 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 129 - "original-git.ts"
Cohesion: 0.16
Nodes (31): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+23 more)

### Community 130 - "transport.ts"
Cohesion: 0.10
Nodes (26): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, captureWorkflowLog(), writerGap(), config() (+18 more)

### Community 131 - "dependency-bots/adopt.ts"
Cohesion: 0.07
Nodes (54): readBackOrThrow(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publicationClosingQuery (+46 more)

### Community 132 - "owned-artifact.ts"
Cohesion: 0.19
Nodes (17): BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category, enabled() (+9 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 135 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (37): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+29 more)

### Community 136 - "service-health.ts"
Cohesion: 0.09
Nodes (27): ITSpecialist, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+19 more)

### Community 137 - "quota-writer-attribution.ts"
Cohesion: 0.20
Nodes (15): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+7 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "stale-base-update.ts"
Cohesion: 0.08
Nodes (58): assertQuotaEffectsSettled(), inspectionOverrides(), namedRepairIds(), requireDeliveryAuthority(), completedBaseRequestClaim(), readStaleCandidate(), resumeStaleBaseUpdate(), salvageRef() (+50 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "ref_zod"
Cohesion: 0.09
Nodes (28): CheckpointEligibility, commit, comparison, sha, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion() (+20 more)

### Community 142 - "migrations.ts"
Cohesion: 0.14
Nodes (13): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, CONSOLIDATED, CONSOLIDATED_AT, seedProjectLessons(), SEEDS, seedOfficeLessons() (+5 more)

### Community 143 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 144 - "offices.ts"
Cohesion: 0.07
Nodes (39): deliveryRetryDecisions(), WriterEvidence, sourceVersions(), invalidateDismissals(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+31 more)

### Community 145 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (47): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+39 more)

### Community 146 - "routing.cjs"
Cohesion: 0.06
Nodes (14): ResumeProject, Engine, PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap() (+6 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 150 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "initiative/candidate.ts"
Cohesion: 0.28
Nodes (13): checkEmployeeTarget(), permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), narrowScope() (+5 more)

### Community 153 - "features.ts"
Cohesion: 0.07
Nodes (58): mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot() (+50 more)

### Community 154 - "goal-reviews.ts"
Cohesion: 0.21
Nodes (15): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+7 more)

### Community 155 - "GitHubDelivery"
Cohesion: 0.03
Nodes (135): assessDeliveryEligibility(), deliveryHumanHeld(), assertMayMutate(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable() (+127 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "authorization.ts"
Cohesion: 0.29
Nodes (13): employeeTargetChanged, hasSource(), initiativePolicy, proposalDigest(), readEmployeeTarget(), advanceProposal(), mergedCandidate(), assessed() (+5 more)

### Community 158 - "cto-collector.ts"
Cohesion: 0.21
Nodes (17): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+9 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "notifications.ts"
Cohesion: 0.05
Nodes (53): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+45 more)

### Community 161 - "daily-cto.ts"
Cohesion: 0.19
Nodes (10): EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, SeenReports (+2 more)

### Community 162 - "work.ts"
Cohesion: 0.07
Nodes (40): retryableMarkerStop(), isOpen(), admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress() (+32 more)

### Community 163 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (31): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+23 more)

### Community 165 - "request.ts"
Cohesion: 0.09
Nodes (55): NOT_LANDED_SETTLE_MS, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase() (+47 more)

### Community 166 - "DailyCTOReport"
Cohesion: 0.31
Nodes (5): DailyCTO, dailyGoalCoverage(), repeats(), DailyCTOReport, DailyCTOResult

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
Cohesion: 0.23
Nodes (14): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+6 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 175 - "failed-native-archive.ts"
Cohesion: 0.24
Nodes (12): checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive() (+4 more)

### Community 176 - "control-store.ts"
Cohesion: 0.07
Nodes (30): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry (+22 more)

### Community 177 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 178 - "ControlStore"
Cohesion: 0.22
Nodes (3): Briefing, saveReviewBriefing(), ControlStore

### Community 179 - "ref_node_child_process"
Cohesion: 0.15
Nodes (13): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+5 more)

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 181 - "time-readback.ts"
Cohesion: 0.13
Nodes (22): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+14 more)

### Community 182 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (54): assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), landedFix() (+46 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 185 - "discovery-recovery.ts"
Cohesion: 0.27
Nodes (10): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+2 more)

### Community 186 - "recovery-ledger.ts"
Cohesion: 0.29
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 187 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 188 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 189 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 193 - "run-accounting.ts"
Cohesion: 0.05
Nodes (60): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+52 more)

### Community 194 - "history-archive.ts"
Cohesion: 0.36
Nodes (7): RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 195 - "intake-owner.ts"
Cohesion: 0.38
Nodes (8): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), maintenanceSuperseded()

### Community 196 - "alert-scan-health.ts"
Cohesion: 0.32
Nodes (7): alertScanHealth(), Attempt, History, observations, Phase, alertScanWindow(), AlertCounts

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (52): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+44 more)

### Community 200 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "leadership.ts"
Cohesion: 0.29
Nodes (5): DailyCTOBriefing, DailyCTOSummary, GoalEvidenceRequest, GoalProgress, GoalStatus

### Community 204 - "action-maintenance.ts"
Cohesion: 0.60
Nodes (3): ActionFact, harperReviewed(), maintenanceAction()

### Community 205 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 206 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (51): eventId(), FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed() (+43 more)

### Community 207 - "knowledge.ts"
Cohesion: 0.07
Nodes (46): read(), LessonBrainAudit, LessonBrainOverlap, LessonSelection, AssignmentLookups, assignmentLookups, Binding, lookupInstructions() (+38 more)

### Community 210 - "sanitize"
Cohesion: 0.14
Nodes (18): descriptorEnd(), validExtraFields(), workflowZipEntries(), workflowLogExcerpts(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL (+10 more)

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

### Community 217 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 228 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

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

- **Why does `Store` connect `Store` to `read-only-stop.ts`, `retry-entry.ts`, `continue-ownership-read.ts`, `technical-review/assignment.ts`, `http/commands.ts`, `delivery-repairs.ts`, `resume-arrivals.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `it-request.ts`, `OfficeProject`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `Role`, `intent.ts`, `metadata-recheck-cards.ts`, `jiraBinding`, `handsOff`, `lesson-selection.ts`, `incidents/routes.ts`, `github/issue-publication.ts`, `source-review-evidence.ts`, `deployed-fixes.ts`, `.save`, `trial-comment.ts`, `provider-observation.ts`, `display-check.ts`, `review-dependencies.ts`, `assignment-poll.ts`, `conversations/conversations.ts`, `TicketJob`, `route-activation.ts`, `retrospective-subject.ts`, `digest`, `.emit`, `index.ts`, `identity-runtime.ts`, `shared.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `config.ts`, `metadata-context.ts`, `checkedProjectKey`, `scheduled-captures.ts`, `worker-runtime.ts`, `.getEffect`, `reconcileGitHubWrite`, `history-budget.ts`, `it-specialist.ts`, `jira-stage.ts`, `process.ts`, `pr-observation-graphql.ts`, `jira-azure/issue-publication.ts`, `store/effects.ts`, `marker-correction.ts`, `knowledge/routes.ts`, `local-config.ts`, `quota/assignment.ts`, `investigations/ledger.ts`, `ITDeskBlockers.tsx`, `observed.ts`, `close-office-improvement.ts`, `unsent-time.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `features/workflow.ts`, `coordination.ts`, `agents.ts`, `call-scope.ts`, `promotion-pr.ts`, `outbox.ts`, `admit-improvement.ts`, `HistoryRefusal`, `accessibility-sources.ts`, `ticket-evidence.ts`, `draft-provenance.ts`, `hours-history.ts`, `vendor-readback-action.ts`, `Ticket`, `turn.ts`, `weekly-rollup.ts`, `original-evidence.ts`, `session-bridge.ts`, `controller-runtime.ts`, `write-boundary.ts`, `indeterminate`, `admit.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `inspect.ts`, `original-git.ts`, `dependency-bots/adopt.ts`, `owned-artifact.ts`, `jira-time.ts`, `trial-pr-edit.ts`, `stale-base-update.ts`, `ref_zod`, `migrations.ts`, `offices.ts`, `coordination-pump.ts`, `routing.cjs`, `time-scope.ts`, `initiative/candidate.ts`, `features.ts`, `goal-reviews.ts`, `GitHubDelivery`, `authorization.ts`, `notifications.ts`, `work.ts`, `request.ts`, `write-credential-scope.ts`, `failed-native-archive.ts`, `control-store.ts`, `interrupted-work-recovery.ts`, `time-readback.ts`, `covered-alert/observe.ts`, `discovery-recovery.ts`, `recovery-ledger.ts`, `lesson-issue-ready.ts`, `run-accounting.ts`, `intake-owner.ts`, `alert-scan-health.ts`, `maintenance/maintenance.ts`, `SessionBridge`, `record-push.ts`, `QuestionNotifications`, `judge-resumes.ts`, `knowledge.ts`, `GitHubOperations`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `read-only-stop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09986504723346828 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `Store`, `retry-entry.ts`, `dependency-bots/adopt.ts`, `technical-review/assignment.ts`, `original-git.ts`, `delivery-repairs.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `stale-base-update.ts`, `OfficeSnapshot`, `ref_zod`, `delivery-retry.ts`, `migrations.ts`, `ticket-stage-runner.ts`, `coordination-pump.ts`, `metadata-recheck-cards.ts`, `offices.ts`, `Button`, `handsOff`, `initiative/candidate.ts`, `GitHubDelivery`, `authorization.ts`, `trial-comment.ts`, `cto-collector.ts`, `assignment-poll.ts`, `request.ts`, `retrospective-subject.ts`, `digest`, `shared.ts`, `interrupted-work-recovery.ts`, `observe-github-merges.ts`, `stopped-record.ts`, `covered-alert/observe.ts`, `discovery-recovery.ts`, `metadata-context.ts`, `config.ts`, `scheduled-captures.ts`, `recovery-read-scope.ts`, `it-specialist.ts`, `record-push.ts`, `cx`, `marker-correction.ts`, `agents.ts`, `call-scope.ts`, `outbox.ts`, `HistoryRefusal`, `scan.ts`, `draft-provenance.ts`, `original-evidence.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `inspect.ts`, `github-proof.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.026590693257359924 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `Store`, `retry-entry.ts`, `continue-ownership-read.ts`, `technical-review/assignment.ts`, `http/commands.ts`, `delivery-repairs.ts`, `trial-pr-edit.ts`, `quota-writer-attribution.ts`, `stale-base-update.ts`, `intent.ts`, `metadata-recheck-cards.ts`, `initiative/candidate.ts`, `source-review-evidence.ts`, `GitHubDelivery`, `authorization.ts`, `review-dependencies.ts`, `TicketJob`, `failed-native-archive.ts`, `shared.ts`, `cms-handoff/capture.ts`, `workflow-audit/audit.ts`, `covered-alert/observe.ts`, `metadata-context.ts`, `scheduled-captures.ts`, `release-marker-policy.ts`, `worker-runtime.ts`, `failed-native-files.ts`, `maintenance/maintenance.ts`, `record-push.ts`, `store/effects.ts`, `marker-correction.ts`, `knowledge.ts`, `observed.ts`, `pre-tool-vendor-readback.ts`, `outbox.ts`, `draft-provenance.ts`, `vendor-readback-action.ts`, `original-evidence.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `retry-entry.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07237871674491393 - nodes in this community are weakly interconnected._
- **Should `technical-review/assignment.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.045007833641931345 - nodes in this community are weakly interconnected._