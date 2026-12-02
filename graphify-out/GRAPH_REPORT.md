# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1685 files · ~790,936 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10063 nodes · 43048 edges · 216 communities (206 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1335 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4172d50f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Conversation.tsx
- source-review-evidence.ts
- digest
- cost-ledger.ts
- superseded-wiki-pr.ts
- setup-stop-cap.ts
- cx
- .transaction
- launcher-run.ts
- holdReason
- outbox.ts
- build-image.ts
- deliveryInputSha256
- rate-limit-samples.ts
- reader-layout.ts
- project-graphql.ts
- index.tsx
- pass.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- assertDeliveryMayMutate
- LessonsPanel.tsx
- assignment-poll.ts
- run-model.ts
- workKey
- overseer-launch.mjs
- work-summary.ts
- cec.ts
- stopped-record.ts
- incidents/routes.ts
- OfficeScene.tsx
- jiraBinding
- MapView.tsx
- StageResult
- time-scope.ts
- sandbox-qualification.ts
- trial-comment.ts
- offices.ts
- deploy.ts
- unsent-draft/resume.ts
- poll-timings.ts
- budget-ledger.ts
- slack-mapping.ts
- blocker-followups.ts
- worker-runtime.ts
- github-context.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- change-scope.ts
- recovery/stopped-base-update.ts
- project-bindings.ts
- SourceScanArchive
- run-accounting.ts
- AssignmentKnowledge.tsx
- Refused
- github-delivery.ts
- source_document.py
- cec/issue-publication.ts
- features.ts
- credential-spans.ts
- contracts/stale-state.ts
- PeoplePanel.tsx
- conversations/conversations.ts
- route-activation.ts
- agents.ts
- publish-pr.ts
- deployment-fence.ts
- incidents.ts
- guest-identity.ts
- unsent-time.ts
- conflict-refresh-budget.ts
- projects.ts
- runner-routes.ts
- entry.ts
- hasUncertainEffects
- triage.ts
- accessibility-sources.ts
- record-trigger.ts
- cases.ts
- handsOff
- runner-root.ts
- jira-time.ts
- outbox.ts
- wiki-graph.cjs
- deploy-plan.ts
- jira-attempts.ts
- github-readiness.ts
- features/publication.ts
- backup-stores.ts
- sanitize
- apk-package.ts
- builder-recipe.ts
- builder_init.py
- process.ts
- engine.ts
- it-specialist.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- service-health.ts
- provider-files.ts
- call-scope.ts
- Offices
- common.cjs
- goal-reviews.ts
- reuse-quality.mjs
- copy.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- reader-profiles.ts
- session-context-client.ts
- work.ts
- scheduled-work.ts
- ref_node_child_process
- assignments.ts
- LaunchDescription.swift
- knowledge.ts
- lesson-selection.ts
- Coordinator
- admit-improvement.ts
- installation-token.ts
- pr-observation-shape.ts
- TelemetryPanel.tsx
- viewer.js
- http/commands.ts
- verifyRepairCandidate
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- remove-candidate.ts
- resume-after-sign-in.ts
- controller-runtime.ts
- build-guest-launcher.mjs
- ref_zod
- plans.cjs
- .now
- deploy-journal.ts
- refresh-issue-state.cjs
- fact-bounds.ts
- investigations/ledger.ts
- weekly-rollup.ts
- .getEffect
- timed-statements.ts
- sanitizeObject
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- build-overseer-launcher.mjs
- readBoundedNoFollowSync
- knowledge/routes.ts
- kernel-image.ts
- highestStableAtLeast
- ticket-evidence.ts
- image-tree.ts
- packet-image.ts
- marker-correction.ts
- pr-conversation-comment.ts
- security.ts
- continue-access-only-plan.ts
- Refused
- ref_node_path
- fault
- hashlib
- push-destination.ts
- reader_result.py
- reconcile-merges.cjs
- shared.ts
- session-coverage.ts
- ref_node_crypto
- maintenance/maintenance.ts
- selection.ts
- restart-writer.ts
- validate_wiki_pr_body.cjs
- metadata-park-words.ts
- inventoryFault
- command
- accept-stage-result.ts
- launch.mjs
- restoreInPlace
- launch-policy.ts
- coordination.ts
- cli.ts
- capture-session-clone.py
- Foundation
- wait-idle.ts
- it-report.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- notifications.ts
- MachineConfiguration.swift
- validate_pr_body.cjs
- extract-worker.mjs
- redact-evidence.ts
- session-snapshot-cleanup.ts
- pre-push-boundary.ts
- routing.js
- claude-session-inventory.ts
- slack-supersession.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- telemetry/report.ts
- command-registry.ts
- qa-case-attestation.ts
- brain-maintenance.ts
- deploy-command.ts
- useOfficePreferences.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 603 edges
2. `TicketJob` - 354 edges
3. `digest()` - 281 edges
4. `GitHubDelivery` - 192 edges
5. `command()` - 178 edges
6. `holdReason()` - 165 edges
7. `currentAssignment()` - 165 edges
8. `artifact()` - 141 edges
9. `StageResult` - 135 edges
10. `OfficeSnapshot` - 126 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts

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

## Communities (216 total, 10 thin omitted)

### Community 0 - "Conversation.tsx"
Cohesion: 0.09
Nodes (26): knowledgeOutbox(), ConversationDraft, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision (+18 more)

### Community 1 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (57): assertActionableFinding(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, checkedScope, compareSource() (+49 more)

### Community 2 - "digest"
Cohesion: 0.07
Nodes (50): assertOwnership(), OwnershipRead, interruptedImplementation(), closedReadonlyPlan(), Document, document(), continueOwnershipRead(), expiredOwnershipRead() (+42 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.15
Nodes (43): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+35 more)

### Community 5 - "setup-stop-cap.ts"
Cohesion: 0.09
Nodes (35): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES (+27 more)

### Community 6 - "cx"
Cohesion: 0.07
Nodes (96): Conversation(), send(), SendMessage, Outbox(), SlackDeliveryCard(), FeatureList(), blockedSummary(), itFollowUpView() (+88 more)

### Community 7 - ".transaction"
Cohesion: 0.10
Nodes (45): featureItemComplete(), reconcileFeatureCompletion(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), helperTelemetry(), DELAYS (+37 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.03
Nodes (98): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+90 more)

### Community 9 - "holdReason"
Cohesion: 0.06
Nodes (77): boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), partialLocalCleanupCandidate(), savedActivationFailure(), candidateInput(), children, oldAdoptionBasis() (+69 more)

### Community 10 - "outbox.ts"
Cohesion: 0.09
Nodes (49): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+41 more)

### Community 11 - "build-image.ts"
Cohesion: 0.08
Nodes (38): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, buildGuestImage(), BuildOptions (+30 more)

### Community 12 - "deliveryInputSha256"
Cohesion: 0.07
Nodes (68): DECISION_KINDS, needsDecision(), APPROACH_GUARD_REJECTION, byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem() (+60 more)

### Community 13 - "rate-limit-samples.ts"
Cohesion: 0.07
Nodes (29): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+21 more)

### Community 14 - "reader-layout.ts"
Cohesion: 0.13
Nodes (33): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS, CpioArchive (+25 more)

### Community 15 - "project-graphql.ts"
Cohesion: 0.07
Nodes (69): recheckBasePreflight(), initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE (+61 more)

### Community 16 - "index.tsx"
Cohesion: 0.05
Nodes (97): groups, ctoInputFailure(), OutboxCTOInput(), recover(), OutboxMaintenanceStatus(), OutboxOwnerSteps(), OutboxSavedImplementation(), apply() (+89 more)

### Community 17 - "pass.ts"
Cohesion: 0.04
Nodes (103): FailureEvent, failureLine(), LINE_LIMIT, guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), DEFAULT_OFFICE_URL (+95 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (74): attemptKnowledge(), candidateBranchMoved(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead() (+66 more)

### Community 19 - "digest"
Cohesion: 0.07
Nodes (74): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+66 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (65): SETUP_STOP_CAP, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+57 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.10
Nodes (53): assertAutomationEffects(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoOf() (+45 more)

### Community 23 - "assertDeliveryMayMutate"
Cohesion: 0.08
Nodes (79): ProjectCard, requireDeliveryAuthority(), assertDeliveryMayMutate(), assertMayMutate(), defaultPickupStatus(), advanceMetadataPark(), Parked, releaseWords() (+71 more)

### Community 24 - "LessonsPanel.tsx"
Cohesion: 0.08
Nodes (43): OfficeProposal, RetrospectiveRecord, WeeklyRollup, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), OutboxLessonDecision(), act() (+35 more)

### Community 25 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (45): currentOutbox(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), confirmedGone(), goneQuery(), STOPPED (+37 more)

### Community 26 - "run-model.ts"
Cohesion: 0.04
Nodes (129): LedgerOptions, AttributedFailure, bootPart(), builderFailure(), NODE_READ_FILES, PacketFileFacts, writePacketImage(), claudeGeneration() (+121 more)

### Community 27 - "workKey"
Cohesion: 0.06
Nodes (96): needsReconciliation(), recordJobApproach(), PrerequisitesSchema, checkAdoption(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+88 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "work-summary.ts"
Cohesion: 0.07
Nodes (51): isFollowed(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, ROLE_NAMES, envelopeCard (+43 more)

### Community 30 - "cec.ts"
Cohesion: 0.08
Nodes (37): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, capacityInterruptedRun(), providerSaid() (+29 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+55 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (52): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+44 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+52 more)

### Community 34 - "jiraBinding"
Cohesion: 0.06
Nodes (80): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+72 more)

### Community 35 - "MapView.tsx"
Cohesion: 0.05
Nodes (76): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace(), KnowledgeMotion (+68 more)

### Community 36 - "StageResult"
Cohesion: 0.08
Nodes (40): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+32 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 38 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (97): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+89 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (58): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+50 more)

### Community 40 - "offices.ts"
Cohesion: 0.12
Nodes (18): QuestionNotifications, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, fifo(), ScheduledWork (+10 more)

### Community 41 - "deploy.ts"
Cohesion: 0.16
Nodes (33): fenceTokenDigest(), abandon(), advance(), DEPLOY_STEPS, DeployFacts, RollbackFacts, operationPaths(), resumeDeploy() (+25 more)

### Community 42 - "unsent-draft/resume.ts"
Cohesion: 0.08
Nodes (73): inspect(), DraftAdmission, ref(), unsettledFor(), adoptedQuotaWriter(), incompleteDeliveryWriters(), hasForwardReceipt(), harnessDraft() (+65 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.05
Nodes (64): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+56 more)

### Community 45 - "slack-mapping.ts"
Cohesion: 0.21
Nodes (18): projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext(), slackFingerprint() (+10 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+47 more)

### Community 47 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (67): candidateWorkspaceEnvironment(), assignmentSubject(), lessonPurpose(), catalogLine(), assertBriefingScope(), LOCAL_BINDINGS, contextPacket(), OfficeCapacity (+59 more)

### Community 48 - "github-context.ts"
Cohesion: 0.10
Nodes (42): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+34 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (70): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT (+62 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (52): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+44 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (50): enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+42 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.12
Nodes (16): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), queueGoalEvidenceRequest(), DailyResultSchema (+8 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.11
Nodes (26): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+18 more)

### Community 54 - "change-scope.ts"
Cohesion: 0.10
Nodes (36): applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate() (+28 more)

### Community 55 - "recovery/stopped-base-update.ts"
Cohesion: 0.11
Nodes (36): writerRestartPending(), closeoutRequestResolved(), preparationRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, CoverageRow, Hash (+28 more)

### Community 56 - "project-bindings.ts"
Cohesion: 0.06
Nodes (64): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+56 more)

### Community 57 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 58 - "run-accounting.ts"
Cohesion: 0.04
Nodes (80): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread() (+72 more)

### Community 59 - "AssignmentKnowledge.tsx"
Cohesion: 0.13
Nodes (20): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+12 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (23): list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline(), publish() (+15 more)

### Community 61 - "github-delivery.ts"
Cohesion: 0.04
Nodes (93): writerRestartInstruction(), StoppedWriter, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+85 more)

### Community 62 - "source_document.py"
Cohesion: 0.16
Nodes (5): apg_page_url(), describe(), DocumentText, index_links(), sha()

### Community 63 - "cec/issue-publication.ts"
Cohesion: 0.07
Nodes (35): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+27 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (36): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+28 more)

### Community 65 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.06
Nodes (36): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), STOPPED, historyMapping, Kind (+28 more)

### Community 67 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (30): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+22 more)

### Community 69 - "route-activation.ts"
Cohesion: 0.08
Nodes (56): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+48 more)

### Community 70 - "agents.ts"
Cohesion: 0.04
Nodes (72): implementationWorkerContext(), intakeMembership(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), RefusedQAResult, savedStageCompletion() (+64 more)

### Community 71 - "publish-pr.ts"
Cohesion: 0.18
Nodes (17): forwardUpdate(), pushArguments(), createdContentSha256(), assertCandidate(), Candidate, Execute, Publication, publishCandidate() (+9 more)

### Community 72 - "deployment-fence.ts"
Cohesion: 0.18
Nodes (12): assertToken(), Body, DeploymentFence, DeploymentFenceState, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS (+4 more)

### Community 73 - "incidents.ts"
Cohesion: 0.05
Nodes (103): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+95 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "unsent-time.ts"
Cohesion: 0.18
Nodes (17): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, clearUnsent(), dueUnsent() (+9 more)

### Community 76 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 77 - "projects.ts"
Cohesion: 0.05
Nodes (72): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), cecIntakePrompt(), AUTO_ADOPT_BOTS (+64 more)

### Community 78 - "runner-routes.ts"
Cohesion: 0.04
Nodes (73): recordRunnerFailure(), Digest, Evidence, FAILURE_ID, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer (+65 more)

### Community 79 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 80 - "hasUncertainEffects"
Cohesion: 0.06
Nodes (79): findingsBlock(), resumeProviderReviews(), mergedByOwner(), observe(), hasUncertainEffects(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus() (+71 more)

### Community 81 - "triage.ts"
Cohesion: 0.03
Nodes (104): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+96 more)

### Community 82 - "accessibility-sources.ts"
Cohesion: 0.19
Nodes (22): deliveryIntakeBlocker(), previouslyAssigned(), accessibilitySources(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+14 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (40): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+32 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "handsOff"
Cohesion: 0.11
Nodes (40): handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+32 more)

### Community 86 - "runner-root.ts"
Cohesion: 0.14
Nodes (30): resolveCliRoot(), privateDirectories(), runnerPaths(), storageOverlaps(), ancestry(), assertDirectoryOrAbsent(), checkDatabaseFiles(), CHECKOUT (+22 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.10
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 88 - "outbox.ts"
Cohesion: 0.09
Nodes (36): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems() (+28 more)

### Community 89 - "wiki-graph.cjs"
Cohesion: 0.15
Nodes (25): ensureInside(), hasSymlinkComponent(), walk(), advanceFence(), githubRefs(), key(), withoutFencedCode(), collect() (+17 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (44): runningRevision(), runningRevision(), runtimeRevision(), PIN_ENTRY, pinCommand(), ActiveRelease, readActiveRelease(), BUILD_ENV (+36 more)

### Community 91 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (25): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+17 more)

### Community 92 - "github-readiness.ts"
Cohesion: 0.17
Nodes (22): refusal(), MISSING_NATIVE_LINK, wikiSync, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB (+14 more)

### Community 93 - "features/publication.ts"
Cohesion: 0.14
Nodes (12): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+4 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.09
Nodes (38): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+30 more)

### Community 95 - "sanitize"
Cohesion: 0.06
Nodes (56): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), incidentsRoute(), resumeSwitch(), SwitchChange, close(), config (+48 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (35): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+27 more)

### Community 97 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (29): RFC-9580, AdmittedInput, AlpineExpectation, pythonTestCases(), BuilderDataPack, builderDataPack(), CLAUDE_PRIMARY_FINGERPRINT, object() (+21 more)

### Community 98 - "builder_init.py"
Cohesion: 0.09
Nodes (22): build_initrd(), build_kernel(), build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main() (+14 more)

### Community 99 - "process.ts"
Cohesion: 0.09
Nodes (50): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+42 more)

### Community 100 - "engine.ts"
Cohesion: 0.07
Nodes (12): AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), ResumeProject, drainMaintenance() (+4 more)

### Community 101 - "it-specialist.ts"
Cohesion: 0.11
Nodes (26): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+18 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.13
Nodes (29): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fs (+21 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.13
Nodes (25): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 105 - "service-health.ts"
Cohesion: 0.10
Nodes (25): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers (+17 more)

### Community 106 - "provider-files.ts"
Cohesion: 0.16
Nodes (17): admitInputs(), InputAdmissionError, readAdmitted(), archiveExecutable(), CODEX_EXECUTABLES, Admitted, admittedBinaries(), Binary (+9 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.08
Nodes (49): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+41 more)

### Community 108 - "Offices"
Cohesion: 0.09
Nodes (10): servedOutbox(), isNotice(), file, project, root, InFlightOperations, projectById(), projectData() (+2 more)

### Community 109 - "common.cjs"
Cohesion: 0.09
Nodes (30): main(), parse(), connections(), fs, main(), path, fs, main() (+22 more)

### Community 110 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 111 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 112 - "copy.ts"
Cohesion: 0.14
Nodes (21): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+13 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): service, claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexSessionContext() (+16 more)

### Community 116 - "reader-profiles.ts"
Cohesion: 0.15
Nodes (20): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CLAUDE_EFFORTS, CLAUDE_TOOLS (+12 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 118 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+39 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.07
Nodes (30): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+22 more)

### Community 121 - "assignments.ts"
Cohesion: 0.11
Nodes (22): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), AssignmentLookups, assignmentLookups (+14 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "knowledge.ts"
Cohesion: 0.06
Nodes (34): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, retrospectivePrompt() (+26 more)

### Community 124 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (33): originalQuotaReceipts(), read(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE (+25 more)

### Community 126 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 127 - "installation-token.ts"
Cohesion: 0.16
Nodes (15): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+7 more)

### Community 128 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (36): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+28 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "http/commands.ts"
Cohesion: 0.14
Nodes (22): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), enqueueCaseReadback(), saveHumanAssignee(), normalizeStatement(), configureKnowledge() (+14 more)

### Community 132 - "verifyRepairCandidate"
Cohesion: 0.04
Nodes (66): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), QuotaRestartAuthorization, removeAdoptedClone(), closingIssues(), closeAlertIssue() (+58 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (12): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+4 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (23): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+15 more)

### Community 137 - "resume-after-sign-in.ts"
Cohesion: 0.19
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 138 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (24): PROJECTS, withCECGoalEvidence(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+16 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "ref_zod"
Cohesion: 0.18
Nodes (12): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+4 more)

### Community 141 - "plans.cjs"
Cohesion: 0.17
Nodes (23): fromArgs(), digest(), slash(), titleFromBody(), association(), auditedDigests(), candidate(), cleanCursor() (+15 more)

### Community 142 - ".now"
Cohesion: 0.14
Nodes (6): Clock, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 143 - "deploy-journal.ts"
Cohesion: 0.20
Nodes (16): append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header, Id, readDeployJournal() (+8 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (33): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+25 more)

### Community 145 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 146 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (41): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), finishedSubjectResolution(), investigationFollowUps() (+33 more)

### Community 147 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (29): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+21 more)

### Community 148 - ".getEffect"
Cohesion: 0.03
Nodes (123): activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), retryRead(), NOT_LANDED_SETTLE_MS (+115 more)

### Community 149 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 150 - "sanitizeObject"
Cohesion: 0.09
Nodes (24): sanitizeObject(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, readSavedState(), LARGE_KEY_CHARS, plain() (+16 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "build-overseer-launcher.mjs"
Cohesion: 0.17
Nodes (12): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+4 more)

### Community 155 - "readBoundedNoFollowSync"
Cohesion: 0.17
Nodes (15): captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, priorComparisons() (+7 more)

### Community 156 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (29): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+21 more)

### Community 157 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 158 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+25 more)

### Community 160 - "image-tree.ts"
Cohesion: 0.24
Nodes (12): ancestors(), fault(), imageTree(), ImageTreeEntry, ImageTreeError, matches(), Node, PackageContents (+4 more)

### Community 161 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 162 - "marker-correction.ts"
Cohesion: 0.04
Nodes (152): StageContext, Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit() (+144 more)

### Community 163 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 164 - "security.ts"
Cohesion: 0.14
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 165 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 166 - "Refused"
Cohesion: 0.13
Nodes (6): DataPack, newc_index(), TreeSources, scratch_run_id(), take_scratch(), Refused

### Community 167 - "ref_node_path"
Cohesion: 0.06
Nodes (94): continueUnsealedQA(), entry(), ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), readBoundResult(), quotaWriterReview(), PRContent (+86 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.29
Nodes (3): _gunzip(), kernel_image(), KernelImageError

### Community 170 - "push-destination.ts"
Cohesion: 0.22
Nodes (11): KeychainKeySource, Execute, keychainKeySource(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 171 - "reader_result.py"
Cohesion: 0.15
Nodes (10): collect(), claude_verdict(), codex_verdict(), envelope(), frame(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 173 - "shared.ts"
Cohesion: 0.04
Nodes (95): basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), NOT_AT_TARGET (+87 more)

### Community 174 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): DesktopSessions, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 175 - "ref_node_crypto"
Cohesion: 0.15
Nodes (26): packedConsumerPnpmRepair(), sha256(), commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, assertQuestionVisibility() (+18 more)

### Community 176 - "maintenance/maintenance.ts"
Cohesion: 0.12
Nodes (18): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), GitHubMaintenance, MaintenanceSchema, MAINTENANCE_NATIVE_GUIDANCE (+10 more)

### Community 177 - "selection.ts"
Cohesion: 0.32
Nodes (6): laneRefusal, retryCaseLaneReadback(), commit, evidence, selection, sha

### Community 178 - "restart-writer.ts"
Cohesion: 0.16
Nodes (22): nextAttemptAt(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), quotaRestartGuard(), restartStoppedWriters() (+14 more)

### Community 179 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 180 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "command"
Cohesion: 0.07
Nodes (58): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+50 more)

### Community 183 - "accept-stage-result.ts"
Cohesion: 0.10
Nodes (42): containedFile(), currentBoundWorker(), readBoundRecovery(), acceptStageResult(), acceptConflictRepair(), assertRecoveredImplementationApproach(), deliveryNextStage(), pendingPreparationCheck() (+34 more)

### Community 184 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 185 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 186 - "launch-policy.ts"
Cohesion: 0.47
Nodes (5): LaunchPolicy, launchPolicyFacts(), LaunchPolicyReceipt, retainLaunchPolicy(), workerLaunchPolicy()

### Community 187 - "coordination.ts"
Cohesion: 0.08
Nodes (46): reconcileNoticeConfirmations(), notOwned(), resumeParked(), compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores, issueKey() (+38 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 192 - "it-report.ts"
Cohesion: 0.16
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+10 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "notifications.ts"
Cohesion: 0.10
Nodes (27): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+19 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 206 - "redact-evidence.ts"
Cohesion: 0.17
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 211 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 221 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 223 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 226 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (18): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+10 more)

### Community 231 - "deploy-command.ts"
Cohesion: 0.08
Nodes (50): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+42 more)

### Community 236 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1751 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `source-review-evidence.ts`, `digest`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `setup-stop-cap.ts`, `.transaction`, `holdReason`, `outbox.ts`, `deliveryInputSha256`, `project-graphql.ts`, `index.tsx`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `assertDeliveryMayMutate`, `assignment-poll.ts`, `workKey`, `cec.ts`, `stopped-record.ts`, `jiraBinding`, `StageResult`, `time-scope.ts`, `trial-comment.ts`, `offices.ts`, `unsent-draft/resume.ts`, `poll-timings.ts`, `slack-mapping.ts`, `blocker-followups.ts`, `worker-runtime.ts`, `github-context.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `observe-github-merges.ts`, `recovery/stopped-base-update.ts`, `project-bindings.ts`, `run-accounting.ts`, `github-delivery.ts`, `cec/issue-publication.ts`, `contracts/stale-state.ts`, `conversations/conversations.ts`, `route-activation.ts`, `agents.ts`, `publish-pr.ts`, `incidents.ts`, `unsent-time.ts`, `entry.ts`, `hasUncertainEffects`, `accessibility-sources.ts`, `record-trigger.ts`, `handsOff`, `jira-time.ts`, `jira-attempts.ts`, `github-readiness.ts`, `features/publication.ts`, `sanitize`, `process.ts`, `engine.ts`, `it-specialist.ts`, `pr-observation-graphql.ts`, `Offices`, `goal-reviews.ts`, `copy.ts`, `session-bridge.ts`, `scheduled-work.ts`, `assignments.ts`, `lesson-selection.ts`, `admit-improvement.ts`, `http/commands.ts`, `verifyRepairCandidate`, `remove-candidate.ts`, `resume-after-sign-in.ts`, `controller-runtime.ts`, `ref_zod`, `.now`, `investigations/ledger.ts`, `weekly-rollup.ts`, `.getEffect`, `sanitizeObject`, `knowledge/routes.ts`, `ticket-evidence.ts`, `marker-correction.ts`, `pr-conversation-comment.ts`, `security.ts`, `continue-access-only-plan.ts`, `ref_node_path`, `ref_node_crypto`, `maintenance/maintenance.ts`, `selection.ts`, `restart-writer.ts`, `command`, `accept-stage-result.ts`, `coordination.ts`, `it-report.ts`, `notifications.ts`, `telemetry/report.ts`, `brain-maintenance.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `Conversation.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0945945945945946 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `digest`, `verifyRepairCandidate`, `superseded-wiki-pr.ts`, `cx`, `remove-candidate.ts`, `holdReason`, `outbox.ts`, `deliveryInputSha256`, `project-graphql.ts`, `index.tsx`, `fact-bounds.ts`, `pilot-delivery.ts`, `digest`, `.getEffect`, `ref_node_crypto`, `bot-redo/request.ts`, `assertDeliveryMayMutate`, `assignment-poll.ts`, `workKey`, `work-summary.ts`, `cec.ts`, `stopped-record.ts`, `marker-correction.ts`, `StageResult`, `ref_node_path`, `trial-comment.ts`, `offices.ts`, `unsent-draft/resume.ts`, `worker-runtime.ts`, `github-context.ts`, `selection.ts`, `restart-writer.ts`, `run-retrospective.ts`, `App.tsx`, `observe-github-merges.ts`, `accept-stage-result.ts`, `recovery/stopped-base-update.ts`, `coordination.ts`, `github-delivery.ts`, `publish-pr.ts`, `conflict-refresh-budget.ts`, `hasUncertainEffects`, `record-trigger.ts`, `handsOff`, `outbox.ts`, `github-readiness.ts`, `it-specialist.ts`, `call-scope.ts`, `scheduled-work.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `source-review-evidence.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07773664727657324 - nodes in this community are weakly interconnected._
- **Why does `holdReason()` connect `holdReason` to `digest`, `verifyRepairCandidate`, `.transaction`, `resume-after-sign-in.ts`, `deliveryInputSha256`, `project-graphql.ts`, `pilot-delivery.ts`, `digest`, `.getEffect`, `ref_node_crypto`, `assertDeliveryMayMutate`, `assignment-poll.ts`, `workKey`, `jiraBinding`, `StageResult`, `continue-access-only-plan.ts`, `ref_node_path`, `trial-comment.ts`, `shared.ts`, `slack-mapping.ts`, `blocker-followups.ts`, `github-context.ts`, `restart-writer.ts`, `accept-stage-result.ts`, `coordination.ts`, `github-delivery.ts`, `contracts/stale-state.ts`, `hasUncertainEffects`, `handsOff`, `outbox.ts`, `github-readiness.ts`, `admit-improvement.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.0676056338028169 - nodes in this community are weakly interconnected._