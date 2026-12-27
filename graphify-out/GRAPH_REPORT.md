# Graph Report - the-office  (2026-12-27)

## Corpus Check
- 2005 files · ~909,856 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11031 nodes · 52269 edges · 229 communities (218 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae50f2ca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- jira-stage.ts
- github-delivery.ts
- GitHubDelivery
- intent.ts
- decide-review.ts
- shared.ts
- read-only-stop.ts
- index.tsx
- resume-arrivals.ts
- QuestionStepper.tsx
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- project-bindings.ts
- delivery-retry.ts
- ticket-stage-runner.ts
- admit-improvement.ts
- identity-runtime.ts
- matchingOwner
- jira-to-do.ts
- MapView.tsx
- linked-pickup.ts
- checkedProjectKey
- project-graphql.ts
- ref_node_fs
- EffectIntent
- source-review-evidence.ts
- incidents/routes.ts
- .save
- App.tsx
- trial-comment.ts
- provider-observation.ts
- constellation-runtime.ts
- deploy-command.ts
- review-dependencies.ts
- .emit
- conversations/conversations.ts
- report-evidence.ts
- conversations/conversations.ts
- activeEffectId
- source-scan-archive.ts
- route-activation.ts
- retrospective-facts.ts
- ref_node_util
- cx
- index.ts
- knowledge/routes.ts
- trial-pr-edit.ts
- restart-writer.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- pilot-delivery.ts
- investigations/ledger.ts
- retire-backlogged.ts
- deliveryInputSha256
- accessibility-sources.ts
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- recovery-read-scope.ts
- Ticket
- cms-handoff/ledger.ts
- ref_zod
- it-specialist.ts
- currentAssignment
- snapshot-stores.ts
- covered-alert/observe.ts
- pr-observation-graphql.ts
- reconcileGitHubWrite
- officeTime
- wiki-observation.ts
- archive-plan.cjs
- delivery-repairs.ts
- major-upgrades/assignment.ts
- dependency-bots/adopt.ts
- daily-cto.ts
- write-boundary.ts
- preferences-store.ts
- processGroupAlive
- ITDeskBlockers.tsx
- observed.ts
- display-check.ts
- workflow-audit/audit.ts
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- local-config.ts
- rate-limit-samples.ts
- TelemetryPanel.tsx
- blocker-followups.ts
- release-manifest.ts
- agents.ts
- call-scope.ts
- promotion-pr.ts
- Coordinator
- file-lesson-issue.ts
- HistoryRefusal
- bot-redo/reconcile.ts
- state-parts.ts
- accounted-write.ts
- Store
- hours-history.ts
- outbox.ts
- common.cjs
- scan.ts
- engine.ts
- source-scan-archive.ts
- credential-spans.ts
- knowledge.ts
- normalize-question.ts
- session-bridge.ts
- supersedingDelivery
- RecoveryReadEvidence
- indeterminate
- admit.ts
- .transaction
- sign-in-unpark.ts
- readiness/failed-check-diagnosis.ts
- spawn-command.ts
- session-context-client.ts
- publish-refresh.cjs
- pr-observation-shape.ts
- merge-wiki-sync.cjs
- bareSpans
- json-layers.ts
- DeploymentFence
- history-budget.ts
- workflow-log/capture.ts
- bot-redo/ledger.ts
- ref_node_crypto
- telemetry/report.ts
- jira-time.ts
- track-alerts.ts
- service-health.ts
- owned-artifact.ts
- cost-ledger.ts
- digest
- session-context-client.ts
- interrupted-work-recovery.ts
- transport.ts
- push-credentials.ts
- redactEvidence
- coordination.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- landed-fix.ts
- poll-timings.ts
- GitHubCalls
- features.ts
- bare-value.ts
- github-context.ts
- recorded-gh-command.ts
- pr-conversation-comment.ts
- ControlStore
- plans.cjs
- notifications.ts
- proof-comment.ts
- work.ts
- Role
- Offices
- request.ts
- .getEffect
- OfficeConfigView.tsx
- session-scope.ts
- contracts/write-identity.ts
- assignment-prompt.ts
- effect.ts
- validTicket
- CommandRegistry
- learningDigest
- failed-native-archive.ts
- easternDay
- failed-invocation.ts
- session-coverage.ts
- MaintenanceRun
- provider-evidence.ts
- provider-email.ts
- tracking-issue.ts
- retired-links.cjs
- ref_node_child_process
- http/commands.ts
- indeterminate
- excerpts.ts
- pnpm-age-violation.ts
- OfficeProject
- release-marker-policy.ts
- quota/effects.ts
- original-evidence.ts
- telemetry.ts
- retire-bot-closed-pr.ts
- launch-profile.ts
- compare-handoffs.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- action-facts.ts
- record-push.ts
- continue-access-only-plan.ts
- retired-links.cjs
- Outbox.tsx
- security.ts
- server/cli.ts
- judge-resumes.ts
- knowledge-views.ts
- brain/brain-maintenance.ts
- windowFor
- settle-card-adds.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- live-reach.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- schema-refusal.ts
- session-inventory-worker.ts
- session-snapshot-cleanup.ts
- incident-command.ts
- ProjectProgress
- wait-idle.ts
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

## Communities (229 total, 11 thin omitted)

### Community 0 - "jira-stage.ts"
Cohesion: 0.06
Nodes (60): ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, escaped(), IntakeBinding, intakeEnumeration() (+52 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.03
Nodes (151): BasePreflightBoardRetry, currentBoundWorker(), assertNoModelFallback(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+143 more)

### Community 2 - "GitHubDelivery"
Cohesion: 0.07
Nodes (63): hasOrdinaryLaneWrite(), acceptConflictRepair(), GitHubDelivery, restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation() (+55 more)

### Community 3 - "intent.ts"
Cohesion: 0.07
Nodes (50): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+42 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.06
Nodes (106): pendingQuotaBaseRecovery(), reviewedImplementer(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach() (+98 more)

### Community 5 - "shared.ts"
Cohesion: 0.04
Nodes (90): pendingQuotaWriter(), scratchInstructions(), scheduleRetiredCheckout(), ClaimStore, originalClaimIds(), originalClaims(), pendingCoveredBinding(), adoptedQuotaWriter() (+82 more)

### Community 6 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (56): nextAttemptAt(), finishedSubjectResolution(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP (+48 more)

### Community 7 - "index.tsx"
Cohesion: 0.07
Nodes (80): lessonDecisionState(), OutboxLessonDecision(), authors, ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+72 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (73): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+65 more)

### Community 9 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (117): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), previewResult (+109 more)

### Community 11 - "it-request.ts"
Cohesion: 0.15
Nodes (38): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), decisionHistory(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+30 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (100): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+92 more)

### Community 13 - "project-bindings.ts"
Cohesion: 0.10
Nodes (36): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+28 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (68): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+60 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+55 more)

### Community 16 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+80 more)

### Community 17 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+15 more)

### Community 18 - "matchingOwner"
Cohesion: 0.09
Nodes (68): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+60 more)

### Community 19 - "jira-to-do.ts"
Cohesion: 0.20
Nodes (17): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+9 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.06
Nodes (64): KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), MarkdownBody, Activity(), ActivityTimeline(), AssignmentKnowledge() (+56 more)

### Community 21 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (95): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest (+87 more)

### Community 22 - "checkedProjectKey"
Cohesion: 0.06
Nodes (71): guidanceExcerpt(), approvedGap(), coverageGuidance(), coverageInputs(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), checkedProjectKey() (+63 more)

### Community 23 - "project-graphql.ts"
Cohesion: 0.08
Nodes (63): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+55 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (53): writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+45 more)

### Community 25 - "EffectIntent"
Cohesion: 0.05
Nodes (57): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), reserveIdentity(), Assign, Board, Content (+49 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (62): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+54 more)

### Community 27 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (51): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+43 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (63): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+55 more)

### Community 29 - "App.tsx"
Cohesion: 0.04
Nodes (75): activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish(), start() (+67 more)

### Community 30 - "trial-comment.ts"
Cohesion: 0.11
Nodes (39): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitBound(), admitTrial() (+31 more)

### Community 31 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 32 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.09
Nodes (39): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+31 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.05
Nodes (85): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), hash, payload, row, originalWriter() (+77 more)

### Community 35 - ".emit"
Cohesion: 0.07
Nodes (54): currentOutbox(), requeueSpentPreflight(), cleanupDeliveryScratch(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+46 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (37): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+29 more)

### Community 37 - "report-evidence.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (65): labels, outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask() (+57 more)

### Community 39 - "activeEffectId"
Cohesion: 0.10
Nodes (43): expiredRefusal(), requireEmptyWriter(), unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), hasLaneEffect(), readBackLegacyLane(), Route (+35 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (63): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+55 more)

### Community 42 - "retrospective-facts.ts"
Cohesion: 0.08
Nodes (43): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+35 more)

### Community 43 - "ref_node_util"
Cohesion: 0.03
Nodes (243): outputs, originalWriterPull(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), SessionRoots, WriterStore (+235 more)

### Community 44 - "cx"
Cohesion: 0.11
Nodes (36): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+28 more)

### Community 45 - "index.ts"
Cohesion: 0.06
Nodes (57): alertScanHealth(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+49 more)

### Community 46 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (29): assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage (+21 more)

### Community 47 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (38): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+30 more)

### Community 48 - "restart-writer.ts"
Cohesion: 0.13
Nodes (32): quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), writerRestartInstruction(), restartStoppedWriters() (+24 more)

### Community 49 - "deploy.ts"
Cohesion: 0.06
Nodes (87): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+79 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (59): boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+51 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 55 - "pilot-delivery.ts"
Cohesion: 0.15
Nodes (42): admissionBlocker(), promotionWait(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+34 more)

### Community 56 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (38): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+30 more)

### Community 57 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (31): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), cleanupDue() (+23 more)

### Community 58 - "deliveryInputSha256"
Cohesion: 0.04
Nodes (143): runHarnessStage(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+135 more)

### Community 59 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (36): defaultPickupStatus(), GitHubOperations, writerRefused(), writerSuccessor(), firstLane(), instruction(), LaneMove, move() (+28 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (58): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+50 more)

### Community 61 - "incidents.ts"
Cohesion: 0.06
Nodes (70): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId(), mailboxFreeze() (+62 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (72): Execute, installDependencies(), major(), candidateWorkspaceEnvironment(), withHarnessWork(), Check, harnessChecks(), harnessValidate() (+64 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 64 - "Ticket"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 65 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 66 - "ref_zod"
Cohesion: 0.10
Nodes (31): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DATA, LEGACY_JIRA_CONNECTION, DEFAULT_STAGE_STATUSES (+23 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.08
Nodes (34): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot(), followUpPicture() (+26 more)

### Community 68 - "currentAssignment"
Cohesion: 0.04
Nodes (134): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+126 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 70 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (29): assessOriginal(), privatePath(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), landedFix(), observeCoveredAlert() (+21 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (32): ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+24 more)

### Community 72 - "reconcileGitHubWrite"
Cohesion: 0.13
Nodes (26): DependencyBot, boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+18 more)

### Community 73 - "officeTime"
Cohesion: 0.08
Nodes (91): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+83 more)

### Community 74 - "wiki-observation.ts"
Cohesion: 0.12
Nodes (22): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), wikiRepair, checks, checkWikiMerge(), earlierChecker (+14 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "delivery-repairs.ts"
Cohesion: 0.04
Nodes (118): readQuotaCandidate(), quotaLinkedPR(), identity, input, publishedConflict(), CheckoutMismatch, retryRead(), readSuffix() (+110 more)

### Community 77 - "major-upgrades/assignment.ts"
Cohesion: 0.19
Nodes (21): majorBranch(), majorIdentityRefusal(), majorTurn(), routeAutomationMerge(), assessMajor(), Candidate, majorCandidate(), majorOwner() (+13 more)

### Community 78 - "dependency-bots/adopt.ts"
Cohesion: 0.12
Nodes (30): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), adoptOne(), Guard (+22 more)

### Community 79 - "daily-cto.ts"
Cohesion: 0.07
Nodes (46): initiativeFacts(), leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR (+38 more)

### Community 80 - "write-boundary.ts"
Cohesion: 0.17
Nodes (19): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal() (+11 more)

### Community 81 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 82 - "processGroupAlive"
Cohesion: 0.13
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 83 - "ITDeskBlockers.tsx"
Cohesion: 0.17
Nodes (17): assignmentDiagnostics(), diagnosticContext(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), itFollowUpView() (+9 more)

### Community 84 - "observed.ts"
Cohesion: 0.05
Nodes (85): DeclaredReviewInput, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy() (+77 more)

### Community 85 - "display-check.ts"
Cohesion: 0.04
Nodes (94): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+86 more)

### Community 86 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+11 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (51): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+43 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.11
Nodes (25): digest(), partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart, writeComparisonPacket(), writeObject(), sourceGap (+17 more)

### Community 89 - "local-config.ts"
Cohesion: 0.16
Nodes (23): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+15 more)

### Community 90 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (21): AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential (+13 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+32 more)

### Community 92 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+51 more)

### Community 93 - "release-manifest.ts"
Cohesion: 0.11
Nodes (33): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+25 more)

### Community 94 - "agents.ts"
Cohesion: 0.05
Nodes (57): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, savePickup() (+49 more)

### Community 95 - "call-scope.ts"
Cohesion: 0.08
Nodes (49): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+41 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.07
Nodes (67): proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, assessLessonGap(), assessment, sentence (+59 more)

### Community 99 - "HistoryRefusal"
Cohesion: 0.12
Nodes (38): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+30 more)

### Community 100 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 101 - "state-parts.ts"
Cohesion: 0.10
Nodes (21): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+13 more)

### Community 102 - "accounted-write.ts"
Cohesion: 0.25
Nodes (12): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), rebaseComment(), RedoPayload, checkboxArgs() (+4 more)

### Community 103 - "Store"
Cohesion: 0.03
Nodes (75): file, folder, logs, root, qualify(), [id, job, ...extra], project, checkCompetingCheckout() (+67 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.11
Nodes (32): Attempt, Project, Registry, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+24 more)

### Community 105 - "outbox.ts"
Cohesion: 0.10
Nodes (29): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+21 more)

### Community 106 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 107 - "scan.ts"
Cohesion: 0.06
Nodes (80): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+72 more)

### Community 108 - "engine.ts"
Cohesion: 0.05
Nodes (39): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+31 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (37): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+29 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 111 - "knowledge.ts"
Cohesion: 0.06
Nodes (53): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap (+45 more)

### Community 112 - "normalize-question.ts"
Cohesion: 0.27
Nodes (10): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId() (+2 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 114 - "supersedingDelivery"
Cohesion: 0.29
Nodes (9): finishLegacyItReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+1 more)

### Community 116 - "indeterminate"
Cohesion: 0.11
Nodes (30): Classification, ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS (+22 more)

### Community 117 - "admit.ts"
Cohesion: 0.10
Nodes (40): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+32 more)

### Community 118 - ".transaction"
Cohesion: 0.04
Nodes (51): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), wakeFeature(), recoverFeatures() (+43 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop() (+13 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (32): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+24 more)

### Community 121 - "spawn-command.ts"
Cohesion: 0.17
Nodes (18): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+10 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "pr-observation-shape.ts"
Cohesion: 0.12
Nodes (27): withGitHubOperation(), checkProvenance(), carry(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+19 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 127 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 129 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 130 - "workflow-log/capture.ts"
Cohesion: 0.12
Nodes (24): logArchiveLimit, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+16 more)

### Community 131 - "bot-redo/ledger.ts"
Cohesion: 0.30
Nodes (13): belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+5 more)

### Community 132 - "ref_node_crypto"
Cohesion: 0.06
Nodes (50): Fetch, NpmPublication, statementSchema, verifyNpmPublication(), packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind() (+42 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.07
Nodes (48): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+40 more)

### Community 135 - "track-alerts.ts"
Cohesion: 0.15
Nodes (18): AlertContext, Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue() (+10 more)

### Community 136 - "service-health.ts"
Cohesion: 0.11
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+13 more)

### Community 137 - "owned-artifact.ts"
Cohesion: 0.07
Nodes (50): BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), reasonOf(), attributedThread(), backfillClaudeCost(), CompletionReader (+42 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "digest"
Cohesion: 0.05
Nodes (80): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, inspectionOverrides(), namedRepairIds(), retiredStageClaim() (+72 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "interrupted-work-recovery.ts"
Cohesion: 0.08
Nodes (31): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), BrainStatusSchema, identity, acceptedBrainReadback() (+23 more)

### Community 142 - "transport.ts"
Cohesion: 0.15
Nodes (12): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, file, hash (+4 more)

### Community 143 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 144 - "redactEvidence"
Cohesion: 0.08
Nodes (36): sourceVersions(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), admitRepairWaits() (+28 more)

### Community 145 - "coordination.ts"
Cohesion: 0.06
Nodes (74): reconcileNoticeConfirmations(), coveredAuthority(), coveringOwner(), deliveryAdmission(), automaticPickupStatus(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission() (+66 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.13
Nodes (31): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+23 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 150 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "GitHubCalls"
Cohesion: 0.19
Nodes (3): GitHubCalls, AppPrincipals, QuotaGovernor

### Community 153 - "features.ts"
Cohesion: 0.04
Nodes (161): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges() (+153 more)

### Community 154 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 155 - "github-context.ts"
Cohesion: 0.05
Nodes (82): publishedClosingIssues(), resumeProviderReviews(), mergedByOwner(), observe(), mergedByOfficeBot(), ownerMerged(), creditedTechnicalReview(), laterRepairStep() (+74 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 158 - "ControlStore"
Cohesion: 0.11
Nodes (12): DailyCTO, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING, waitingReport() (+4 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "notifications.ts"
Cohesion: 0.08
Nodes (35): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+27 more)

### Community 161 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 162 - "work.ts"
Cohesion: 0.11
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 163 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 164 - "Offices"
Cohesion: 0.15
Nodes (5): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), recoveryReadProject(), Offices

### Community 165 - "request.ts"
Cohesion: 0.22
Nodes (22): AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge(), merge() (+14 more)

### Community 166 - ".getEffect"
Cohesion: 0.07
Nodes (24): MergeNotifications, itChatPrompt(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema (+16 more)

### Community 167 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "contracts/write-identity.ts"
Cohesion: 0.23
Nodes (15): CommentReceipt, botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), prEditProofRefusal(), AppTrialResult, nextStep() (+7 more)

### Community 170 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), clearUnblockBrief(), key() (+14 more)

### Community 171 - "effect.ts"
Cohesion: 0.11
Nodes (55): recheckBasePreflight(), LaneOperation, Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane() (+47 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 174 - "learningDigest"
Cohesion: 0.11
Nodes (39): deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile(), profiles, SuggestionText (+31 more)

### Community 175 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (41): dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold (+33 more)

### Community 176 - "easternDay"
Cohesion: 0.23
Nodes (13): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), dailyReviewDate(), EASTERN (+5 more)

### Community 177 - "failed-invocation.ts"
Cohesion: 0.27
Nodes (7): captureDeliveryFailures(), steps, CapturedFailure, captureGitHubFailures(), captures, GitHubRefusalEvidence, GitHubFailure

### Community 178 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 179 - "MaintenanceRun"
Cohesion: 0.13
Nodes (24): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns() (+16 more)

### Community 180 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (20): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+12 more)

### Community 181 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 182 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (52): coveredSubjects(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+44 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "ref_node_child_process"
Cohesion: 0.17
Nodes (12): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+4 more)

### Community 185 - "http/commands.ts"
Cohesion: 0.11
Nodes (30): recoverCTOInput(), clearOwnership(), quotaRestartDecision(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+22 more)

### Community 186 - "indeterminate"
Cohesion: 0.16
Nodes (32): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+24 more)

### Community 187 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 188 - "pnpm-age-violation.ts"
Cohesion: 0.25
Nodes (14): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+6 more)

### Community 189 - "OfficeProject"
Cohesion: 0.08
Nodes (32): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+24 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "quota/effects.ts"
Cohesion: 0.42
Nodes (6): quotaEffects(), readQuotaEffects(), quotaReplayBlocker(), originalBoardWrite(), settleOriginalBoard(), subjectEffects()

### Community 192 - "original-evidence.ts"
Cohesion: 0.19
Nodes (14): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+6 more)

### Community 193 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 194 - "retire-bot-closed-pr.ts"
Cohesion: 0.33
Nodes (9): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+1 more)

### Community 195 - "launch-profile.ts"
Cohesion: 0.27
Nodes (8): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, DocumentMetadata, KnowledgeDocumentText

### Community 196 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), MaintenanceSchema, MAINTENANCE_NATIVE_GUIDANCE (+29 more)

### Community 199 - "action-facts.ts"
Cohesion: 0.11
Nodes (23): clearPlanningOwner(), planningRejection(), rejectedDecision(), ActionFact, ActionStores, currentContract(), Finding, finding() (+15 more)

### Community 200 - "record-push.ts"
Cohesion: 0.17
Nodes (16): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+8 more)

### Community 201 - "continue-access-only-plan.ts"
Cohesion: 0.44
Nodes (7): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), SKILLS

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "Outbox.tsx"
Cohesion: 0.04
Nodes (70): knowledgeOutbox(), TeamView, vendorReadbackDetail(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek() (+62 more)

### Community 204 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 206 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (34): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, judgeResumes(), JudgeResumesInput (+26 more)

### Community 207 - "knowledge-views.ts"
Cohesion: 0.11
Nodes (25): knowledgeActivity(), knowledgeActivityPage(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote() (+17 more)

### Community 208 - "brain/brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 209 - "windowFor"
Cohesion: 0.60
Nodes (5): windowFor(), date(), index(), invalid(), take()

### Community 210 - "settle-card-adds.ts"
Cohesion: 0.47
Nodes (5): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds()

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 213 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 216 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 217 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 218 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 219 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 221 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `jira-stage.ts`, `github-delivery.ts`, `GitHubDelivery`, `intent.ts`, `decide-review.ts`, `shared.ts`, `read-only-stop.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `it-request.ts`, `OfficeSnapshot`, `project-bindings.ts`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `admit-improvement.ts`, `identity-runtime.ts`, `matchingOwner`, `linked-pickup.ts`, `checkedProjectKey`, `project-graphql.ts`, `EffectIntent`, `source-review-evidence.ts`, `incidents/routes.ts`, `.save`, `trial-comment.ts`, `provider-observation.ts`, `review-dependencies.ts`, `.emit`, `conversations/conversations.ts`, `activeEffectId`, `route-activation.ts`, `retrospective-facts.ts`, `ref_node_util`, `index.ts`, `knowledge/routes.ts`, `trial-pr-edit.ts`, `restart-writer.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `pilot-delivery.ts`, `investigations/ledger.ts`, `retire-backlogged.ts`, `deliveryInputSha256`, `accessibility-sources.ts`, `scheduled-captures.ts`, `worker-runtime.ts`, `Ticket`, `cms-handoff/ledger.ts`, `it-specialist.ts`, `currentAssignment`, `covered-alert/observe.ts`, `pr-observation-graphql.ts`, `reconcileGitHubWrite`, `wiki-observation.ts`, `delivery-repairs.ts`, `major-upgrades/assignment.ts`, `dependency-bots/adopt.ts`, `daily-cto.ts`, `write-boundary.ts`, `processGroupAlive`, `ITDeskBlockers.tsx`, `observed.ts`, `display-check.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `blocker-followups.ts`, `agents.ts`, `promotion-pr.ts`, `file-lesson-issue.ts`, `HistoryRefusal`, `bot-redo/reconcile.ts`, `state-parts.ts`, `accounted-write.ts`, `hours-history.ts`, `outbox.ts`, `engine.ts`, `source-scan-archive.ts`, `knowledge.ts`, `session-bridge.ts`, `supersedingDelivery`, `indeterminate`, `admit.ts`, `.transaction`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `workflow-log/capture.ts`, `bot-redo/ledger.ts`, `ref_node_crypto`, `jira-time.ts`, `track-alerts.ts`, `owned-artifact.ts`, `digest`, `interrupted-work-recovery.ts`, `push-credentials.ts`, `redactEvidence`, `coordination.ts`, `time-scope.ts`, `features.ts`, `github-context.ts`, `pr-conversation-comment.ts`, `notifications.ts`, `proof-comment.ts`, `Offices`, `request.ts`, `.getEffect`, `assignment-prompt.ts`, `effect.ts`, `learningDigest`, `failed-native-archive.ts`, `easternDay`, `MaintenanceRun`, `tracking-issue.ts`, `http/commands.ts`, `indeterminate`, `quota/effects.ts`, `original-evidence.ts`, `maintenance/maintenance.ts`, `action-facts.ts`, `record-push.ts`, `continue-access-only-plan.ts`, `judge-resumes.ts`, `knowledge-views.ts`, `brain/brain-maintenance.ts`, `settle-card-adds.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `jira-stage.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05721168322794339 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `github-delivery.ts`, `GitHubDelivery`, `bot-redo/ledger.ts`, `decide-review.ts`, `workflow-log/capture.ts`, `track-alerts.ts`, `resume-arrivals.ts`, `run-retrospective.ts`, `digest`, `OfficeSnapshot`, `interrupted-work-recovery.ts`, `delivery-retry.ts`, `admit-improvement.ts`, `coordination.ts`, `matchingOwner`, `linked-pickup.ts`, `landed-fix.ts`, `project-graphql.ts`, `features.ts`, `github-context.ts`, `App.tsx`, `proof-comment.ts`, `review-dependencies.ts`, `.emit`, `request.ts`, `activeEffectId`, `ref_node_util`, `effect.ts`, `restart-writer.ts`, `failed-invocation.ts`, `observe-github-merges.ts`, `stopped-record.ts`, `tracking-issue.ts`, `pilot-delivery.ts`, `retire-backlogged.ts`, `deliveryInputSha256`, `scheduled-captures.ts`, `worker-runtime.ts`, `quota/effects.ts`, `recovery-read-scope.ts`, `original-evidence.ts`, `retire-bot-closed-pr.ts`, `it-specialist.ts`, `currentAssignment`, `covered-alert/observe.ts`, `action-facts.ts`, `record-push.ts`, `officeTime`, `wiki-observation.ts`, `delivery-repairs.ts`, `major-upgrades/assignment.ts`, `dependency-bots/adopt.ts`, `knowledge-views.ts`, `daily-cto.ts`, `observed.ts`, `ProjectProgress`, `call-scope.ts`, `bot-redo/reconcile.ts`, `accounted-write.ts`, `Store`, `outbox.ts`, `scan.ts`, `source-scan-archive.ts`, `.transaction`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.02815020565140751 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `github-delivery.ts`, `GitHubDelivery`, `intent.ts`, `decide-review.ts`, `shared.ts`, `owned-artifact.ts`, `admit-improvement.ts`, `matchingOwner`, `project-graphql.ts`, `source-review-evidence.ts`, `github-context.ts`, `review-dependencies.ts`, `.emit`, `request.ts`, `activeEffectId`, `ref_node_util`, `effect.ts`, `trial-pr-edit.ts`, `failed-native-archive.ts`, `MaintenanceRun`, `tracking-issue.ts`, `http/commands.ts`, `deliveryInputSha256`, `scheduled-captures.ts`, `release-marker-policy.ts`, `worker-runtime.ts`, `original-evidence.ts`, `cms-handoff/ledger.ts`, `currentAssignment`, `covered-alert/observe.ts`, `maintenance/maintenance.ts`, `record-push.ts`, `wiki-observation.ts`, `delivery-repairs.ts`, `major-upgrades/assignment.ts`, `dependency-bots/adopt.ts`, `observed.ts`, `workflow-audit/audit.ts`, `pre-tool-vendor-readback.ts`, `Store`, `outbox.ts`, `source-scan-archive.ts`, `readiness/failed-check-diagnosis.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `GitHubDelivery` be split into smaller, more focused modules?**
  _Cohesion score 0.07429526994744386 - nodes in this community are weakly interconnected._
- **Should `intent.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0684811237928007 - nodes in this community are weakly interconnected._