# Graph Report - the-office  (2026-12-27)

## Corpus Check
- 2004 files · ~909,482 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11024 nodes · 52241 edges · 229 communities (220 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e92e4e93`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Ticket
- currentAssignment
- post-conflict-preparation.ts
- .activeClaims
- decide-review.ts
- workKey
- delivery-repairs.ts
- index.tsx
- resume-arrivals.ts
- Outbox.tsx
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- sanitizeObject
- delivery-retry.ts
- ticket-stage-runner.ts
- authorization.ts
- identity-runtime.ts
- metadata-recheck-cards.ts
- jiraBinding
- MapView.tsx
- handsOff
- lesson-selection.ts
- board-preflight.ts
- ref_node_fs
- EffectIntent
- source-review-evidence.ts
- incidents/routes.ts
- .save
- App.tsx
- sanitize
- provider-observation.ts
- display-check.ts
- deploy-command.ts
- review-dependencies.ts
- assignment-poll.ts
- conversations/conversations.ts
- qa/assignment.ts
- conversations/conversations.ts
- statusField
- source-scan-archive.ts
- route-activation.ts
- retrospective-subject.ts
- artifact
- packed-consumer-pnpm.ts
- index.ts
- metadata-admission.ts
- TicketJob
- shared.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- scheduled-captures.ts
- blocker-followups.ts
- goal-reporting.ts
- publish-metadata.ts
- file-lesson-issue.ts
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- recovery-read-scope.ts
- OfficeProject
- cms-source-coverage-view.ts
- projects.ts
- it-specialist.ts
- link-draft-issue.ts
- snapshot-stores.ts
- verify-retirement.ts
- pr-observation-graphql.ts
- jira-azure/issue-publication.ts
- officeTime
- wiki-check.ts
- archive-plan.cjs
- marker-correction.ts
- admit-repair-waits.ts
- auto-adopt.ts
- goal-reviews.ts
- cms-handoff/selection.ts
- preferences-store.ts
- run.ts
- OfficeSnapshot
- offices.ts
- deployed-fixes.ts
- time-ledger.ts
- WorkTime
- source-review-boundary.ts
- local-config.ts
- rate-limit-samples.ts
- timing/timing.ts
- handoff-admission.ts
- deploy-plan.ts
- agents.ts
- call-scope.ts
- promotion-pr.ts
- plan-handoff.ts
- admit-improvement.ts
- covered-alert/observe.ts
- useLiveTiming.ts
- state-parts.ts
- scan.ts
- ref_node_path
- hours-history.ts
- outbox.ts
- repair.ts
- delivery.ts
- Engine
- source-scan-archive.ts
- credential-spans.ts
- weekly-rollup.ts
- QuestionStepper.tsx
- session-bridge.ts
- release-marker-stop.ts
- RecoveryReadEvidence
- indeterminate
- admit.ts
- scheduler.ts
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- ref_node_child_process
- pr-observation-shape.ts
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
- track-alerts.ts
- service-health.ts
- ref_node_util
- cost-ledger.ts
- digest
- session-context-client.ts
- ref_zod
- accessibility-sources.ts
- move-aside.ts
- redactEvidence
- coordination.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- evidence-digest.ts
- poll-timings.ts
- github-calls.ts
- process.ts
- bare-value.ts
- github-delivery.ts
- recorded-gh-command.ts
- metadata-context.ts
- daily-cto.ts
- plans.cjs
- notifications.ts
- proof-comment.ts
- work.ts
- Role
- Offices
- request.ts
- store/effects.ts
- source-comparison-packet.ts
- session-scope.ts
- pr-metadata.ts
- assignment-prompt.ts
- .getEffect
- validTicket
- command
- learningDigest
- failed-native-archive.ts
- clock.ts
- replay.ts
- session-coverage.ts
- vendor-handoff.ts
- workflow-audit/audit.ts
- jira-attempts.ts
- project-graphql.ts
- retired-links.cjs
- reuse-quality.mjs
- .emit
- indeterminate
- transport.ts
- pnpm-age-violation.ts
- projectPolicy
- release-marker-policy.ts
- delivery-ownership.ts
- ownedPath
- run-accounting.ts
- lessons-view.ts
- launch-profile.ts
- JiraWorklogTransport
- reuse-quality.mjs
- maintenance/maintenance.ts
- action-facts.ts
- record-push.ts
- dependabot-tracker-timeline.ts
- retired-links.cjs
- InspectorContent.tsx
- security.ts
- dates.cjs
- judge-resumes.ts
- knowledge.ts
- checkpoint-retry.ts
- windowFor
- connectWith
- validate_pr_body.cjs
- claude-session-inventory.ts
- unpublished-candidate.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- correction-checks.ts
- session-inventory-worker.ts
- SessionBridge
- incident-command.ts
- open-issue-list.ts
- restoreInPlace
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
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (229 total, 9 thin omitted)

### Community 0 - "Ticket"
Cohesion: 0.03
Nodes (102): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackVerifyPrompt(), PICKUP_CHAT (+94 more)

### Community 1 - "currentAssignment"
Cohesion: 0.05
Nodes (73): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), read(), withoutReviewAdvisories(), draftNoteIds(), Job (+65 more)

### Community 2 - "post-conflict-preparation.ts"
Cohesion: 0.06
Nodes (82): closeoutCheckpoint(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, closeoutRequestResolved(), completedClaim(), coreCloseoutNative(), verifiedCloseoutCleanupRequest(), continuationNativeReview() (+74 more)

### Community 3 - ".activeClaims"
Cohesion: 0.07
Nodes (47): cleanupDeliveryScratch(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+39 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (115): reviewedImplementer(), assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes() (+107 more)

### Community 5 - "workKey"
Cohesion: 0.05
Nodes (76): draftStoppedByInvestigation(), isInvestigationClaim(), initialBacklog(), initialManualStart(), ProjectProgress, recordCandidateCleanup(), interruptedRemoval(), CandidateRemoval (+68 more)

### Community 6 - "delivery-repairs.ts"
Cohesion: 0.13
Nodes (28): readQuotaCandidate(), quotaLinkedPR(), identity, input, publishedConflict(), removeAdoptedClone(), verifyOwnedIssueStatus(), Pull (+20 more)

### Community 7 - "index.tsx"
Cohesion: 0.07
Nodes (71): lessonDecisionState(), OutboxLessonDecision(), authors, BrainSuggestions(), save(), Page, ratings, lessonIssueFeedback() (+63 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (78): canonical(), displayBySubject(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+70 more)

### Community 9 - "Outbox.tsx"
Cohesion: 0.08
Nodes (40): knowledgeOutbox(), FeatureQuestionProjection, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+32 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (102): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+94 more)

### Community 11 - "it-request.ts"
Cohesion: 0.16
Nodes (34): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+26 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (89): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress (+81 more)

### Community 13 - "sanitizeObject"
Cohesion: 0.11
Nodes (33): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+25 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (93): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+85 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (77): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+69 more)

### Community 16 - "authorization.ts"
Cohesion: 0.08
Nodes (70): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+62 more)

### Community 17 - "identity-runtime.ts"
Cohesion: 0.04
Nodes (62): harnessMergeAttempted(), mergeEffects(), officeMerge(), KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource (+54 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (98): ProjectCard, recoverSuccessorPublication(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked (+90 more)

### Community 19 - "jiraBinding"
Cohesion: 0.14
Nodes (34): deliveryIntakeBlocker(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+26 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.04
Nodes (93): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+85 more)

### Community 21 - "handsOff"
Cohesion: 0.05
Nodes (102): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+94 more)

### Community 22 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (43): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+35 more)

### Community 23 - "board-preflight.ts"
Cohesion: 0.06
Nodes (97): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+89 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, deployLockPath(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+50 more)

### Community 25 - "EffectIntent"
Cohesion: 0.08
Nodes (41): FeaturePublisher, PublicationReceipt, publishFeature(), bindingOf(), changeDigest(), Assign, Board, Content (+33 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (63): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence (+55 more)

### Community 27 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (62): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+54 more)

### Community 28 - ".save"
Cohesion: 0.08
Nodes (65): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+57 more)

### Community 29 - "App.tsx"
Cohesion: 0.03
Nodes (78): SendMessage, BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+70 more)

### Community 30 - "sanitize"
Cohesion: 0.05
Nodes (94): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, bindEditPacket() (+86 more)

### Community 31 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): correlatedBuild(), miss(), retryReadOnlyStops(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE (+18 more)

### Community 32 - "display-check.ts"
Cohesion: 0.09
Nodes (29): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+21 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.09
Nodes (50): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+42 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (68): project, [projectId, jobId, ...extra], originalWriter(), privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency (+60 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (88): currentOutbox(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+80 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (34): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+26 more)

### Community 37 - "qa/assignment.ts"
Cohesion: 0.15
Nodes (21): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+13 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (65): labels, outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask() (+57 more)

### Community 39 - "statusField"
Cohesion: 0.07
Nodes (66): recheckBasePreflight(), unchangedSinceAccepted(), hasLaneEffect(), readBackLegacyLane(), Route, Lane, laneName(), MOVABLE (+58 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (19): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, archiveBinding (+11 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.06
Nodes (74): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+66 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.05
Nodes (58): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+50 more)

### Community 43 - "artifact"
Cohesion: 0.05
Nodes (109): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+101 more)

### Community 45 - "index.ts"
Cohesion: 0.07
Nodes (38): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+30 more)

### Community 46 - "metadata-admission.ts"
Cohesion: 0.10
Nodes (46): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, Binding, Content, matchesAttestedRevision() (+38 more)

### Community 47 - "TicketJob"
Cohesion: 0.10
Nodes (40): accounting, DeliverySubject, nonDelivery, originalReads, resolveDeliveryWork(), scheduledReconciliation(), metadataParkRecheck(), Park (+32 more)

### Community 48 - "shared.ts"
Cohesion: 0.05
Nodes (91): ConversationRetry, ATTEMPT_DELAYS_MS, nextAttemptAt(), quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver() (+83 more)

### Community 49 - "deploy.ts"
Cohesion: 0.06
Nodes (75): ActiveRelease, readActiveRelease(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+67 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (66): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+58 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (55): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause() (+47 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+43 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (44): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+36 more)

### Community 57 - "goal-reporting.ts"
Cohesion: 0.11
Nodes (34): githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB (+26 more)

### Community 58 - "publish-metadata.ts"
Cohesion: 0.15
Nodes (36): CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush() (+28 more)

### Community 59 - "file-lesson-issue.ts"
Cohesion: 0.10
Nodes (30): GitHubOperations, writerRefused(), writerSuccessor(), proposalIssue(), attemptedFiling(), fileLessonIssue(), find(), verify() (+22 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (46): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved() (+38 more)

### Community 61 - "incidents.ts"
Cohesion: 0.10
Nodes (38): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+30 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (48): candidateWorkspaceEnvironment(), withHarnessWork(), suppliedInstructionsCodexArguments(), assignmentSubject(), toolActivity(), workerActivity(), boundCodexArguments(), boundCodexResult() (+40 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+34 more)

### Community 64 - "OfficeProject"
Cohesion: 0.06
Nodes (63): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+55 more)

### Community 65 - "cms-source-coverage-view.ts"
Cohesion: 0.36
Nodes (8): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), cmsSourceCoverageMode(), CmsSourceCoverageView

### Community 66 - "projects.ts"
Cohesion: 0.09
Nodes (32): alertScanHealth(), implementationContinuationRoute(), goalHistory(), LEGACY_JIRA_CONNECTION, LOCAL_BINDINGS, apiRoute(), codeGraphBlob(), exec (+24 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.09
Nodes (36): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), OwnerStepItem (+28 more)

### Community 68 - "link-draft-issue.ts"
Cohesion: 0.06
Nodes (60): CARD_STATUS_QUERY, checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+52 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 70 - "verify-retirement.ts"
Cohesion: 0.19
Nodes (18): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+10 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.12
Nodes (30): ChildRequest, headCheckRuns(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid(), prIdentity() (+22 more)

### Community 72 - "jira-azure/issue-publication.ts"
Cohesion: 0.11
Nodes (17): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), Assignment, contentSchema() (+9 more)

### Community 73 - "officeTime"
Cohesion: 0.06
Nodes (115): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+107 more)

### Community 74 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.13
Nodes (34): readSuffix(), applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), assertCorrectionCheckout(), assertMappedCheckout() (+26 more)

### Community 77 - "admit-repair-waits.ts"
Cohesion: 0.11
Nodes (22): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+14 more)

### Community 78 - "auto-adopt.ts"
Cohesion: 0.27
Nodes (9): autoAdoptable(), autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS (+1 more)

### Community 79 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (28): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+20 more)

### Community 80 - "cms-handoff/selection.ts"
Cohesion: 0.33
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 81 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 82 - "run.ts"
Cohesion: 0.11
Nodes (29): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+21 more)

### Community 83 - "OfficeSnapshot"
Cohesion: 0.17
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), FeatureWorkspaceProps, deskBlockerSummary(), DeskRecord, reason(), itAgent() (+10 more)

### Community 84 - "offices.ts"
Cohesion: 0.04
Nodes (116): commit(), positiveProviderId(), workflowComparison(), assessLessonGap(), assessment, sentence, assessments(), forLesson() (+108 more)

### Community 85 - "deployed-fixes.ts"
Cohesion: 0.08
Nodes (58): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+50 more)

### Community 86 - "time-ledger.ts"
Cohesion: 0.19
Nodes (16): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, dueReadback() (+8 more)

### Community 87 - "WorkTime"
Cohesion: 0.10
Nodes (41): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+33 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.14
Nodes (22): origin, receipt, sourceStop(), priorComparisons(), savedSourceEvidence(), accessibilitySources(), Project, assertSourceReviewCommand() (+14 more)

### Community 89 - "local-config.ts"
Cohesion: 0.07
Nodes (47): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+39 more)

### Community 90 - "rate-limit-samples.ts"
Cohesion: 0.17
Nodes (9): credentialOptions(), iso(), of(), RateLimitSamples, Reading, reading(), readRateLimitHeaders(), Sample (+1 more)

### Community 91 - "timing/timing.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+7 more)

### Community 92 - "handoff-admission.ts"
Cohesion: 0.12
Nodes (32): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+24 more)

### Community 93 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (42): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), BUILD_ENV, buildRelease() (+34 more)

### Community 94 - "agents.ts"
Cohesion: 0.04
Nodes (68): followupReadOnly(), slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, canFileGithubIssue(), implementationWorkerContext() (+60 more)

### Community 95 - "call-scope.ts"
Cohesion: 0.07
Nodes (50): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+42 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 97 - "plan-handoff.ts"
Cohesion: 0.16
Nodes (27): assertPlanIssue(), assertPlanOwner(), issueInputs(), planBinding(), planningCandidate(), planWorker(), readPlanBinding(), requireClearOwner() (+19 more)

### Community 98 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (54): initiativePolicy, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+46 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (68): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+60 more)

### Community 100 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 101 - "state-parts.ts"
Cohesion: 0.08
Nodes (28): snapshot(), snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+20 more)

### Community 102 - "scan.ts"
Cohesion: 0.12
Nodes (27): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+19 more)

### Community 103 - "ref_node_path"
Cohesion: 0.04
Nodes (82): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), Execute (+74 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.17
Nodes (21): Finding, spentHours(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers() (+13 more)

### Community 105 - "outbox.ts"
Cohesion: 0.06
Nodes (57): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved(), projectOutbox() (+49 more)

### Community 106 - "repair.ts"
Cohesion: 0.19
Nodes (24): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, boundRetry() (+16 more)

### Community 107 - "delivery.ts"
Cohesion: 0.11
Nodes (32): check, Coverage, digest, feed, finding, hash(), instant, member (+24 more)

### Community 108 - "Engine"
Cohesion: 0.08
Nodes (4): FeatureReviewRunner, FeatureWorkflow, ResumeProject, Engine

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 111 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (32): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), Input (+24 more)

### Community 112 - "QuestionStepper.tsx"
Cohesion: 0.22
Nodes (15): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, draftKey(), readDraft(), saveDraft() (+7 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 114 - "release-marker-stop.ts"
Cohesion: 0.14
Nodes (22): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+14 more)

### Community 116 - "indeterminate"
Cohesion: 0.14
Nodes (25): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+17 more)

### Community 117 - "admit.ts"
Cohesion: 0.20
Nodes (22): costLedger(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost(), publishing (+14 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (33): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery() (+25 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.16
Nodes (21): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, describe() (+13 more)

### Community 121 - "process.ts"
Cohesion: 0.11
Nodes (23): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+15 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextThread, contextThread(), THREAD_ANSWER_MS (+8 more)

### Community 123 - "ref_node_child_process"
Cohesion: 0.11
Nodes (24): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), changedPaths(), { execFileSync }, files, isMapInput() (+16 more)

### Community 124 - "pr-observation-shape.ts"
Cohesion: 0.17
Nodes (21): withGitHubOperation(), failPRInventory(), PRInventoryError, closingDirectives(), ObservedPR, enumValue(), graphqlPR(), mapped() (+13 more)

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
Nodes (34): ClassifyInput, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+26 more)

### Community 130 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (24): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+16 more)

### Community 131 - "publish-pr.ts"
Cohesion: 0.17
Nodes (19): retryRead(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, lintPRContent(), officePRContent(), parseDeveloperPR() (+11 more)

### Community 132 - "readBoundedNoFollowSync"
Cohesion: 0.25
Nodes (12): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+4 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 135 - "track-alerts.ts"
Cohesion: 0.15
Nodes (22): observeCoveredAlert(), fixedPrewriter(), Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS (+14 more)

### Community 136 - "service-health.ts"
Cohesion: 0.13
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+13 more)

### Community 137 - "ref_node_util"
Cohesion: 0.07
Nodes (36): assertOriginal(), assertQuotaEffectsSettled(), recoverCompletedQuota(), checkAdoption(), quotaProposal(), createdAt(), dayDirs(), readCodexRollout() (+28 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "digest"
Cohesion: 0.08
Nodes (62): pendingQuotaBaseRecovery(), inheritedOverrides, inspectionOverrides(), namedRepairIds(), DeliveryAuthorityInput, clearHandoffOwner(), readStaleCandidate(), resumeStaleBaseUpdate() (+54 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 141 - "ref_zod"
Cohesion: 0.11
Nodes (23): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+15 more)

### Community 142 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (24): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), Finding (+16 more)

### Community 143 - "move-aside.ts"
Cohesion: 0.31
Nodes (15): protectIgnoredFiles(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal() (+7 more)

### Community 144 - "redactEvidence"
Cohesion: 0.09
Nodes (38): WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), displayFailure(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+30 more)

### Community 145 - "coordination.ts"
Cohesion: 0.04
Nodes (76): reconcileNoticeConfirmations(), automaticPickupStatus(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+68 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.17
Nodes (18): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+10 more)

### Community 150 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift(), RequirementPostimage

### Community 151 - "poll-timings.ts"
Cohesion: 0.13
Nodes (32): fs, main(), path, hasSymlinkComponent(), slugify(), substantive(), fieldSpan(), frontmatterProblems() (+24 more)

### Community 152 - "github-calls.ts"
Cohesion: 0.14
Nodes (12): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, bindGitHubRunner() (+4 more)

### Community 153 - "process.ts"
Cohesion: 0.04
Nodes (141): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertFeatureDependencyOrder() (+133 more)

### Community 154 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 155 - "github-delivery.ts"
Cohesion: 0.04
Nodes (123): scratchInstructions(), AlertContext, findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+115 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 157 - "metadata-context.ts"
Cohesion: 0.21
Nodes (19): verifyAttestedPostWrite(), attestedMetadataAdvisories(), openAdvisory(), retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor(), correctionHeads(), published() (+11 more)

### Community 158 - "daily-cto.ts"
Cohesion: 0.13
Nodes (15): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+7 more)

### Community 159 - "plans.cjs"
Cohesion: 0.17
Nodes (21): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+13 more)

### Community 160 - "notifications.ts"
Cohesion: 0.05
Nodes (54): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+46 more)

### Community 161 - "proof-comment.ts"
Cohesion: 0.19
Nodes (21): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+13 more)

### Community 162 - "work.ts"
Cohesion: 0.11
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 163 - "Role"
Cohesion: 0.07
Nodes (62): Contribution, employeeDecision(), Experience, Inquiry, Limits, Mode, Specialty, talents (+54 more)

### Community 164 - "Offices"
Cohesion: 0.11
Nodes (9): writerOutbox(), QuestionNotifications, GitHubCalls, LANES, connectInitiative(), recoveryReadProject(), deliveryTeamQueue(), officeDiagnostics() (+1 more)

### Community 165 - "request.ts"
Cohesion: 0.06
Nodes (84): maintenanceCandidate(), accountedWrite(), publishedHead(), sha(), majorBranch(), majorIdentityRefusal(), majorTurn(), MISSING_NATIVE_LINK (+76 more)

### Community 166 - "store/effects.ts"
Cohesion: 0.16
Nodes (10): NOT_LANDED_SETTLE_MS, settleReceiptlessPromotion(), deliverRequest(), EffectReadback, Effects, EffectUncertainError, EffectVerification, verification() (+2 more)

### Community 167 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "pr-metadata.ts"
Cohesion: 0.20
Nodes (18): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+10 more)

### Community 170 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (17): concernsInvestigation(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket(), assignmentPrompt() (+9 more)

### Community 171 - ".getEffect"
Cohesion: 0.09
Nodes (53): cardStatus(), setCardStatus(), activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), settleNotLanded() (+45 more)

### Community 172 - "validTicket"
Cohesion: 0.19
Nodes (20): crypto, ensureInside(), { execFileSync }, fs, path, slash(), wikiPath(), collect() (+12 more)

### Community 173 - "command"
Cohesion: 0.12
Nodes (10): CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS, DeployCommandOptions, ControllerLaunch, CommandRegistry, CommandScope, inside() (+2 more)

### Community 174 - "learningDigest"
Cohesion: 0.07
Nodes (55): grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile(), profiles, SuggestionText, installedNode() (+47 more)

### Community 175 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (43): harperRequests(), nativeRecoveryAuthority(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold (+35 more)

### Community 176 - "clock.ts"
Cohesion: 0.08
Nodes (18): Briefing, saveReviewBriefing(), Clock, EASTERN, easternDayFormatter, easternPartsFormatter, applyConnectionSettings(), closeConnection() (+10 more)

### Community 177 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 178 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 179 - "vendor-handoff.ts"
Cohesion: 0.18
Nodes (15): ensurePickupCard(), closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), candidateOwner(), SETTLED (+7 more)

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (43): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+35 more)

### Community 181 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (25): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+17 more)

### Community 182 - "project-graphql.ts"
Cohesion: 0.06
Nodes (76): cardsAtStatus(), cardStatusFrom(), Execute, projectGraphql(), SelectedFieldValue, coveredIssueReadback(), closure(), comment() (+68 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 184 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 185 - ".emit"
Cohesion: 0.03
Nodes (98): configureNotices(), noticeState(), retryRecipientLookup(), reconcileConversation(), recoverCTOInput(), clearOwnership(), quotaRestartDecision(), closeoutReceipt() (+90 more)

### Community 186 - "indeterminate"
Cohesion: 0.23
Nodes (17): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, indeterminate() (+9 more)

### Community 187 - "transport.ts"
Cohesion: 0.14
Nodes (13): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, descriptorEnd(), validExtraFields() (+5 more)

### Community 188 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 189 - "projectPolicy"
Cohesion: 0.08
Nodes (35): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+27 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 192 - "ownedPath"
Cohesion: 0.08
Nodes (44): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), actionInventory(), NativeAction (+36 more)

### Community 193 - "run-accounting.ts"
Cohesion: 0.05
Nodes (62): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+54 more)

### Community 194 - "lessons-view.ts"
Cohesion: 0.24
Nodes (14): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Group, summarize(), LessonsView, lessonsView(), newest() (+6 more)

### Community 195 - "launch-profile.ts"
Cohesion: 0.23
Nodes (10): aclRecordHasGrant(), executableAclsExcludeGrants(), Inode, reader, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (45): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+37 more)

### Community 199 - "action-facts.ts"
Cohesion: 0.21
Nodes (12): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+4 more)

### Community 200 - "record-push.ts"
Cohesion: 0.11
Nodes (25): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+17 more)

### Community 201 - "dependabot-tracker-timeline.ts"
Cohesion: 0.25
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "InspectorContent.tsx"
Cohesion: 0.06
Nodes (82): recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), FeatureConversation(), ApprovalPreview() (+74 more)

### Community 204 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 205 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 206 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (43): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+35 more)

### Community 207 - "knowledge.ts"
Cohesion: 0.06
Nodes (52): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), LessonBrainAudit (+44 more)

### Community 208 - "checkpoint-retry.ts"
Cohesion: 0.31
Nodes (9): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy, validateNativeContinuation(), maintenanceSuperseded() (+1 more)

### Community 209 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 210 - "connectWith"
Cohesion: 0.44
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 213 - "unpublished-candidate.ts"
Cohesion: 0.29
Nodes (4): CheckoutMismatch, assertUnpublishedEffects(), Candidate, readUnpublishedCheckout()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 216 - "correction-checks.ts"
Cohesion: 0.29
Nodes (7): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), VerifiedMapping, Evidence

### Community 217 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 219 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 220 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 221 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `Ticket`, `currentAssignment`, `post-conflict-preparation.ts`, `.activeClaims`, `decide-review.ts`, `workKey`, `delivery-repairs.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `it-request.ts`, `sanitizeObject`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `authorization.ts`, `identity-runtime.ts`, `metadata-recheck-cards.ts`, `jiraBinding`, `handsOff`, `lesson-selection.ts`, `board-preflight.ts`, `EffectIntent`, `source-review-evidence.ts`, `incidents/routes.ts`, `.save`, `sanitize`, `provider-observation.ts`, `review-dependencies.ts`, `assignment-poll.ts`, `conversations/conversations.ts`, `statusField`, `route-activation.ts`, `retrospective-subject.ts`, `artifact`, `metadata-admission.ts`, `TicketJob`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `goal-reporting.ts`, `file-lesson-issue.ts`, `scheduled-captures.ts`, `worker-runtime.ts`, `OfficeProject`, `projects.ts`, `it-specialist.ts`, `link-draft-issue.ts`, `verify-retirement.ts`, `pr-observation-graphql.ts`, `jira-azure/issue-publication.ts`, `marker-correction.ts`, `admit-repair-waits.ts`, `auto-adopt.ts`, `goal-reviews.ts`, `run.ts`, `OfficeSnapshot`, `offices.ts`, `deployed-fixes.ts`, `time-ledger.ts`, `WorkTime`, `source-review-boundary.ts`, `agents.ts`, `promotion-pr.ts`, `plan-handoff.ts`, `admit-improvement.ts`, `covered-alert/observe.ts`, `state-parts.ts`, `ref_node_path`, `hours-history.ts`, `outbox.ts`, `Engine`, `weekly-rollup.ts`, `session-bridge.ts`, `release-marker-stop.ts`, `indeterminate`, `admit.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `original-git.ts`, `workflow-log/capture.ts`, `publish-pr.ts`, `readBoundedNoFollowSync`, `telemetry/report.ts`, `jira-time.ts`, `track-alerts.ts`, `ref_node_util`, `digest`, `ref_zod`, `accessibility-sources.ts`, `redactEvidence`, `coordination.ts`, `routing.cjs`, `time-scope.ts`, `process.ts`, `github-delivery.ts`, `metadata-context.ts`, `notifications.ts`, `proof-comment.ts`, `Role`, `Offices`, `request.ts`, `store/effects.ts`, `source-comparison-packet.ts`, `pr-metadata.ts`, `assignment-prompt.ts`, `.getEffect`, `command`, `learningDigest`, `failed-native-archive.ts`, `clock.ts`, `vendor-handoff.ts`, `jira-attempts.ts`, `project-graphql.ts`, `.emit`, `indeterminate`, `projectPolicy`, `ownedPath`, `run-accounting.ts`, `maintenance/maintenance.ts`, `action-facts.ts`, `record-push.ts`, `dependabot-tracker-timeline.ts`, `judge-resumes.ts`, `knowledge.ts`, `checkpoint-retry.ts`, `unpublished-candidate.ts`, `correction-checks.ts`, `SessionBridge`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `Ticket` be split into smaller, more focused modules?**
  _Cohesion score 0.03202614379084967 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `currentAssignment`, `original-git.ts`, `publish-pr.ts`, `decide-review.ts`, `workKey`, `delivery-repairs.ts`, `track-alerts.ts`, `post-conflict-preparation.ts`, `ref_node_util`, `run-retrospective.ts`, `digest`, `resume-arrivals.ts`, `OfficeSnapshot`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `workflow-log/capture.ts`, `coordination.ts`, `metadata-recheck-cards.ts`, `identity-runtime.ts`, `jiraBinding`, `handsOff`, `redactEvidence`, `board-preflight.ts`, `authorization.ts`, `github-delivery.ts`, `metadata-context.ts`, `App.tsx`, `proof-comment.ts`, `assignment-poll.ts`, `request.ts`, `statusField`, `retrospective-subject.ts`, `.getEffect`, `artifact`, `metadata-admission.ts`, `shared.ts`, `observe-github-merges.ts`, `project-graphql.ts`, `.emit`, `publish-metadata.ts`, `goal-reporting.ts`, `scheduled-captures.ts`, `projectPolicy`, `worker-runtime.ts`, `recovery-read-scope.ts`, `ownedPath`, `it-specialist.ts`, `link-draft-issue.ts`, `verify-retirement.ts`, `record-push.ts`, `officeTime`, `marker-correction.ts`, `OfficeSnapshot`, `unpublished-candidate.ts`, `agents.ts`, `call-scope.ts`, `plan-handoff.ts`, `covered-alert/observe.ts`, `scan.ts`, `ref_node_path`, `outbox.ts`, `release-marker-stop.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.050645007166746296 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `currentAssignment`, `post-conflict-preparation.ts`, `publish-pr.ts`, `decide-review.ts`, `workKey`, `delivery-repairs.ts`, `.activeClaims`, `ref_node_util`, `delivery-retry.ts`, `authorization.ts`, `metadata-recheck-cards.ts`, `board-preflight.ts`, `source-review-evidence.ts`, `github-delivery.ts`, `metadata-context.ts`, `sanitize`, `assignment-poll.ts`, `request.ts`, `statusField`, `pr-metadata.ts`, `.getEffect`, `artifact`, `metadata-admission.ts`, `TicketJob`, `shared.ts`, `failed-native-archive.ts`, `cms-handoff/capture.ts`, `workflow-audit/audit.ts`, `project-graphql.ts`, `.emit`, `publish-metadata.ts`, `release-marker-policy.ts`, `worker-runtime.ts`, `ownedPath`, `verify-retirement.ts`, `record-push.ts`, `wiki-check.ts`, `marker-correction.ts`, `offices.ts`, `WorkTime`, `source-review-boundary.ts`, `plan-handoff.ts`, `covered-alert/observe.ts`, `ref_node_path`, `outbox.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `post-conflict-preparation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0585446299732014 - nodes in this community are weakly interconnected._
- **Should `.activeClaims` be split into smaller, more focused modules?**
  _Cohesion score 0.07111501316944688 - nodes in this community are weakly interconnected._