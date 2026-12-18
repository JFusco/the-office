# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2080 files · ~953,109 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11618 nodes · 55292 edges · 205 communities (197 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1656 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c64cd928`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- reconcileGitHubWrite
- officeTime
- request.ts
- TicketJob
- trial-proof.ts
- scan.ts
- index.tsx
- run-retrospective.ts
- accept-retrospective.ts
- coordination-pump.ts
- goal-reporting.ts
- Ticket
- cx
- constellation-runtime.ts
- conversations/conversations.ts
- MaintenanceRun
- decide-review.ts
- EffectIntent
- retrospective-facts.ts
- write-boundary.ts
- investigations/ledger.ts
- index.ts
- assignment-poll.ts
- .emit
- .getEffect
- github-delivery.ts
- config.ts
- lesson-selection.ts
- judge-resumes.ts
- Store
- read-inventory.ts
- controller-runtime.ts
- ref_node_crypto
- checkedProjectKey
- office-lessons.ts
- follow-office.ts
- ref_zod
- ref_node_sqlite
- deploy.ts
- ticket-stage-runner.ts
- jiraBinding
- state-parts.ts
- run.ts
- incidents.ts
- github.ts
- process.ts
- repair-tip.ts
- offices.ts
- outbox.ts
- work.ts
- shared.ts
- read-only-stop.ts
- installation-token.ts
- pr-observation-graphql.ts
- owned-artifact.ts
- covered-alert/observe.ts
- source-scan-archive.ts
- marker-correction.ts
- assignments.ts
- repair-session.ts
- failed-native-archive.ts
- CommandFailure
- assertDeliveryMayMutate
- trial-pr-edit.ts
- park-ticket.ts
- OfficeScene.tsx
- .transaction
- ITDeskBlockers.tsx
- features.ts
- daily-cto.ts
- pilot-delivery.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- qa/assignment.ts
- pre-tool-vendor-readback.ts
- currentAssignment
- accessibility-sources.ts
- indeterminate
- model-routes.ts
- backlog-promotion.ts
- resume-after-sign-in.ts
- wiki-observation.ts
- ref_node_os
- original-git.ts
- RateLimitSamples
- revalidate.ts
- Outbox.tsx
- ref_node_fs
- azure.ts
- repair-session-receipt.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- original-evidence.ts
- cost-ledger.ts
- run-accounting.ts
- draft-provenance.ts
- worker-runtime.ts
- pr-observation-graphql.ts
- recovery-route.ts
- transport.ts
- .now
- observe-github-merges.ts
- metered-runner.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- Engine
- security.ts
- refusal-capture.ts
- audit-plan-candidates.cjs
- readRepo
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- display-check.ts
- move-aside.ts
- OfficeConfigView.tsx
- publish-refresh.cjs
- recovery-read-scope.ts
- provider-observation.ts
- intent.ts
- audit.ts
- spawn-command.ts
- GitHubDelivery
- projects.ts
- command-registry.ts
- incidents/routes.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- session-context-thread.ts
- knowledge.ts
- telemetry/report.ts
- it-request.ts
- readiness/failed-check-diagnosis.ts
- store.ts
- RecoveryReadEvidence
- preferences-store.ts
- TelemetryPanel.tsx
- ticket-evidence.ts
- supersedingDelivery
- cms-handoff/capture.ts
- seeded-office-lessons.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- tracking-issue.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- server/cli.ts
- Execute
- workflow-recovery-audit.ts
- bound-writer.ts
- publisher-wait.ts
- follow-checkpoint.ts
- reconcile-merges.cjs
- coordination.ts
- delivery-ownership.ts
- poll-timings.ts
- evidence-text.ts
- on-merge-sync.cjs
- highestStableAtLeast
- cms-handoff/ledger.ts
- discovery-recovery.ts
- incident-command.ts
- follow-deploy.ts
- validate_pr_body.cjs
- sanitize
- time-scope.ts
- release-marker-policy.ts
- windowFor
- detail-html.cjs
- compare-handoffs.ts
- inspect.ts
- serve-graph.cjs
- scheduler.ts
- deployment-fence.ts
- validate_wiki_pr_body.cjs
- unit-test-scope.mjs
- SessionBridge
- session-snapshot-cleanup.ts
- restoreInPlace
- candidate-build.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- readable-jira-comment.ts
- readBoundedBytesNoFollowSync

## God Nodes (most connected - your core abstractions)
1. `Store` - 814 edges
2. `TicketJob` - 461 edges
3. `digest()` - 410 edges
4. `GitHubDelivery` - 250 edges
5. `command()` - 246 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 190 edges
8. `workKey()` - 181 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 156 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (205 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership() (+42 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+34 more)

### Community 2 - "reconcileGitHubWrite"
Cohesion: 0.09
Nodes (32): assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), AppOnly, executeAppOnly() (+24 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (102): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+94 more)

### Community 4 - "request.ts"
Cohesion: 0.10
Nodes (51): REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects() (+43 more)

### Community 5 - "TicketJob"
Cohesion: 0.04
Nodes (165): runHarnessStage(), harnessStageResult(), receipt(), publicationClosingQuery, stagePrompt(), StagePromptInput, acceptedConflictUpdate(), Binding (+157 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.06
Nodes (62): keychainKeySource(), fetchTransport(), InstallationTokens, canonicalDigest(), changeDigest(), appTrial(), preview(), qualify() (+54 more)

### Community 7 - "scan.ts"
Cohesion: 0.06
Nodes (79): Source, Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes (+71 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (93): lessonDecisionState(), OutboxLessonDecision(), authors, LinkedFeatures(), EmployeeJournal(), MemoryRow(), activity, modes (+85 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (117): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), learningDigest() (+109 more)

### Community 10 - "accept-retrospective.ts"
Cohesion: 0.05
Nodes (48): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, brainMaintenance(), PUBLICATION_EVIDENCE, Origin, previewResult (+40 more)

### Community 11 - "coordination-pump.ts"
Cohesion: 0.05
Nodes (103): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+95 more)

### Community 12 - "goal-reporting.ts"
Cohesion: 0.10
Nodes (36): githubPRDescription(), leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime() (+28 more)

### Community 13 - "Ticket"
Cohesion: 0.05
Nodes (73): reviewInstructions(), carriedNotRepeated(), changeScopeNote(), Scoped, intakeMembership(), JiraOperations, movedHeadNote(), jiraReadbackPrompt() (+65 more)

### Community 14 - "cx"
Cohesion: 0.04
Nodes (82): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+74 more)

### Community 15 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (32): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+24 more)

### Community 17 - "MaintenanceRun"
Cohesion: 0.08
Nodes (34): harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner() (+26 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (110): jiraQueueProgress(), nextStage(), DailyCTOSummary, deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+102 more)

### Community 19 - "EffectIntent"
Cohesion: 0.06
Nodes (49): Write, FeaturePublisher, PublicationReceipt, OriginalApp, Assign, Board, Content, GitHubIssuePublisher (+41 more)

### Community 20 - "retrospective-facts.ts"
Cohesion: 0.10
Nodes (37): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+29 more)

### Community 21 - "write-boundary.ts"
Cohesion: 0.06
Nodes (88): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+80 more)

### Community 22 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (42): ctoInputIdentityMatches(), ctoInputRecovered(), diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource() (+34 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (61): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+53 more)

### Community 24 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (136): Execute, cleanupDeliveryScratch(), retryCandidateCleanup(), AlertContext, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+128 more)

### Community 25 - ".emit"
Cohesion: 0.05
Nodes (71): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+63 more)

### Community 26 - ".getEffect"
Cohesion: 0.08
Nodes (23): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackResultSchema, SlackVerificationSchema (+15 more)

### Community 27 - "github-delivery.ts"
Cohesion: 0.03
Nodes (109): BasePreflightBoardRetry, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), scratchInstructions() (+101 more)

### Community 28 - "config.ts"
Cohesion: 0.12
Nodes (56): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief() (+48 more)

### Community 29 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (45): guidanceExcerpt(), lessonForProject(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words() (+37 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (37): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+29 more)

### Community 31 - "Store"
Cohesion: 0.02
Nodes (383): currentBoundWorker(), readBoundRecovery(), readBoundResult(), recoverCompletedQuota(), reviewedImplementer(), StoppedWriter, withoutReviewAdvisories(), acceptStageResult() (+375 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.09
Nodes (50): deployPaths(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+42 more)

### Community 33 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (30): fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+22 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.09
Nodes (69): currentOutbox(), deliveryRetryDecisions(), quotaReplayBlocker(), releaseFunds(), WRITER_STAGES, WriterEvidence, writerRecoveryView(), ReleasedBy (+61 more)

### Community 35 - "checkedProjectKey"
Cohesion: 0.06
Nodes (82): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+74 more)

### Community 36 - "office-lessons.ts"
Cohesion: 0.08
Nodes (56): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+48 more)

### Community 37 - "follow-office.ts"
Cohesion: 0.06
Nodes (58): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+50 more)

### Community 38 - "ref_zod"
Cohesion: 0.03
Nodes (78): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+70 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (54): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+46 more)

### Community 40 - "deploy.ts"
Cohesion: 0.07
Nodes (64): controllerStartFailure(), abandon(), advance(), deploy(), exclusively(), unfinishedDeployments(), DEPLOY_STEPS, DeployOutcome (+56 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (62): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+54 more)

### Community 42 - "jiraBinding"
Cohesion: 0.15
Nodes (11): confirmedGone(), goneQuery(), STOPPED, JiraIssuePublisher, jiraText(), jiraIntakePrompt(), publicationDescription(), jiraBinding() (+3 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.08
Nodes (28): snapshot(), snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+20 more)

### Community 44 - "run.ts"
Cohesion: 0.12
Nodes (23): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT (+15 more)

### Community 45 - "incidents.ts"
Cohesion: 0.04
Nodes (121): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+113 more)

### Community 46 - "github.ts"
Cohesion: 0.08
Nodes (32): withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+24 more)

### Community 47 - "process.ts"
Cohesion: 0.04
Nodes (121): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, bound (+113 more)

### Community 48 - "repair-tip.ts"
Cohesion: 0.42
Nodes (10): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+2 more)

### Community 49 - "offices.ts"
Cohesion: 0.06
Nodes (34): replacedReadback(), ConversationRetry, reconcileConversation(), writerOutbox(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), QuestionNotifications (+26 more)

### Community 50 - "outbox.ts"
Cohesion: 0.07
Nodes (43): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+35 more)

### Community 51 - "work.ts"
Cohesion: 0.06
Nodes (58): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+50 more)

### Community 52 - "shared.ts"
Cohesion: 0.04
Nodes (114): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), identity, input, publishedConflict() (+106 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (35): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+27 more)

### Community 54 - "installation-token.ts"
Cohesion: 0.08
Nodes (24): Runner, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppPrincipals (+16 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (22): ghLogCacheEvidence(), savedStageCompletion(), unassigned(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync() (+14 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (46): project, [projectId, jobId, ...extra], [id, job, ...extra], project, assessmentDomain, assessmentSubject(), assessOriginal(), privatePath() (+38 more)

### Community 58 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.08
Nodes (55): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+47 more)

### Community 60 - "assignments.ts"
Cohesion: 0.06
Nodes (42): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+34 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (44): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+36 more)

### Community 62 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (57): changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion(), NativeCompletion, nativeRecoveryAuthority(), nativeRecoveryEvidence() (+49 more)

### Community 63 - "CommandFailure"
Cohesion: 0.11
Nodes (24): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+16 more)

### Community 64 - "assertDeliveryMayMutate"
Cohesion: 0.05
Nodes (109): StatusWriteReceipt, assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+101 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (110): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+102 more)

### Community 66 - "park-ticket.ts"
Cohesion: 0.09
Nodes (60): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+52 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+55 more)

### Community 68 - ".transaction"
Cohesion: 0.17
Nodes (16): helperTelemetry(), helperInstallation(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, stopReview(), Document, document() (+8 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.21
Nodes (14): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason(), itAgent() (+6 more)

### Community 70 - "features.ts"
Cohesion: 0.05
Nodes (82): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+74 more)

### Community 71 - "daily-cto.ts"
Cohesion: 0.05
Nodes (43): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+35 more)

### Community 72 - "pilot-delivery.ts"
Cohesion: 0.08
Nodes (59): deliveryIntakeBlocker(), admissionBlocker(), intakeControls(), IntakeRequest, closingCandidates(), approvedDelivery(), bindDelivery(), featureEffectGate() (+51 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.08
Nodes (47): Finding, Attempt, spentHours(), ticketNumber(), approval, binding, commit, entry (+39 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+48 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.05
Nodes (70): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+62 more)

### Community 76 - "qa/assignment.ts"
Cohesion: 0.14
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+15 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (49): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+41 more)

### Community 78 - "currentAssignment"
Cohesion: 0.03
Nodes (204): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, recheckBasePreflight(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite() (+196 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (32): defaultPickupStatus(), humanDefaultAssignee(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding (+24 more)

### Community 80 - "indeterminate"
Cohesion: 0.10
Nodes (42): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 81 - "model-routes.ts"
Cohesion: 0.13
Nodes (19): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelOverrides, ModelRoute, qaPolicyRoute(), validModelSetting() (+11 more)

### Community 82 - "backlog-promotion.ts"
Cohesion: 0.07
Nodes (54): refreshBacklogPromotionOutbox(), cleanupDue(), Admission, admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, automaticLane() (+46 more)

### Community 83 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 84 - "wiki-observation.ts"
Cohesion: 0.15
Nodes (17): wikiRepair, checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree (+9 more)

### Community 85 - "ref_node_os"
Cohesion: 0.19
Nodes (9): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree(), Fetch, NpmPublication (+1 more)

### Community 86 - "original-git.ts"
Cohesion: 0.14
Nodes (32): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+24 more)

### Community 87 - "RateLimitSamples"
Cohesion: 0.22
Nodes (4): iso(), of(), RateLimitSamples, view()

### Community 88 - "revalidate.ts"
Cohesion: 0.25
Nodes (10): inheritedOverrides, inspectionOverrides(), Selection, wikiMergeTree(), wikiOnly(), pendingWikiMerge(), Wiki, input (+2 more)

### Community 89 - "Outbox.tsx"
Cohesion: 0.04
Nodes (71): knowledgeOutbox(), TeamView, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+63 more)

### Community 90 - "ref_node_fs"
Cohesion: 0.10
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+34 more)

### Community 91 - "azure.ts"
Cohesion: 0.11
Nodes (31): archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+23 more)

### Community 92 - "repair-session-receipt.ts"
Cohesion: 0.35
Nodes (6): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), ClaudeStream

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (45): automaticPickupStatus(), promotionWait(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+37 more)

### Community 94 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+17 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (89): baseline, BaselineClaim, checkSourceComparison(), readRetainedSource(), changed, recoverSourceScan(), Result, sourceScanBusy() (+81 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (28): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+20 more)

### Community 97 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (40): NOT_LANDED_SETTLE_MS, settleNotLanded(), likePrefix(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled() (+32 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.05
Nodes (76): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+68 more)

### Community 100 - "draft-provenance.ts"
Cohesion: 0.11
Nodes (35): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+27 more)

### Community 101 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (45): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), clearUnblockBrief(), key() (+37 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.04
Nodes (103): PlanningOwner, planningOwner(), referInvestigation(), withoutProviderOccurrence(), DATA, actions, recoveryKey(), followPolicy() (+95 more)

### Community 104 - "transport.ts"
Cohesion: 0.13
Nodes (22): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+14 more)

### Community 105 - ".now"
Cohesion: 0.21
Nodes (5): checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.08
Nodes (43): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+35 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (53): health(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+45 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 113 - "Engine"
Cohesion: 0.06
Nodes (18): MergeNotifications, DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile() (+10 more)

### Community 114 - "security.ts"
Cohesion: 0.10
Nodes (23): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), redactUnquoted(), BEARER_CREDENTIAL, escapedAt() (+15 more)

### Community 115 - "refusal-capture.ts"
Cohesion: 0.35
Nodes (5): QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 117 - "readRepo"
Cohesion: 0.08
Nodes (57): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+49 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (23): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), InventoryScan, LiveSession, ContextThread (+15 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "display-check.ts"
Cohesion: 0.04
Nodes (115): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+107 more)

### Community 122 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 123 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (45): bindGitHubRunner(), boundGitHubRunner(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned(), scopes, STAGES (+37 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 127 - "intent.ts"
Cohesion: 0.07
Nodes (45): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+37 more)

### Community 128 - "audit.ts"
Cohesion: 0.10
Nodes (38): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+30 more)

### Community 129 - "spawn-command.ts"
Cohesion: 0.07
Nodes (43): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+35 more)

### Community 130 - "GitHubDelivery"
Cohesion: 0.03
Nodes (127): publishedClosingIssues(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs() (+119 more)

### Community 131 - "projects.ts"
Cohesion: 0.05
Nodes (73): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+65 more)

### Community 132 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 133 - "incidents/routes.ts"
Cohesion: 0.03
Nodes (133): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+125 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (38): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+30 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.25
Nodes (13): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, MAX_CONTEXT_READ_MS (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (58): qualify(), maintenancePolicies(), HISTORICAL_ASSIGNEE, captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+50 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "session-context-thread.ts"
Cohesion: 0.31
Nodes (5): packContextFailure(), PackedContextFailure, ContextReadPhase, SessionContextDeadline, sessionInventoryFailureDetail()

### Community 142 - "knowledge.ts"
Cohesion: 0.05
Nodes (73): read(), DeclaredReviewInput, writerHandoffSchema, learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, LessonSelection (+65 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.19
Nodes (17): CostEntry, TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 144 - "it-request.ts"
Cohesion: 0.17
Nodes (34): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), ConversationState, isEllisReplyInThread() (+26 more)

### Community 145 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (49): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+41 more)

### Community 146 - "store.ts"
Cohesion: 0.03
Nodes (172): inspect(), draftStoppedByInvestigation(), boardOnly(), DraftAdmission, draftRetryAdmission(), ref(), retryable(), unsettledFor() (+164 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+3 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+32 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (39): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+31 more)

### Community 151 - "supersedingDelivery"
Cohesion: 0.17
Nodes (20): conversationResolved(), decisionHistory(), projectSlackDeliveries(), settleRequestedSlackReplacement(), settledSlackReadback(), Input, supersedeSlackDelivery(), replacementContext() (+12 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "tracking-issue.ts"
Cohesion: 0.12
Nodes (35): readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+27 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 161 - "Execute"
Cohesion: 0.22
Nodes (6): boundedOutput(), HistoryBudget, closure(), comment(), ClassifyInput, Execute

### Community 162 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 163 - "bound-writer.ts"
Cohesion: 0.08
Nodes (31): LOCAL_BINDINGS, boundCheckFiles(), checkDirectory(), directory(), BoundWriter, Options, Subscription, Options (+23 more)

### Community 164 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 165 - "follow-checkpoint.ts"
Cohesion: 0.15
Nodes (26): Confirmation, DisplayResult, closed(), followStatus(), inspect(), Policy, Session, stat() (+18 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "coordination.ts"
Cohesion: 0.07
Nodes (21): savePickup(), completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), maintenanceSuperseded() (+13 more)

### Community 168 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 169 - "poll-timings.ts"
Cohesion: 0.11
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+5 more)

### Community 170 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 176 - "discovery-recovery.ts"
Cohesion: 0.15
Nodes (15): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+7 more)

### Community 177 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 183 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (42): activatedFollow(), binding(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), read(), invalid() (+34 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.07
Nodes (81): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+73 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.09
Nodes (44): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), lastFriday(), rollupDue() (+36 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "inspect.ts"
Cohesion: 0.15
Nodes (18): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+10 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 195 - "deployment-fence.ts"
Cohesion: 0.30
Nodes (4): assertToken(), Body, DeploymentFence, DeploymentFenceState

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 199 - "SessionBridge"
Cohesion: 0.22
Nodes (7): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "candidate-build.ts"
Cohesion: 0.06
Nodes (46): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), RepairAdmission (+38 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.06
Nodes (64): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+56 more)

### Community 218 - "readable-jira-comment.ts"
Cohesion: 0.10
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 228 - "readBoundedBytesNoFollowSync"
Cohesion: 0.21
Nodes (14): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+6 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `reconcileGitHubWrite`, `request.ts`, `TicketJob`, `trial-proof.ts`, `run-retrospective.ts`, `accept-retrospective.ts`, `coordination-pump.ts`, `goal-reporting.ts`, `Ticket`, `conversations/conversations.ts`, `MaintenanceRun`, `decide-review.ts`, `EffectIntent`, `retrospective-facts.ts`, `write-boundary.ts`, `investigations/ledger.ts`, `index.ts`, `assignment-poll.ts`, `.emit`, `.getEffect`, `github-delivery.ts`, `config.ts`, `lesson-selection.ts`, `judge-resumes.ts`, `controller-runtime.ts`, `ref_node_crypto`, `checkedProjectKey`, `office-lessons.ts`, `follow-office.ts`, `ref_zod`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `jiraBinding`, `state-parts.ts`, `run.ts`, `incidents.ts`, `github.ts`, `process.ts`, `offices.ts`, `work.ts`, `shared.ts`, `read-only-stop.ts`, `owned-artifact.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `assignments.ts`, `failed-native-archive.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `park-ticket.ts`, `OfficeScene.tsx`, `.transaction`, `ITDeskBlockers.tsx`, `features.ts`, `daily-cto.ts`, `pilot-delivery.ts`, `hours-history.ts`, `blocker-followups.ts`, `pre-tool-vendor-readback.ts`, `currentAssignment`, `accessibility-sources.ts`, `indeterminate`, `backlog-promotion.ts`, `resume-after-sign-in.ts`, `wiki-observation.ts`, `original-git.ts`, `azure.ts`, `scheduled-captures.ts`, `source-review-evidence.ts`, `original-evidence.ts`, `cost-ledger.ts`, `run-accounting.ts`, `draft-provenance.ts`, `worker-runtime.ts`, `pr-observation-graphql.ts`, `recovery-route.ts`, `.now`, `observe-github-merges.ts`, `jira-time.ts`, `Engine`, `security.ts`, `readRepo`, `session-bridge.ts`, `provider-observation.ts`, `intent.ts`, `GitHubDelivery`, `incidents/routes.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `knowledge.ts`, `it-request.ts`, `readiness/failed-check-diagnosis.ts`, `store.ts`, `ticket-evidence.ts`, `supersedingDelivery`, `cms-handoff/capture.ts`, `tracking-issue.ts`, `Execute`, `bound-writer.ts`, `follow-checkpoint.ts`, `coordination.ts`, `cms-handoff/ledger.ts`, `discovery-recovery.ts`, `sanitize`, `time-scope.ts`, `inspect.ts`, `scheduler.ts`, `SessionBridge`, `readable-jira-comment.ts`, `readBoundedBytesNoFollowSync`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07049180327868852 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `GitHubDelivery`, `reconcileGitHubWrite`, `request.ts`, `officeTime`, `scan.ts`, `run-retrospective.ts`, `coordination-pump.ts`, `goal-reporting.ts`, `knowledge.ts`, `cx`, `readiness/failed-check-diagnosis.ts`, `store.ts`, `decide-review.ts`, `MaintenanceRun`, `supersedingDelivery`, `assignment-poll.ts`, `.emit`, `.getEffect`, `github-delivery.ts`, `tracking-issue.ts`, `Store`, `ref_node_crypto`, `bound-writer.ts`, `incidents.ts`, `discovery-recovery.ts`, `offices.ts`, `outbox.ts`, `shared.ts`, `owned-artifact.ts`, `covered-alert/observe.ts`, `sanitize`, `marker-correction.ts`, `assignments.ts`, `CommandFailure`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `inspect.ts`, `scheduler.ts`, `pilot-delivery.ts`, `currentAssignment`, `backlog-promotion.ts`, `original-git.ts`, `revalidate.ts`, `original-evidence.ts`, `readBoundedBytesNoFollowSync`, `worker-runtime.ts`, `draft-provenance.ts`, `observe-github-merges.ts`, `readRepo`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.10509803921568628 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `scheduled-work.ts`, `reconcileGitHubWrite`, `request.ts`, `TicketJob`, `trial-proof.ts`, `coordination-pump.ts`, `Ticket`, `MaintenanceRun`, `EffectIntent`, `index.ts`, `assignment-poll.ts`, `.emit`, `github-delivery.ts`, `Store`, `controller-runtime.ts`, `checkedProjectKey`, `office-lessons.ts`, `follow-office.ts`, `ref_zod`, `ref_node_sqlite`, `deploy.ts`, `ticket-stage-runner.ts`, `jiraBinding`, `github.ts`, `repair-tip.ts`, `shared.ts`, `covered-alert/observe.ts`, `source-scan-archive.ts`, `marker-correction.ts`, `assignments.ts`, `repair-session.ts`, `failed-native-archive.ts`, `CommandFailure`, `assertDeliveryMayMutate`, `park-ticket.ts`, `.transaction`, `features.ts`, `pilot-delivery.ts`, `hours-history.ts`, `pre-tool-vendor-readback.ts`, `currentAssignment`, `accessibility-sources.ts`, `wiki-observation.ts`, `ref_node_os`, `original-git.ts`, `ref_node_fs`, `azure.ts`, `service-health.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `worker-runtime.ts`, `recovery-route.ts`, `observe-github-merges.ts`, `jira-time.ts`, `Engine`, `session-bridge.ts`, `display-check.ts`, `move-aside.ts`, `recovery-read-scope.ts`, `provider-observation.ts`, `intent.ts`, `GitHubDelivery`, `command-registry.ts`, `incidents/routes.ts`, `maintenance/maintenance.ts`, `ticket-evidence.ts`, `cms-handoff/capture.ts`, `bound-writer.ts`, `coordination.ts`, `cms-handoff/ledger.ts`, `discovery-recovery.ts`, `follow-deploy.ts`, `sanitize`, `time-scope.ts`, `SessionBridge`, `candidate-build.ts`, `readable-jira-comment.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `reconcileGitHubWrite` be split into smaller, more focused modules?**
  _Cohesion score 0.0919661733615222 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06546840958605664 - nodes in this community are weakly interconnected._