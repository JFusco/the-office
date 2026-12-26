# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2029 files · ~914,846 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11154 nodes · 52494 edges · 224 communities (216 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bc38e46f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Ticket
- plan-handoff.ts
- delivery-authority.ts
- officeTime
- StageResult
- closeout-recovery.ts
- github-delivery.ts
- index.tsx
- resume-arrivals.ts
- observed.ts
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- App.tsx
- delivery-retry.ts
- ticket-stage-runner.ts
- sanitize
- .activeClaims
- metadata-recheck-cards.ts
- assignment-poll.ts
- MapView.tsx
- handsOff
- statusField
- incidents/routes.ts
- ref_node_fs
- MapView.tsx
- source-review-evidence.ts
- judge-resumes.ts
- .save
- Conversation.tsx
- trial-pr-edit.ts
- security.ts
- .getEffect
- deploy-command.ts
- review-dependencies.ts
- worker-runtime.ts
- conversations/conversations.ts
- agents.ts
- conversations/conversations.ts
- github-context.ts
- source-scan-archive.ts
- route-activation.ts
- retrospective-subject.ts
- currentAssignment
- link-draft-issue.ts
- index.ts
- brain/brain-maintenance.ts
- identity-runtime.ts
- dependencies.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- rate-limit-samples.ts
- scheduled-captures.ts
- blocker-followups.ts
- private-draft.ts
- metadata-context.ts
- admit-improvement.ts
- scheduled-captures.ts
- incidents.ts
- Execute
- call-scope.ts
- telemetry/subscription/boundary.ts
- .transaction
- HistoryRefusal
- it-specialist.ts
- pr-observation-shape.ts
- snapshot-stores.ts
- engine.ts
- pr-observation-graphql.ts
- GitHubDelivery
- OfficeSnapshot
- ServiceHealthPanel.tsx
- archive-plan.cjs
- marker-correction.ts
- source-review-evidence.ts
- subjectKey
- run-accounting.ts
- quota/reconcile.ts
- change-scope.ts
- investigations/ledger.ts
- RecoveryReadEvidence
- knowledge.ts
- weekly-rollup.ts
- daily-cto.ts
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- local-config.ts
- Role
- InspectorContent.tsx
- jiraBinding
- service-plist.ts
- github-proof.ts
- features.ts
- promotion-pr.ts
- routing.ts
- admit.ts
- covered-alert/observe.ts
- trial-packet.ts
- useLiveTiming.ts
- process.ts
- Offices
- hours-history.ts
- outbox.ts
- recovery-read-scope.ts
- scan.ts
- features.ts
- source-scan-archive.ts
- credential-spans.ts
- ControlStore
- provider-observation.ts
- session-bridge.ts
- controller-runtime.ts
- projectPolicy
- indeterminate
- admit.ts
- scheduler.ts
- original-evidence.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- publish-refresh.cjs
- model-launches/inventory.ts
- merge-wiki-sync.cjs
- conversations/slack.ts
- restart-writer.ts
- result.ts
- original-git.ts
- proof-comment.ts
- tracking-issue.ts
- project-graphql.ts
- time-ledger.ts
- jira-time.ts
- scoped-reads.ts
- service-health.ts
- workflow-log/capture.ts
- cost-ledger.ts
- .emit
- session-context-client.ts
- connectWith
- contracts/write-identity.ts
- exercise.cjs
- redact-evidence.ts
- writer-admission.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- shared.ts
- poll-timings.ts
- retired-completion.ts
- features/workflow.ts
- offices.ts
- retire-history.ts
- recorded-gh-command.ts
- readBoundedNoFollowSync
- goal-reporting.ts
- plans.cjs
- coordination-pump.ts
- app-config.ts
- work.ts
- useOfficePreferences.ts
- .open
- bot-redo/reconcile.ts
- highestStableAtLeast
- command-registry.ts
- session-scope.ts
- common.cjs
- handover-cms.ts
- source-review-boundary.ts
- validTicket
- record-push.ts
- bot-redo/request.ts
- enrollment-gate.ts
- features/publication.ts
- unit-test-scope.mjs
- admit.ts
- ref_node_child_process
- provider-evidence.ts
- control-store.ts
- DeploymentFence
- retired-links.cjs
- notifications.ts
- assignment-prompt.ts
- packed-consumer-pnpm.ts
- workflow-audit/audit.ts
- inspect.ts
- failed-native-archive.ts
- release-marker-policy.ts
- restoreInPlace
- failed-native-files.ts
- telemetry.ts
- reply.ts
- move-aside.ts
- resolve-recipient.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- checkpoint-completion.ts
- push-credentials.ts
- requestBotRedo
- retired-links.cjs
- qa-plan-retry.ts
- ref_zod
- interrupted-work-recovery.ts
- route-entry.ts
- retrospective-prompt.ts
- SessionBridge
- wait-idle.ts
- transport.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- reuse-quality.mjs
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
2. `TicketJob` - 468 edges
3. `digest()` - 405 edges
4. `GitHubDelivery` - 252 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 170 edges
9. `StageResult` - 158 edges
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

## Communities (224 total, 8 thin omitted)

### Community 0 - "Ticket"
Cohesion: 0.04
Nodes (69): finishedSubjectResolution(), carriedNotRepeated(), changeScopeNote(), Scoped, intakeMembership(), JiraOperations, jiraReadbackPrompt(), jiraTransitionPrompt() (+61 more)

### Community 1 - "plan-handoff.ts"
Cohesion: 0.16
Nodes (26): acceptPlanRequest(), assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs(), planBinding(), planningCandidate(), planWorker() (+18 more)

### Community 2 - "delivery-authority.ts"
Cohesion: 0.04
Nodes (111): quotaEffects(), expiredRefusal(), quotaObserver(), readWriterReceipts(), read(), requireAssignedCandidate(), writer(), pendingQuotaWriter() (+103 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (93): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+85 more)

### Community 4 - "StageResult"
Cohesion: 0.05
Nodes (117): reviewedImplementer(), scratchInstructions(), effectiveParkPickup(), decisionMarker(), HarnessPark, recordMetadataPark(), admitTechnicalReviewPark(), publishTechnicalReviewPark() (+109 more)

### Community 5 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (44): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+36 more)

### Community 6 - "github-delivery.ts"
Cohesion: 0.03
Nodes (155): BasePreflightBoardRetry, checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), verifySuccessorRun() (+147 more)

### Community 7 - "index.tsx"
Cohesion: 0.07
Nodes (73): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), authors, FeatureConversation(), QuestionRound(), BrainSuggestions(), save() (+65 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (75): restartStoppedWriters(), unchangedSinceAccepted(), coveredAuthority(), dependencyEligibility(), canonical(), displayBySubject(), redactEvidence(), assessResumes() (+67 more)

### Community 9 - "observed.ts"
Cohesion: 0.05
Nodes (84): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), officeKnowledgeSnapshot(), lessonInProject() (+76 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (100): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), learningDigest() (+92 more)

### Community 11 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (100): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+92 more)

### Community 13 - "App.tsx"
Cohesion: 0.05
Nodes (57): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+49 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (95): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+87 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (80): waitingStep(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+72 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (92): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+84 more)

### Community 17 - ".activeClaims"
Cohesion: 0.15
Nodes (21): idle(), OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+13 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (86): effectIdGuard(), admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+78 more)

### Community 19 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (87): currentOutbox(), requeueSpentPreflight(), cleanupDeliveryScratch(), retryCandidateCleanup(), rejectStalePromotions(), disqualifiedPlacements, initialBacklogStatus(), confirmedGone() (+79 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.04
Nodes (96): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), AssignmentKnowledge() (+88 more)

### Community 21 - "handsOff"
Cohesion: 0.05
Nodes (101): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+93 more)

### Community 22 - "statusField"
Cohesion: 0.08
Nodes (63): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), Lane (+55 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (105): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+97 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.06
Nodes (61): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists() (+53 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.05
Nodes (84): PublicationReceipt, humanDefaultAssignee(), changeDigest(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+76 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (61): original(), BaselineClaim, readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+53 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (71): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+63 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (71): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+63 more)

### Community 29 - "Conversation.tsx"
Cohesion: 0.07
Nodes (48): ChatMarkdown(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText(), BrainDrawer() (+40 more)

### Community 30 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (43): CommentReceipt, bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialWork() (+35 more)

### Community 31 - "security.ts"
Cohesion: 0.07
Nodes (50): archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+42 more)

### Community 32 - ".getEffect"
Cohesion: 0.05
Nodes (71): maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), coveredIssueReadback(), closure() (+63 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.09
Nodes (36): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerOf(), deployCommand() (+28 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (73): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+65 more)

### Community 35 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (28): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), GITHUB_ISSUE_SKILL, sanitizeObject(), comparable(), EvidenceOutcome, recordRunEvidence(), resolveModelRoute() (+20 more)

### Community 36 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (37): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+29 more)

### Community 37 - "agents.ts"
Cohesion: 0.03
Nodes (92): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+84 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (61): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 39 - "github-context.ts"
Cohesion: 0.08
Nodes (52): removeAdoptedClone(), namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+44 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.12
Nodes (16): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, sealed, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance() (+8 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.10
Nodes (40): GitHubAppConfig, RollbackEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+32 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (59): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), Origin, prepareSuggestion() (+51 more)

### Community 43 - "currentAssignment"
Cohesion: 0.02
Nodes (265): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), draftNoteIds(), Job, lastBefore(), leadOpenIds() (+257 more)

### Community 44 - "link-draft-issue.ts"
Cohesion: 0.08
Nodes (45): Execute, installDependencies(), major(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), withHarnessWork() (+37 more)

### Community 45 - "index.ts"
Cohesion: 0.04
Nodes (87): alertScanHealth(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, resumeSwitch(), close() (+79 more)

### Community 46 - "brain/brain-maintenance.ts"
Cohesion: 0.11
Nodes (23): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+15 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 48 - "dependencies.ts"
Cohesion: 0.12
Nodes (40): notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding(), adoptedQuotaWriter(), deliveryHumanHeld(), incompleteDeliveryWriters() (+32 more)

### Community 49 - "deploy.ts"
Cohesion: 0.07
Nodes (81): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), controllerStartFailure(), abandon() (+73 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+58 more)

### Community 54 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (23): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER (+15 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (52): admissionBlocker(), automaticPickupStatus(), promotionWait(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+44 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (65): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+57 more)

### Community 57 - "private-draft.ts"
Cohesion: 0.14
Nodes (48): commandFeature(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure(), automaticEnabled(), automaticFeature() (+40 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.04
Nodes (161): retryRead(), resumeLinkedDelivery(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+153 more)

### Community 59 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (86): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+78 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (51): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved() (+43 more)

### Community 61 - "incidents.ts"
Cohesion: 0.08
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), fingerprint() (+41 more)

### Community 62 - "Execute"
Cohesion: 0.27
Nodes (4): boundedOutput(), HistoryBudget, moveBranch(), Execute

### Community 63 - "call-scope.ts"
Cohesion: 0.06
Nodes (57): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+49 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.08
Nodes (45): rehearsal(), replayTime, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, compareBoundary() (+37 more)

### Community 65 - ".transaction"
Cohesion: 0.10
Nodes (21): reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), canReleaseOrdinary(), offerOrdinaryRelease(), QuestionOwnership (+13 more)

### Community 66 - "HistoryRefusal"
Cohesion: 0.08
Nodes (55): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+47 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.16
Nodes (19): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), nativeDeliveryResolved() (+11 more)

### Community 68 - "pr-observation-shape.ts"
Cohesion: 0.16
Nodes (22): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR() (+14 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 70 - "engine.ts"
Cohesion: 0.06
Nodes (17): noQuotaHold, ResumeProject, AzureMonitor, ContinuationIO, nativeIO, assertCandidateIdle(), Read, checkMail() (+9 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (37): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), includeBody() (+29 more)

### Community 72 - "GitHubDelivery"
Cohesion: 0.06
Nodes (37): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+29 more)

### Community 73 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (52): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+44 more)

### Community 74 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (24): summary, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), deskBlockerSummary() (+16 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.07
Nodes (70): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+62 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (28): knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode (+20 more)

### Community 78 - "subjectKey"
Cohesion: 0.11
Nodes (31): dismissalLapse(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS (+23 more)

### Community 79 - "run-accounting.ts"
Cohesion: 0.08
Nodes (45): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens (+37 more)

### Community 80 - "quota/reconcile.ts"
Cohesion: 0.12
Nodes (24): readQuotaCandidate(), readQuotaEffects(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision() (+16 more)

### Community 81 - "change-scope.ts"
Cohesion: 0.08
Nodes (42): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+34 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (58): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationEvidence() (+50 more)

### Community 84 - "knowledge.ts"
Cohesion: 0.04
Nodes (116): knowledgeActivity(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+108 more)

### Community 85 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (23): deliveryMetrics(), median(), learningMetrics(), RollupResult, lastFriday(), ROLLUP_HISTORY, rollupDue(), RollupHooks (+15 more)

### Community 86 - "daily-cto.ts"
Cohesion: 0.08
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt() (+26 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (34): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands() (+26 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (22): sourceGap, receipt, recheckProof(), sourceRechecked(), sourceStop(), accessibilitySources(), Project, assertSourceReviewCommand() (+14 more)

### Community 89 - "local-config.ts"
Cohesion: 0.07
Nodes (50): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope() (+42 more)

### Community 90 - "Role"
Cohesion: 0.12
Nodes (34): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+26 more)

### Community 91 - "InspectorContent.tsx"
Cohesion: 0.08
Nodes (58): ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody, views (+50 more)

### Community 92 - "jiraBinding"
Cohesion: 0.17
Nodes (5): contentSchema(), JiraIssuePublisher, descriptionPreimage(), plain(), publicationDescription()

### Community 93 - "service-plist.ts"
Cohesion: 0.14
Nodes (25): BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare(), parts(), satisfiesRange() (+17 more)

### Community 94 - "github-proof.ts"
Cohesion: 0.20
Nodes (10): file, run, runs, safeComparison(), sha, time, positive, PublisherRecovery (+2 more)

### Community 95 - "features.ts"
Cohesion: 0.20
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+10 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 97 - "routing.ts"
Cohesion: 0.11
Nodes (23): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+15 more)

### Community 98 - "admit.ts"
Cohesion: 0.12
Nodes (29): beginAttempt(), completed(), Approach, cases, excerpts, expected, grade(), readRecovery() (+21 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.20
Nodes (22): matchesCoveredCloseIntent(), HistorySource, landedFix(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers() (+14 more)

### Community 100 - "trial-packet.ts"
Cohesion: 0.10
Nodes (27): QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, approvedEntry(), AppTrialPacket (+19 more)

### Community 101 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 102 - "process.ts"
Cohesion: 0.04
Nodes (91): [id, job, ...extra], project, plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords() (+83 more)

### Community 103 - "Offices"
Cohesion: 0.12
Nodes (10): connectInitiative(), hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, recoveryReadProject() (+2 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.09
Nodes (34): Attempt, correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers() (+26 more)

### Community 105 - "outbox.ts"
Cohesion: 0.06
Nodes (53): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+45 more)

### Community 106 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (45): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned() (+37 more)

### Community 107 - "scan.ts"
Cohesion: 0.05
Nodes (89): checkProvenance(), carry(), Source, Checks, ChecksForHead, labels, Observation, observations() (+81 more)

### Community 108 - "features.ts"
Cohesion: 0.09
Nodes (27): DELAYS, MAX_EXECUTIONS, MAX_REPLANS, normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument (+19 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 111 - "ControlStore"
Cohesion: 0.15
Nodes (10): DailyCTO, EvidenceRequestConflict, reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING, waitingReport() (+2 more)

### Community 112 - "provider-observation.ts"
Cohesion: 0.11
Nodes (32): nextAttemptAt(), az(), correlatedBuild(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+24 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 114 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (20): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+12 more)

### Community 115 - "projectPolicy"
Cohesion: 0.07
Nodes (53): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+45 more)

### Community 116 - "indeterminate"
Cohesion: 0.09
Nodes (33): ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 117 - "admit.ts"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 119 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (33): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+25 more)

### Community 121 - "process.ts"
Cohesion: 0.09
Nodes (33): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+25 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "model-launches/inventory.ts"
Cohesion: 0.10
Nodes (27): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+19 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "conversations/slack.ts"
Cohesion: 0.13
Nodes (16): comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema (+8 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.23
Nodes (16): quotaReplayBlocker(), writerRestartInstruction(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter(), stoppedWriterRun() (+8 more)

### Community 128 - "result.ts"
Cohesion: 0.11
Nodes (22): MONTHS, providerLimit(), catalog, exec, initialCatalog(), name, namespace, codexHome() (+14 more)

### Community 129 - "original-git.ts"
Cohesion: 0.13
Nodes (35): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+27 more)

### Community 130 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 131 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (93): coveredSubjects(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+85 more)

### Community 132 - "project-graphql.ts"
Cohesion: 0.05
Nodes (109): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+101 more)

### Community 133 - "time-ledger.ts"
Cohesion: 0.30
Nodes (10): publishableEntry(), settlementPending(), superseded(), syncing, clearUnsent(), markUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.09
Nodes (45): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+37 more)

### Community 135 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 136 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+15 more)

### Community 137 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (21): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image() (+13 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - ".emit"
Cohesion: 0.06
Nodes (56): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), admitPublisherRecovery(), bindDiscoveryResume(), DiscoveryResumeInput (+48 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 142 - "contracts/write-identity.ts"
Cohesion: 0.40
Nodes (9): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), SelectedWriter, PatchObservation, PatchSnapshot (+1 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), ResumeArrivalsInput, absent(), NEVER_ENABLED (+7 more)

### Community 145 - "writer-admission.ts"
Cohesion: 0.24
Nodes (23): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+15 more)

### Community 146 - "routing.cjs"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 150 - "shared.ts"
Cohesion: 0.03
Nodes (174): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), outputs, quotaOriginal(), originalQuotaReceipts() (+166 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "retired-completion.ts"
Cohesion: 0.18
Nodes (15): brainCheckpointCompletion(), publishedWorkCleanedUp(), completion, digest, file, followup, pr, publicPath (+7 more)

### Community 153 - "features/workflow.ts"
Cohesion: 0.08
Nodes (54): approveFeature(), createFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+46 more)

### Community 154 - "offices.ts"
Cohesion: 0.11
Nodes (10): ConversationRetry, reconcileConversation(), discoveryPrompt(), planPrompt(), planningContext(), QuestionNotifications, DELIVERY_CONCURRENCY, FEATURE_PLANNING (+2 more)

### Community 155 - "retire-history.ts"
Cohesion: 0.23
Nodes (11): FailedNativeOwnership, readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent, records(), retireIncompleteHistory() (+3 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "readBoundedNoFollowSync"
Cohesion: 0.22
Nodes (14): done(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+6 more)

### Community 158 - "goal-reporting.ts"
Cohesion: 0.12
Nodes (29): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+21 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "coordination-pump.ts"
Cohesion: 0.12
Nodes (27): MergeNotifications, reconcileNoticeConfirmations(), dependencyCompletionKey(), observePrerequisites(), captureDeliveryFailures(), BrainFollowup, checkpointOutcome(), Outcome (+19 more)

### Community 161 - "app-config.ts"
Cohesion: 0.16
Nodes (19): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+11 more)

### Community 162 - "work.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 163 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 164 - ".open"
Cohesion: 0.09
Nodes (20): checkpointLabel(), PartRow, partSize(), StateParts, initialSnapshot(), initializeStoreSchema(), StoreTiming, StoreTimings (+12 more)

### Community 165 - "bot-redo/reconcile.ts"
Cohesion: 0.17
Nodes (28): belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), RedoPayload (+20 more)

### Community 166 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 167 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 168 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): claudeScopeParser(), claudeSessionScope(), LiveSession, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "record-push.ts"
Cohesion: 0.23
Nodes (12): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+4 more)

### Community 174 - "bot-redo/request.ts"
Cohesion: 0.16
Nodes (20): REBASE, rebaseArgs(), rebaseComment(), checkboxArgs(), checkedBox(), renovateControl(), readBackRedo(), assertRedoRoute() (+12 more)

### Community 175 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (30): deliveryIntakeBlocker(), intakeControls(), closingCandidates(), compatible(), issueKey(), validatePrerequisites(), approvedDelivery(), bindDelivery() (+22 more)

### Community 176 - "features/publication.ts"
Cohesion: 0.18
Nodes (9): featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureWorkflow, EffectUncertainError (+1 more)

### Community 177 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 178 - "admit.ts"
Cohesion: 0.11
Nodes (30): controller, messages, account(), codexRevision(), emailAddress, expiration(), admit(), active() (+22 more)

### Community 179 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 180 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 181 - "control-store.ts"
Cohesion: 0.12
Nodes (10): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), checkpointMeasurement(), HEARTBEAT_GAP_MS (+2 more)

### Community 182 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "notifications.ts"
Cohesion: 0.14
Nodes (15): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+7 more)

### Community 185 - "assignment-prompt.ts"
Cohesion: 0.19
Nodes (17): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+9 more)

### Community 187 - "workflow-audit/audit.ts"
Cohesion: 0.19
Nodes (18): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+10 more)

### Community 188 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 189 - "failed-native-archive.ts"
Cohesion: 0.23
Nodes (17): dailyCheckpointRoute(), projectById(), checkFailedNative(), completedClaim(), failedNativeScope(), historicalHold, inventory(), priorCase() (+9 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-files.ts"
Cohesion: 0.11
Nodes (18): author, card, checkout, comment, commit, failure, final, initial (+10 more)

### Community 193 - "telemetry.ts"
Cohesion: 0.07
Nodes (46): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPricedModels(), codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF (+38 more)

### Community 194 - "reply.ts"
Cohesion: 0.25
Nodes (14): Rejection, boundFormatFailure(), Choice, choice(), choiceWord, explanation, format, hasSingleCodedAnswer() (+6 more)

### Community 195 - "move-aside.ts"
Cohesion: 0.19
Nodes (21): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+13 more)

### Community 196 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (31): qualify(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+23 more)

### Community 199 - "checkpoint-completion.ts"
Cohesion: 0.18
Nodes (11): ActionFact, harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), coverageSchema, nativeReadbackOwner() (+3 more)

### Community 200 - "push-credentials.ts"
Cohesion: 0.42
Nodes (8): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), CommandOptions

### Community 201 - "requestBotRedo"
Cohesion: 0.33
Nodes (13): observeFailedMergeChecks(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), botOf(), nativeLinked() (+5 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 204 - "ref_zod"
Cohesion: 0.18
Nodes (6): Fetch, NpmPublication, statementSchema, commit, comparison, sha

### Community 205 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 206 - "route-entry.ts"
Cohesion: 0.36
Nodes (8): ActiveEntry, RouteEntry, trialExpectedState(), canonicalDigest(), canonicalJson(), entryDigest(), rollbackDigest(), RouteBinding

### Community 207 - "retrospective-prompt.ts"
Cohesion: 0.39
Nodes (6): brainMaintenance(), PUBLICATION_EVIDENCE, BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT

### Community 209 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 210 - "transport.ts"
Cohesion: 0.16
Nodes (14): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap (+6 more)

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

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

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

- **Why does `Store` connect `shared.ts` to `Ticket`, `plan-handoff.ts`, `delivery-authority.ts`, `StageResult`, `closeout-recovery.ts`, `github-delivery.ts`, `resume-arrivals.ts`, `observed.ts`, `run-retrospective.ts`, `it-request.ts`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `sanitize`, `.activeClaims`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `handsOff`, `statusField`, `incidents/routes.ts`, `MapView.tsx`, `source-review-evidence.ts`, `judge-resumes.ts`, `.save`, `trial-pr-edit.ts`, `security.ts`, `.getEffect`, `review-dependencies.ts`, `worker-runtime.ts`, `conversations/conversations.ts`, `agents.ts`, `github-context.ts`, `route-activation.ts`, `retrospective-subject.ts`, `currentAssignment`, `link-draft-issue.ts`, `index.ts`, `brain/brain-maintenance.ts`, `identity-runtime.ts`, `dependencies.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `private-draft.ts`, `metadata-context.ts`, `admit-improvement.ts`, `scheduled-captures.ts`, `.transaction`, `HistoryRefusal`, `it-specialist.ts`, `engine.ts`, `pr-observation-graphql.ts`, `GitHubDelivery`, `OfficeSnapshot`, `ServiceHealthPanel.tsx`, `marker-correction.ts`, `source-review-evidence.ts`, `subjectKey`, `run-accounting.ts`, `quota/reconcile.ts`, `change-scope.ts`, `investigations/ledger.ts`, `knowledge.ts`, `weekly-rollup.ts`, `daily-cto.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `jiraBinding`, `promotion-pr.ts`, `routing.ts`, `covered-alert/observe.ts`, `trial-packet.ts`, `process.ts`, `Offices`, `hours-history.ts`, `outbox.ts`, `provider-observation.ts`, `session-bridge.ts`, `controller-runtime.ts`, `projectPolicy`, `indeterminate`, `admit.ts`, `scheduler.ts`, `original-evidence.ts`, `conversations/slack.ts`, `restart-writer.ts`, `original-git.ts`, `proof-comment.ts`, `tracking-issue.ts`, `project-graphql.ts`, `time-ledger.ts`, `jira-time.ts`, `scoped-reads.ts`, `.emit`, `redact-evidence.ts`, `writer-admission.ts`, `routing.cjs`, `time-scope.ts`, `retired-completion.ts`, `features/workflow.ts`, `offices.ts`, `retire-history.ts`, `readBoundedNoFollowSync`, `goal-reporting.ts`, `coordination-pump.ts`, `.open`, `bot-redo/reconcile.ts`, `bot-redo/request.ts`, `enrollment-gate.ts`, `features/publication.ts`, `control-store.ts`, `notifications.ts`, `assignment-prompt.ts`, `inspect.ts`, `failed-native-archive.ts`, `move-aside.ts`, `maintenance/maintenance.ts`, `checkpoint-completion.ts`, `interrupted-work-recovery.ts`, `SessionBridge`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `Ticket` be split into smaller, more focused modules?**
  _Cohesion score 0.04479283314669653 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `RecoveryReadEvidence` to `recovery-read-scope.ts`, `routing.cjs`, `assignment-poll.ts`, `rate-limit-samples.ts`, `call-scope.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `delivery-authority.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04214765100671141 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `plan-handoff.ts`, `delivery-authority.ts`, `tracking-issue.ts`, `project-graphql.ts`, `StageResult`, `github-delivery.ts`, `proof-comment.ts`, `resume-arrivals.ts`, `original-git.ts`, `run-retrospective.ts`, `closeout-recovery.ts`, `OfficeSnapshot`, `delivery-retry.ts`, `sanitize`, `writer-admission.ts`, `metadata-recheck-cards.ts`, `assignment-poll.ts`, `officeTime`, `handsOff`, `statusField`, `goal-reporting.ts`, `.getEffect`, `coordination-pump.ts`, `bot-redo/reconcile.ts`, `github-context.ts`, `retrospective-subject.ts`, `currentAssignment`, `link-draft-issue.ts`, `bot-redo/request.ts`, `enrollment-gate.ts`, `dependencies.ts`, `observe-github-merges.ts`, `stopped-record.ts`, `metadata-context.ts`, `scheduled-captures.ts`, `inspect.ts`, `call-scope.ts`, `HistoryRefusal`, `move-aside.ts`, `it-specialist.ts`, `checkpoint-completion.ts`, `GitHubDelivery`, `requestBotRedo`, `marker-correction.ts`, `interrupted-work-recovery.ts`, `quota/reconcile.ts`, `knowledge.ts`, `InspectorContent.tsx`, `github-proof.ts`, `routing.ts`, `covered-alert/observe.ts`, `outbox.ts`, `recovery-read-scope.ts`, `scan.ts`, `scheduler.ts`, `original-evidence.ts`, `readiness/failed-check-diagnosis.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07107264621033307 - nodes in this community are weakly interconnected._
- **Should `StageResult` be split into smaller, more focused modules?**
  _Cohesion score 0.04634581105169341 - nodes in this community are weakly interconnected._