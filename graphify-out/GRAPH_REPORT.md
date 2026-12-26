# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2044 files · ~920,629 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11195 nodes · 52583 edges · 224 communities (212 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5dfd4527`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- agents.ts
- accept-stage-result.ts
- currentAssignment
- cx
- StageResult
- board-preflight.ts
- github-delivery.ts
- index.tsx
- resume-arrivals.ts
- Button
- run-retrospective.ts
- it-request.ts
- OfficeSnapshot
- security.ts
- delivery-retry.ts
- ticket-stage-runner.ts
- Role
- failed-native-archive.ts
- metadata-recheck-cards.ts
- jira-to-do.ts
- MapView.tsx
- handsOff
- lesson-selection.ts
- display-check.ts
- ref_node_fs
- EffectIntent
- source-review-evidence.ts
- judge-resumes.ts
- .save
- knowledge.ts
- trial-pr-edit.ts
- engine.ts
- Execute
- ref_zod
- review-dependencies.ts
- assignment-poll.ts
- sanitize
- qa/assignment.ts
- conversations/conversations.ts
- activeEffectId
- source-scan-archive.ts
- route-activation.ts
- retrospective-subject.ts
- holdReason
- effect.ts
- index.ts
- retry-entry.ts
- identity-runtime.ts
- dependencies.ts
- deploy.ts
- observe-github-merges.ts
- cms-handoff/capture.ts
- credential-spans.ts
- stopped-record.ts
- model-launches/inventory.ts
- scheduled-captures.ts
- blocker-followups.ts
- private-draft.ts
- metadata-context.ts
- file-lesson-issue.ts
- scheduled-captures.ts
- incidents.ts
- worker-runtime.ts
- recovery-read-scope.ts
- telemetry/subscription/boundary.ts
- vendor-issue.ts
- history-budget.ts
- it-specialist.ts
- jiraBinding
- snapshot-stores.ts
- Store
- pr-observation-graphql.ts
- JiraIssuePublisher
- officeTime
- github.ts
- archive-plan.cjs
- marker-correction.ts
- source-review-evidence.ts
- incidents/routes.ts
- quota-writer-attribution.ts
- cms-handoff/ledger.ts
- stage-result-schema.ts
- investigations/ledger.ts
- RecoveryReadEvidence
- checkedProjectKey
- write-boundary.ts
- goal-reviews.ts
- pre-tool-vendor-readback.ts
- source-review-boundary.ts
- projects.ts
- PeoplePanel.tsx
- TelemetryPanel.tsx
- brain/brain-maintenance.ts
- deploy-plan.ts
- run.ts
- replay.ts
- promotion-pr.ts
- StageResult
- admit.ts
- covered-alert/observe.ts
- accessibility-sources.ts
- http/context.ts
- evidence-digest.ts
- draft-provenance.ts
- hours-history.ts
- shared.ts
- plan-competition.ts
- work-results.ts
- repair.ts
- source-scan-archive.ts
- credential-spans.ts
- daily-cto.ts
- workflow-audit/audit.ts
- session-bridge.ts
- server/cli.ts
- cms-source-coverage.ts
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
- destination.ts
- restart-writer.ts
- easternDay
- original-git.ts
- proof-comment.ts
- tracking-issue.ts
- project-graphql.ts
- telemetry/report.ts
- jira-time.ts
- scoped-reads.ts
- service-health.ts
- transport.ts
- cost-ledger.ts
- http/commands.ts
- session-context-client.ts
- it-report.ts
- contracts/write-identity.ts
- exercise.cjs
- resume-control.ts
- writer-admission.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- config.ts
- poll-timings.ts
- time-ledger.ts
- features/workflow.ts
- copy.ts
- .transaction
- recorded-gh-command.ts
- wiki-check.ts
- cto-collector.ts
- plans.cjs
- coordination.ts
- reviews.ts
- work.ts
- SoundPlayer
- Offices
- bot-redo/request.ts
- cms-handoff/selection.ts
- command-registry.ts
- session-scope.ts
- common.cjs
- windowFor
- push-destination.ts
- validTicket
- card-read.ts
- QuestionNotifications
- SessionBridge
- state-parts.ts
- unit-test-scope.mjs
- admit.ts
- ref_node_child_process
- provider-evidence.ts
- time-readback.ts
- DeploymentFence
- retired-links.cjs
- wait-idle.ts
- packed-consumer-pnpm.ts
- vendor-issue-operator.ts
- bareSpans
- release-marker-policy.ts
- restoreInPlace
- office-authors.ts
- run-accounting.ts
- result.ts
- retire-backlogged.ts
- resolve-recipient.ts
- reuse-quality.mjs
- maintenance/maintenance.ts
- record-push.ts
- retired-links.cjs
- incident-command.ts
- weekly-rollup.ts
- landed-fix.ts
- original-cache.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- dependabot-tracker-timeline.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- json-layers.ts
- bare-value.ts
- reuse-quality.mjs
- OfficeConfigView.tsx
- session-snapshot-cleanup.ts
- source-comparison-packet.ts
- scan.ts
- board-write.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 778 edges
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
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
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

## Communities (224 total, 12 thin omitted)

### Community 0 - "agents.ts"
Cohesion: 0.03
Nodes (142): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP (+134 more)

### Community 1 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (87): currentBoundWorker(), OPEN_FINDINGS_STOP, DECISION_KINDS, needsDecision(), assertRefusalBinding(), assertRefusalInputs(), candidateMatches(), Refusal (+79 more)

### Community 2 - "currentAssignment"
Cohesion: 0.04
Nodes (120): readBoundResult(), inspect(), unsettledFor(), pendingQuotaWriter(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota() (+112 more)

### Community 3 - "cx"
Cohesion: 0.08
Nodes (53): createConversationDrafts(), BrainDrawer(), LessonCard(), LessonShape(), Actions, LessonGroup(), RelatedLessons(), lessonsView() (+45 more)

### Community 4 - "StageResult"
Cohesion: 0.04
Nodes (142): reviewedImplementer(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, hash (+134 more)

### Community 5 - "board-preflight.ts"
Cohesion: 0.10
Nodes (58): hasOrdinaryLaneWrite(), guardBoardMerge(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation() (+50 more)

### Community 6 - "github-delivery.ts"
Cohesion: 0.02
Nodes (207): BasePreflightBoardRetry, readBoundRecovery(), identity, input, publishedConflict(), file, run, runs (+199 more)

### Community 7 - "index.tsx"
Cohesion: 0.04
Nodes (96): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, ImplementationContinuation, ImplementationContinuationInput (+88 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (67): coveredAuthority(), dependencyEligibility(), canonical(), displayBySubject(), checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+59 more)

### Community 9 - "Button"
Cohesion: 0.04
Nodes (127): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), officeDate(), checkpointWorkHistory(), Conversation(), send(), ConversationDraft (+119 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (106): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), captureLearning(), recordLearningOpportunity(), baselined() (+98 more)

### Community 11 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (124): WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction(), activity (+116 more)

### Community 13 - "security.ts"
Cohesion: 0.08
Nodes (42): githubPRDescription(), buildUrl(), prUrl(), readInPairs(), implementationPreview(), implementationContinuationRoute(), ProviderPR, readAzurePRs() (+34 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (50): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+42 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (80): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+72 more)

### Community 16 - "Role"
Cohesion: 0.06
Nodes (103): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+95 more)

### Community 17 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (47): decideImplementation(), ImplementationDecision, OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership() (+39 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (93): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+85 more)

### Community 19 - "jira-to-do.ts"
Cohesion: 0.20
Nodes (17): enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows() (+9 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.03
Nodes (103): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+95 more)

### Community 21 - "handsOff"
Cohesion: 0.06
Nodes (94): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+86 more)

### Community 22 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (53): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+45 more)

### Community 23 - "display-check.ts"
Cohesion: 0.05
Nodes (87): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+79 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (55): ghConfigIsCurrent(), INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest, document (+47 more)

### Community 25 - "EffectIntent"
Cohesion: 0.12
Nodes (20): Write, FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+12 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (62): original(), BaselineClaim, assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+54 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (63): sourceVersions(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, AWS_KEY_ID (+55 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (65): settleNotLanded(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document() (+57 more)

### Community 29 - "knowledge.ts"
Cohesion: 0.09
Nodes (36): learningSignals(), LessonBrainAudit, LessonBrainOverlap, LookupJournal, recordAcceptedKnowledge(), recordCitations(), sameSubject(), acceptedCheckpointResult() (+28 more)

### Community 30 - "trial-pr-edit.ts"
Cohesion: 0.08
Nodes (69): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+61 more)

### Community 31 - "engine.ts"
Cohesion: 0.05
Nodes (37): ResumeProject, az(), AzureMonitor, correlatedBuild(), JiraOperations, enableNightly(), drainMaintenance(), reconcileMaintenance() (+29 more)

### Community 32 - "Execute"
Cohesion: 0.18
Nodes (21): Execute, commentAuthor(), readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane() (+13 more)

### Community 33 - "ref_zod"
Cohesion: 0.07
Nodes (64): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+56 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (68): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+60 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (73): observeCoveredAlert(), fixedPrewriter(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), stoppedReviewKeys(), adoptDependabot(), Attempt (+65 more)

### Community 36 - "sanitize"
Cohesion: 0.04
Nodes (79): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput (+71 more)

### Community 37 - "qa/assignment.ts"
Cohesion: 0.13
Nodes (24): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+16 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+55 more)

### Community 39 - "activeEffectId"
Cohesion: 0.15
Nodes (32): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+24 more)

### Community 40 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (19): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+11 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (65): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+57 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.11
Nodes (36): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+28 more)

### Community 43 - "holdReason"
Cohesion: 0.03
Nodes (240): recoverCTOInput(), cleanupDeliveryScratch(), resumeParked(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+232 more)

### Community 44 - "effect.ts"
Cohesion: 0.03
Nodes (117): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+109 more)

### Community 45 - "index.ts"
Cohesion: 0.07
Nodes (45): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+37 more)

### Community 46 - "retry-entry.ts"
Cohesion: 0.13
Nodes (28): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+20 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+18 more)

### Community 48 - "dependencies.ts"
Cohesion: 0.12
Nodes (35): notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), adoptedQuotaWriter(), incompleteDeliveryWriters(), originalAlertClaimRows(), compatible(), DependencyStores (+27 more)

### Community 49 - "deploy.ts"
Cohesion: 0.07
Nodes (59): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+51 more)

### Community 50 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 51 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (37): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+29 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (52): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+44 more)

### Community 54 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (54): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), enrolled(), assessmentSignal() (+46 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (58): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), droppedRetrospectiveSource() (+50 more)

### Community 57 - "private-draft.ts"
Cohesion: 0.13
Nodes (41): discoveryPrompt(), planPrompt(), readEvidence(), planningContext(), stageBudget(), confirmBrief(), FeaturePlanningBindings, FeaturePlanningConfig (+33 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.04
Nodes (151): resumeLinkedDelivery(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+143 more)

### Community 59 - "file-lesson-issue.ts"
Cohesion: 0.06
Nodes (81): discoveredAuthor(), writerRefused(), writerSuccessor(), proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+73 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (48): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), vendorReadbackConversationHistory(), gateRegisteredDelivery() (+40 more)

### Community 61 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), ProjectObservation (+44 more)

### Community 62 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (87): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+79 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.04
Nodes (108): quotaLinkedPR(), openPullInventory(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows() (+100 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.08
Nodes (45): examples(), rehearsal(), replayTime, trace(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+37 more)

### Community 65 - "vendor-issue.ts"
Cohesion: 0.14
Nodes (23): closingPull(), assignProducedIssue(), ProducedIssue, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), candidateOwner() (+15 more)

### Community 66 - "history-budget.ts"
Cohesion: 0.07
Nodes (42): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+34 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.13
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+13 more)

### Community 68 - "jiraBinding"
Cohesion: 0.05
Nodes (84): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+76 more)

### Community 69 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 70 - "Store"
Cohesion: 0.05
Nodes (31): JiraFeaturePublisher, deliveryHints(), safe(), versions(), Result, Assessment, PublishedPR, Clock (+23 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 72 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 73 - "officeTime"
Cohesion: 0.08
Nodes (65): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, labels (+57 more)

### Community 74 - "github.ts"
Cohesion: 0.07
Nodes (38): boardReadFailure(), refusedByRateLimit(), withGitHubOperation(), GitHubMonitor, Field, issueBoardValue(), Option, Project (+30 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction.ts"
Cohesion: 0.07
Nodes (70): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+62 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (53): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), grant, harperGrant(), harperProfile(), profiles, SuggestionText (+45 more)

### Community 78 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (54): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+46 more)

### Community 79 - "quota-writer-attribution.ts"
Cohesion: 0.13
Nodes (24): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+16 more)

### Community 80 - "cms-handoff/ledger.ts"
Cohesion: 0.16
Nodes (20): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+12 more)

### Community 81 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (35): ApproachSchema, declaredReviewInputSchema, compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings (+27 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (45): acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, finishedSubjectResolution(), investigationFollowUpRequest() (+37 more)

### Community 84 - "checkedProjectKey"
Cohesion: 0.06
Nodes (89): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+81 more)

### Community 85 - "write-boundary.ts"
Cohesion: 0.12
Nodes (25): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, githubIdentity() (+17 more)

### Community 86 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+12 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 88 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 89 - "projects.ts"
Cohesion: 0.03
Nodes (110): project, [projectId, jobId, ...extra], [id, job, ...extra], project, bindLegacyRetries(), LEGACY_LIMIT, AlertContext, AUTO_ADOPT_BOTS (+102 more)

### Community 90 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (40): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+32 more)

### Community 92 - "brain/brain-maintenance.ts"
Cohesion: 0.17
Nodes (13): BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES, neverStarted() (+5 more)

### Community 93 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (41): runningRevision(), runningRevision(), ROOT, runtimeRevision(), ActiveRelease, BUILD_ENV, buildRelease(), BuildReleaseOptions (+33 more)

### Community 94 - "run.ts"
Cohesion: 0.22
Nodes (14): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+6 more)

### Community 95 - "replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 97 - "StageResult"
Cohesion: 0.09
Nodes (29): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), acceptableRefusedQA(), refusedByGate() (+21 more)

### Community 98 - "admit.ts"
Cohesion: 0.08
Nodes (39): beginAttempt(), completed(), Approach, caseIds(), cases, CaseSet, excerpt(), excerpts (+31 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (39): OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert() (+31 more)

### Community 100 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (26): disqualifiedPlacements, initialBacklogStatus(), GitHubOperations, boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), Finding (+18 more)

### Community 101 - "http/context.ts"
Cohesion: 0.20
Nodes (6): ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 102 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift(), RequirementPostimage

### Community 103 - "draft-provenance.ts"
Cohesion: 0.07
Nodes (42): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+34 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.17
Nodes (21): withWriteCredential(), Finding, spentHours(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+13 more)

### Community 105 - "shared.ts"
Cohesion: 0.03
Nodes (141): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction() (+133 more)

### Community 106 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 107 - "work-results.ts"
Cohesion: 0.10
Nodes (32): Source, event(), undated(), check, Coverage, digest, feed, finding (+24 more)

### Community 108 - "repair.ts"
Cohesion: 0.16
Nodes (30): jobTimes(), JobTimes, acceptedWriter(), completedAfter(), commit, hash(), delivery(), FindingStatus (+22 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 111 - "daily-cto.ts"
Cohesion: 0.10
Nodes (20): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+12 more)

### Community 112 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (18): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+10 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 115 - "cms-source-coverage.ts"
Cohesion: 0.29
Nodes (10): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), cmsSourceCoverageMode(), CmsSourceCoverageReport (+2 more)

### Community 116 - "indeterminate"
Cohesion: 0.08
Nodes (36): Classification, ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+28 more)

### Community 117 - "admit.ts"
Cohesion: 0.17
Nodes (26): NOT_LANDED_SETTLE_MS, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 118 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): systemClock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 119 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (50): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+42 more)

### Community 121 - "process.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+27 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.09
Nodes (23): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), InventoryScan, ContextThread, contextThread() (+15 more)

### Community 123 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "features.ts"
Cohesion: 0.08
Nodes (42): assertQuestionVisibility(), pendingQuestions(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureEvidenceRef, FeatureHandoff (+34 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "destination.ts"
Cohesion: 0.15
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.07
Nodes (60): nextAttemptAt(), quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+52 more)

### Community 128 - "easternDay"
Cohesion: 0.21
Nodes (14): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), EASTERN, easternDay() (+6 more)

### Community 129 - "original-git.ts"
Cohesion: 0.14
Nodes (37): readQuotaCandidate(), classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+29 more)

### Community 130 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 131 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (62): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue() (+54 more)

### Community 132 - "project-graphql.ts"
Cohesion: 0.12
Nodes (44): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+36 more)

### Community 133 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.12
Nodes (36): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+28 more)

### Community 135 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 136 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+14 more)

### Community 137 - "transport.ts"
Cohesion: 0.15
Nodes (19): auditGhOptions, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile() (+11 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "http/commands.ts"
Cohesion: 0.12
Nodes (28): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), clearOwnership(), quotaRestartDecision(), boardPreflightCandidate(), DiscoveryResumeInput (+20 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 142 - "contracts/write-identity.ts"
Cohesion: 0.17
Nodes (19): CommentReceipt, dependabotTrackerEffects(), TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification() (+11 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 145 - "writer-admission.ts"
Cohesion: 0.17
Nodes (29): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+7 more)

### Community 150 - "config.ts"
Cohesion: 0.23
Nodes (21): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), classifyFeatureFailure(), automaticEnabled(), automaticFeature(), recoverFailure() (+13 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "time-ledger.ts"
Cohesion: 0.19
Nodes (16): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), syncing, TimeLedger, dueReadback(), missedSinceVerified() (+8 more)

### Community 153 - "features/workflow.ts"
Cohesion: 0.07
Nodes (65): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges() (+57 more)

### Community 154 - "copy.ts"
Cohesion: 0.17
Nodes (18): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+10 more)

### Community 155 - ".transaction"
Cohesion: 0.10
Nodes (25): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS (+17 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 158 - "cto-collector.ts"
Cohesion: 0.21
Nodes (16): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+8 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "coordination.ts"
Cohesion: 0.06
Nodes (40): savePickup(), dependencyCompletionKey(), observePrerequisites(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance() (+32 more)

### Community 161 - "reviews.ts"
Cohesion: 0.13
Nodes (12): feed, gate, importer, invoice, outbox, panel, quiet, rebalance (+4 more)

### Community 162 - "work.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, names(), nativeProof(), Step, effectiveCause() (+34 more)

### Community 164 - "Offices"
Cohesion: 0.13
Nodes (7): connectInitiative(), hasUnsavedOfficeMirror(), proposeOfficeLessons(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 165 - "bot-redo/request.ts"
Cohesion: 0.05
Nodes (93): recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory() (+85 more)

### Community 166 - "cms-handoff/selection.ts"
Cohesion: 0.29
Nodes (8): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_COVERAGE_SOURCE

### Community 167 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 171 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "card-read.ts"
Cohesion: 0.43
Nodes (6): CARD_STATUS_QUERY, CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), openPublicationReadReceipt()

### Community 176 - "state-parts.ts"
Cohesion: 0.10
Nodes (22): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+14 more)

### Community 177 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 178 - "admit.ts"
Cohesion: 0.10
Nodes (32): controller, messages, account(), codexRevision(), emailAddress, expiration(), admit(), active() (+24 more)

### Community 179 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 180 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 181 - "time-readback.ts"
Cohesion: 0.10
Nodes (28): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+20 more)

### Community 182 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 187 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 189 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "office-authors.ts"
Cohesion: 0.07
Nodes (33): harnessMergeAttempted(), mergeEffects(), officeMerge(), discoveryAuthors(), OPERATOR_LOGIN, dailyCheckpointRoute(), Project, author (+25 more)

### Community 193 - "run-accounting.ts"
Cohesion: 0.06
Nodes (57): BoundedRead, backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens, FIELDS (+49 more)

### Community 194 - "result.ts"
Cohesion: 0.14
Nodes (24): claudeRefusalAssistant(), claudeResult(), Event, outcome(), overageFlags, paidStatuses, progress, render (+16 more)

### Community 195 - "retire-backlogged.ts"
Cohesion: 0.29
Nodes (10): initialBacklog(), initialManualStart(), needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED, draftPushEffectId() (+2 more)

### Community 196 - "resolve-recipient.ts"
Cohesion: 0.17
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (38): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+30 more)

### Community 200 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 207 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (31): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), Input, BRAIN_SCOPE, retired() (+23 more)

### Community 209 - "landed-fix.ts"
Cohesion: 0.16
Nodes (16): historyOid(), HistorySource, CoveringPull, MergeAfterAlertFix, verifyLanding(), ambiguous(), commitSeries(), LandedPull (+8 more)

### Community 210 - "original-cache.ts"
Cohesion: 0.22
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 213 - "dependabot-tracker-timeline.ts"
Cohesion: 0.36
Nodes (7): TRACKER_WRITE_WINDOW_MS, completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect, projectAutomationActor(), trackerStatusEventFields

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 217 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 220 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 223 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 227 - "scan.ts"
Cohesion: 0.18
Nodes (18): Checks, ChecksForHead, labels, Observation, observations(), terminal, alternatingIndex(), cursor() (+10 more)

### Community 228 - "board-write.ts"
Cohesion: 0.09
Nodes (45): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding(), protectedAlertOriginal() (+37 more)

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `accept-stage-result.ts`, `currentAssignment`, `StageResult`, `board-preflight.ts`, `github-delivery.ts`, `resume-arrivals.ts`, `Button`, `run-retrospective.ts`, `it-request.ts`, `security.ts`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `Role`, `failed-native-archive.ts`, `metadata-recheck-cards.ts`, `handsOff`, `lesson-selection.ts`, `display-check.ts`, `EffectIntent`, `source-review-evidence.ts`, `judge-resumes.ts`, `.save`, `knowledge.ts`, `trial-pr-edit.ts`, `engine.ts`, `Execute`, `review-dependencies.ts`, `assignment-poll.ts`, `sanitize`, `activeEffectId`, `route-activation.ts`, `retrospective-subject.ts`, `holdReason`, `effect.ts`, `retry-entry.ts`, `identity-runtime.ts`, `dependencies.ts`, `deploy.ts`, `observe-github-merges.ts`, `cms-handoff/capture.ts`, `stopped-record.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `private-draft.ts`, `metadata-context.ts`, `file-lesson-issue.ts`, `scheduled-captures.ts`, `worker-runtime.ts`, `recovery-read-scope.ts`, `vendor-issue.ts`, `it-specialist.ts`, `jiraBinding`, `pr-observation-graphql.ts`, `github.ts`, `marker-correction.ts`, `source-review-evidence.ts`, `incidents/routes.ts`, `cms-handoff/ledger.ts`, `investigations/ledger.ts`, `checkedProjectKey`, `write-boundary.ts`, `goal-reviews.ts`, `pre-tool-vendor-readback.ts`, `source-review-boundary.ts`, `brain/brain-maintenance.ts`, `run.ts`, `promotion-pr.ts`, `StageResult`, `covered-alert/observe.ts`, `accessibility-sources.ts`, `draft-provenance.ts`, `hours-history.ts`, `shared.ts`, `session-bridge.ts`, `indeterminate`, `admit.ts`, `scheduler.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `features.ts`, `restart-writer.ts`, `easternDay`, `original-git.ts`, `proof-comment.ts`, `tracking-issue.ts`, `project-graphql.ts`, `jira-time.ts`, `scoped-reads.ts`, `http/commands.ts`, `contracts/write-identity.ts`, `resume-control.ts`, `writer-admission.ts`, `time-scope.ts`, `config.ts`, `time-ledger.ts`, `features/workflow.ts`, `copy.ts`, `.transaction`, `coordination.ts`, `Offices`, `bot-redo/request.ts`, `card-read.ts`, `QuestionNotifications`, `SessionBridge`, `state-parts.ts`, `time-readback.ts`, `office-authors.ts`, `run-accounting.ts`, `retire-backlogged.ts`, `maintenance/maintenance.ts`, `record-push.ts`, `weekly-rollup.ts`, `dependabot-tracker-timeline.ts`, `source-comparison-packet.ts`, `board-write.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.026373626373626374 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `RecoveryReadEvidence` to `coordination.ts`, `Store`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `accept-stage-result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04977538185085355 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `metadata-context.ts` to `original-git.ts`, `currentAssignment`, `proof-comment.ts`, `StageResult`, `project-graphql.ts`, `github-delivery.ts`, `tracking-issue.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `board-preflight.ts`, `run-retrospective.ts`, `OfficeSnapshot`, `Button`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `Role`, `writer-admission.ts`, `metadata-recheck-cards.ts`, `handsOff`, `config.ts`, `.transaction`, `cto-collector.ts`, `Execute`, `coordination.ts`, `assignment-poll.ts`, `bot-redo/request.ts`, `activeEffectId`, `holdReason`, `effect.ts`, `card-read.ts`, `retry-entry.ts`, `dependencies.ts`, `observe-github-merges.ts`, `stopped-record.ts`, `scheduled-captures.ts`, `scheduled-captures.ts`, `incidents.ts`, `recovery-read-scope.ts`, `office-authors.ts`, `retire-backlogged.ts`, `it-specialist.ts`, `Store`, `record-push.ts`, `officeTime`, `marker-correction.ts`, `landed-fix.ts`, `projects.ts`, `StageResult`, `covered-alert/observe.ts`, `board-write.ts`, `scan.ts`, `draft-provenance.ts`, `shared.ts`, `plan-competition.ts`, `sign-in-unpark.ts`, `readiness/failed-check-diagnosis.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.04202131738363622 - nodes in this community are weakly interconnected._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.07885763000852515 - nodes in this community are weakly interconnected._