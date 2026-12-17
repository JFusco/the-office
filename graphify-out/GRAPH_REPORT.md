# Graph Report - the-office  (2026-12-16)

## Corpus Check
- 2007 files · ~917,360 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11252 nodes · 52948 edges · 227 communities (219 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1606 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `da6ebdf3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .transaction
- PeoplePanel.tsx
- activeEffectId
- officeTime
- compare-handoffs.ts
- shared.ts
- agents.ts
- stopped-card/reconcile.ts
- index.tsx
- run-retrospective.ts
- redact-evidence.ts
- delivery-retry.ts
- follow-deploy.ts
- ref_node_path
- App.tsx
- incidents.ts
- sanitize
- coordination.ts
- decide-review.ts
- recover-source-scan.ts
- constellation-runtime.ts
- repair-activation.ts
- github-context.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- lesson-selection.ts
- incidents/routes.ts
- github/issue-publication.ts
- retrospective-subject.ts
- judge-resumes.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- accept-retrospective.ts
- observed.ts
- rate-limit-samples.ts
- display-slack.ts
- ref_node_sqlite
- bound-writer.ts
- ticket-stage-runner.ts
- stage-result-schema.ts
- service-health.ts
- Role
- stopped-record.ts
- restart-writer.ts
- requireProof
- projects.ts
- ref_react
- .getEffect
- enrollment-gate.ts
- source-scan-archive.ts
- read-only-stop.ts
- GitHubOperations
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- cx
- covered-alert/observe.ts
- Execute
- repair-session.ts
- TicketJob
- cms-handoff/ledger.ts
- park-writes.ts
- trial-pr-edit.ts
- it-request.ts
- OfficeScene.tsx
- plan-handoff.ts
- original-git.ts
- features.ts
- offices.ts
- ref_zod
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- failed-native-files.ts
- classify-marked-commits.ts
- deploy-command.ts
- refresh-issue-state.cjs
- release-marker-stop.ts
- azure.ts
- packed-consumer-pnpm.ts
- write-boundary.ts
- marker-correction.ts
- cms-handoff/capture.ts
- jiraBinding
- pre-tool-vendor-readback.ts
- call-scope.ts
- assignment-poll.ts
- notifications.ts
- coordination-pump.ts
- scheduler.ts
- config.ts
- it-specialist.ts
- accessibility-sources.ts
- sign-in-unpark.ts
- request.ts
- snapshot-stores.ts
- Goals.tsx
- ticket-evidence.ts
- knowledge.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- goal-reviews.ts
- enrollment-gate.ts
- run.ts
- publish-pr.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- engine.ts
- TelemetryPanel.tsx
- reconcile-ci-diagnosis.ts
- Execute
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- installation-token.ts
- .emit
- publish-refresh.cjs
- RecoveryReadEvidence
- QuestionStepper.tsx
- MaintenanceRun
- provider-evidence.ts
- candidate-workspace.ts
- owned-artifact.ts
- quota-writer-attribution.ts
- display-proposal.ts
- assignment-prompt.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- investigations/ledger.ts
- pre-push-boundary.ts
- failed-native-archive.ts
- outbox.ts
- intent.ts
- edit-qualification.ts
- security.ts
- preferences-store.ts
- interrupted-work-recovery.ts
- controller-runtime.ts
- StageResult
- time-ledger.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- repair-tip.ts
- work.ts
- claude-session-inventory.ts
- recovery-route.ts
- session-inventory-worker.ts
- HistoryRefusal
- worker-runtime.ts
- state-parts.ts
- follow-operations.ts
- reconcile-merges.cjs
- brain-maintenance.ts
- timed-statements.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- audit.ts
- run-accounting.ts
- DeploymentFence
- Store
- launch-profile.ts
- reuse-quality.mjs
- open-issue-list.ts
- useLiveTiming.ts
- release-marker-policy.ts
- queue-repairs.ts
- workflow-log/capture.ts
- pre-tool-command-inventory.ts
- telemetry/report.ts
- validate_pr_body.cjs
- publisher-wait.ts
- cost-ledger.ts
- call-ledger.ts
- continue-unsealed-qa.ts
- session-snapshot-cleanup.ts
- admit-repair-waits.ts
- observe-projects.ts
- serve-graph.cjs
- discovery-recovery.ts
- RepairAction
- github-delivery.ts
- normalize-question.ts
- remove-candidate.ts
- checkout-status.ts
- source-comparison-packet.ts
- spawn-command.ts
- project-graphql.ts
- readiness/failed-check-diagnosis.ts
- provider-email.ts
- metadata-park-words.ts
- candidate-sandbox.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- OfficeSnapshot
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- command-registry.ts
- transport.ts
- Ticket
- record-quota-writer-settings.ts
- validate_wiki_pr_body.cjs
- pr-transitions.ts
- delivery-ownership.ts
- npm-proof.ts
- save-report.ts
- wait-idle.ts
- action-inventory.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 788 edges
2. `TicketJob` - 431 edges
3. `digest()` - 355 edges
4. `command()` - 240 edges
5. `GitHubDelivery` - 228 edges
6. `holdReason()` - 201 edges
7. `currentAssignment()` - 177 edges
8. `workKey()` - 169 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 149 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (227 total, 8 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.10
Nodes (22): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), recoverSavedDraftCapture(), recoverFeatures(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner (+14 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (39): label(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 2 - "activeEffectId"
Cohesion: 0.07
Nodes (79): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+71 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (120): summary, DailyCTOSummary, clockOptions, day, Instant, milliseconds, minutes, officeDate() (+112 more)

### Community 4 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 5 - "shared.ts"
Cohesion: 0.04
Nodes (140): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), recoverMetadataPark() (+132 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (89): ConversationResultSchema, followupReadOnly(), conversationResolved(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE (+81 more)

### Community 7 - "stopped-card/reconcile.ts"
Cohesion: 0.08
Nodes (54): unreplayableQuotaWriter(), requeueSpentPreflight(), latestWriterRun(), writerRestartPending(), hasLaneEffect(), readBackLegacyLane(), Route, originalWriterPull() (+46 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (80): OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation(), ApprovalPreview() (+72 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (99): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning() (+91 more)

### Community 10 - "redact-evidence.ts"
Cohesion: 0.09
Nodes (25): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+17 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (59): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+51 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.08
Nodes (54): runningRevision(), runningRevision(), ROOT, runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input (+46 more)

### Community 13 - "ref_node_path"
Cohesion: 0.03
Nodes (272): cleanupDeliveryScratch(), actionInventory(), assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+264 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (62): activity, modes, TeamSettings(), TrialSummary(), releaseSoundEvents, themeColor, App(), BrainWorkspace (+54 more)

### Community 15 - "incidents.ts"
Cohesion: 0.07
Nodes (49): ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown, PlanningOwner (+41 more)

### Community 16 - "sanitize"
Cohesion: 0.04
Nodes (71): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+63 more)

### Community 17 - "coordination.ts"
Cohesion: 0.05
Nodes (38): reconcileNoticeConfirmations(), savePickup(), dependencyCompletionKey(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance() (+30 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (93): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+85 more)

### Community 19 - "recover-source-scan.ts"
Cohesion: 0.18
Nodes (15): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, origin (+7 more)

### Community 20 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (40): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+32 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (90): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+82 more)

### Community 22 - "github-context.ts"
Cohesion: 0.05
Nodes (95): queueMergeNotice(), deliveryHumanHeld(), MISSING_NATIVE_LINK, resumeLinkedDelivery(), botAccount(), LABEL, readBotClosure(), retirable() (+87 more)

### Community 23 - "index.ts"
Cohesion: 0.07
Nodes (26): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+18 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (112): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+104 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (46): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words() (+38 more)

### Community 27 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (126): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+118 more)

### Community 28 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (44): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+36 more)

### Community 29 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (57): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+49 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (43): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+35 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (52): proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue(), find() (+44 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, DEPLOY_PROJECT, approvedReview(), approvedTargets(), checked(), digest (+48 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (63): Body, DeploymentFenceState, fenceTokenDigest(), checkRepairTarget(), health, ControllerEffects, abandon(), advance() (+55 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.09
Nodes (74): DeliveryAuthorityInput, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+66 more)

### Community 35 - "accept-retrospective.ts"
Cohesion: 0.11
Nodes (26): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+18 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (106): DeclaredReviewInput, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), chatRecords() (+98 more)

### Community 37 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (12): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+4 more)

### Community 38 - "display-slack.ts"
Cohesion: 0.22
Nodes (11): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+3 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (63): project, [projectId, jobId, ...extra], privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+55 more)

### Community 40 - "bound-writer.ts"
Cohesion: 0.09
Nodes (28): LOCAL_BINDINGS, qaPolicyRoute(), validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options (+20 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (66): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), jiraRepairable(), heldApproachLevels() (+58 more)

### Community 42 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (44): ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+36 more)

### Community 43 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+16 more)

### Community 44 - "Role"
Cohesion: 0.07
Nodes (81): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+73 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.08
Nodes (58): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, mailboxFreeze(), normalizeCause(), IncidentCollector (+50 more)

### Community 46 - "restart-writer.ts"
Cohesion: 0.11
Nodes (35): quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+27 more)

### Community 47 - "requireProof"
Cohesion: 0.06
Nodes (87): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+79 more)

### Community 48 - "projects.ts"
Cohesion: 0.05
Nodes (77): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+69 more)

### Community 49 - "ref_react"
Cohesion: 0.05
Nodes (66): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+58 more)

### Community 50 - ".getEffect"
Cohesion: 0.07
Nodes (65): projectGraphql(), commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+57 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature() (+51 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (20): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+12 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (37): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStopReason() (+29 more)

### Community 54 - "GitHubOperations"
Cohesion: 0.35
Nodes (6): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (38): stoppedDeliveryTitle(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), gateFeatureWork(), freshOwnershipRead(), requestPriority() (+30 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.13
Nodes (25): implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext, ServiceContext, codeGraphBlob(), exec (+17 more)

### Community 58 - "cx"
Cohesion: 0.13
Nodes (31): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+23 more)

### Community 59 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (47): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback() (+39 more)

### Community 60 - "Execute"
Cohesion: 0.27
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, moveBranch(), Execute

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (40): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+32 more)

### Community 62 - "TicketJob"
Cohesion: 0.04
Nodes (117): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+109 more)

### Community 63 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (38): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+30 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.09
Nodes (63): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, startMetadataParkReadBack(), advanceHistoricalPark() (+55 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (82): ProofComment, PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload (+74 more)

### Community 66 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 68 - "plan-handoff.ts"
Cohesion: 0.07
Nodes (52): currentResolution(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution(), single() (+44 more)

### Community 69 - "original-git.ts"
Cohesion: 0.18
Nodes (28): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, hasCommit(), isSha(), Options (+20 more)

### Community 70 - "features.ts"
Cohesion: 0.06
Nodes (76): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+68 more)

### Community 71 - "offices.ts"
Cohesion: 0.06
Nodes (26): QuestionNotifications, connectInitiative(), activeMeeting(), employeeDecisionCount(), CommittedBrain, leadershipContext(), expireLessons(), expiring() (+18 more)

### Community 72 - "ref_zod"
Cohesion: 0.05
Nodes (65): ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists(), observerCommand(), ObserverIO (+57 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.17
Nodes (28): Finding, spentHours(), ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+20 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (60): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), currentOutbox(), vendorReadbackConversationHistory() (+52 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 77 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 78 - "deploy-command.ts"
Cohesion: 0.12
Nodes (40): controllerEffects(), CONTROLLER_ENTRY, ControllerPin, Pin, readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+32 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "release-marker-stop.ts"
Cohesion: 0.12
Nodes (29): assertMappedCheckout(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+21 more)

### Community 81 - "azure.ts"
Cohesion: 0.06
Nodes (60): githubPRDescription(), az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR (+52 more)

### Community 83 - "write-boundary.ts"
Cohesion: 0.07
Nodes (42): CommentReceipt, Write, publishFeature(), AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppTrialResult (+34 more)

### Community 84 - "marker-correction.ts"
Cohesion: 0.12
Nodes (35): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+27 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (52): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+44 more)

### Community 86 - "jiraBinding"
Cohesion: 0.07
Nodes (78): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+70 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.17
Nodes (25): inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+17 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+34 more)

### Community 89 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (74): BACKLOG_PROMOTION, rejectStalePromotions(), disqualifiedPlacements, initialBacklogStatus(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+66 more)

### Community 90 - "notifications.ts"
Cohesion: 0.09
Nodes (28): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+20 more)

### Community 91 - "coordination-pump.ts"
Cohesion: 0.14
Nodes (36): MergeNotifications, admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+28 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "config.ts"
Cohesion: 0.11
Nodes (53): discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure() (+45 more)

### Community 94 - "it-specialist.ts"
Cohesion: 0.10
Nodes (30): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture() (+22 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (84): BaselineClaim, actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+76 more)

### Community 96 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (47): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA() (+39 more)

### Community 97 - "request.ts"
Cohesion: 0.07
Nodes (69): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+61 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "Goals.tsx"
Cohesion: 0.10
Nodes (30): employeeDecision(), Briefing(), ReviewTable(), Thread(), useTeam(), change(), CTOReview(), goalState (+22 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+22 more)

### Community 101 - "knowledge.ts"
Cohesion: 0.04
Nodes (83): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints (+75 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.06
Nodes (66): readOnlyHistory(), investigatedRecord(), withoutProviderOccurrence(), workerPolicy, caseContext(), turnHistory(), investigationOwner, investigationStage (+58 more)

### Community 104 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (35): initiativeFacts(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs() (+27 more)

### Community 105 - "enrollment-gate.ts"
Cohesion: 0.35
Nodes (14): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+6 more)

### Community 106 - "run.ts"
Cohesion: 0.13
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 107 - "publish-pr.ts"
Cohesion: 0.06
Nodes (64): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), withHarnessWork(), runHarnessStage(), harnessStageResult(), receipt() (+56 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.06
Nodes (65): Attempt, health(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts() (+57 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "engine.ts"
Cohesion: 0.08
Nodes (9): FeatureWorkflow, noQuotaHold, ResumeProject, enableNightly(), drainMaintenance(), reconcileMaintenance(), requestMaintenance(), officeCapacity() (+1 more)

### Community 113 - "TelemetryPanel.tsx"
Cohesion: 0.25
Nodes (16): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+8 more)

### Community 114 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.09
Nodes (29): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), scratchInstructions(), retiredBranchMerged() (+21 more)

### Community 115 - "Execute"
Cohesion: 0.15
Nodes (26): Execute, closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), openDependabotPulls(), adoptDependencyBot() (+18 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): readQuotaEffects(), quotaLinkedPR(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.10
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.06
Nodes (44): BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, RollupResult, harperFolder(), RETROSPECTIVE_TIMEOUT, retryDelay() (+36 more)

### Community 122 - "installation-token.ts"
Cohesion: 0.10
Nodes (20): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceIdentity (+12 more)

### Community 123 - ".emit"
Cohesion: 0.10
Nodes (34): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), requeueWaitedImplement(), readerStage, laneRefusal (+26 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 127 - "MaintenanceRun"
Cohesion: 0.13
Nodes (22): closingPull(), assignProducedIssue(), ProducedIssue, Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+14 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 129 - "candidate-workspace.ts"
Cohesion: 0.19
Nodes (17): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+9 more)

### Community 130 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (21): ghLogCacheEvidence(), savedStageCompletion(), unassigned(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync() (+13 more)

### Community 131 - "quota-writer-attribution.ts"
Cohesion: 0.10
Nodes (31): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), attributedThread(), add(), CodexRequest (+23 more)

### Community 132 - "display-proposal.ts"
Cohesion: 0.16
Nodes (20): displayDescendant(), inHistoryOf(), regression(), FixIdentity, onMain(), PULL, readFix(), readGitHub() (+12 more)

### Community 133 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+14 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (29): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate() (+21 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.11
Nodes (41): keychainKeySource(), fetchTransport(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+33 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (22): acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp(), investigationFollowUps() (+14 more)

### Community 142 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 143 - "failed-native-archive.ts"
Cohesion: 0.17
Nodes (21): nativeRecoveryAuthority(), readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent, records() (+13 more)

### Community 144 - "outbox.ts"
Cohesion: 0.08
Nodes (36): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+28 more)

### Community 145 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 146 - "edit-qualification.ts"
Cohesion: 0.40
Nodes (8): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), prEditProofRefusal(), PatchObservation, PatchSnapshot

### Community 147 - "security.ts"
Cohesion: 0.12
Nodes (19): followupAction(), attemptKnowledge(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+11 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 149 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 150 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (18): file, project, root, projectData(), StoreDatabase, alive(), ControllerMachine, option() (+10 more)

### Community 151 - "StageResult"
Cohesion: 0.06
Nodes (105): DECISION_KINDS, needsDecision(), APPROACH_GUARD_REJECTION, APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), recordApproach(), recordJobApproach(), unresolvedVerification() (+97 more)

### Community 152 - "time-ledger.ts"
Cohesion: 0.19
Nodes (16): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified(), readBackTime() (+8 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 157 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 158 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "recovery-route.ts"
Cohesion: 0.08
Nodes (44): hasReaderRecoveryEvidence(), ActionFact, ActionFactSchema, planningOwner(), repairWaitFor(), actions, advanceRecovery(), Commit (+36 more)

### Community 161 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 162 - "HistoryRefusal"
Cohesion: 0.08
Nodes (54): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+46 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (46): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+38 more)

### Community 164 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (124): displayBinding(), displayBySubject(), displayFailure(), displaySpec(), displaySpecs, parseUniqueJson(), repairSubject(), authorizeRepair() (+116 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "brain-maintenance.ts"
Cohesion: 0.17
Nodes (13): BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES, neverStarted() (+5 more)

### Community 168 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 173 - "run-accounting.ts"
Cohesion: 0.06
Nodes (54): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+46 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 175 - "Store"
Cohesion: 0.03
Nodes (75): [id, job, ...extra], project, ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads (+67 more)

### Community 176 - "launch-profile.ts"
Cohesion: 0.23
Nodes (11): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader, config(), ghLaunchProfile(), verify() (+3 more)

### Community 177 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 178 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 179 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 180 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 181 - "queue-repairs.ts"
Cohesion: 0.04
Nodes (97): readQuotaCandidate(), Execute, installDependencies(), major(), removeAdoptedClone(), file, run, runs (+89 more)

### Community 182 - "workflow-log/capture.ts"
Cohesion: 0.12
Nodes (24): auditLogInput(), captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+16 more)

### Community 183 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+16 more)

### Community 188 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 189 - "continue-unsealed-qa.ts"
Cohesion: 0.15
Nodes (22): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+14 more)

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "admit-repair-waits.ts"
Cohesion: 0.26
Nodes (12): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+4 more)

### Community 192 - "observe-projects.ts"
Cohesion: 0.29
Nodes (10): WriterEvidence, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, ProjectObservation, observeProjects(), OfficeObservation (+2 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "discovery-recovery.ts"
Cohesion: 0.27
Nodes (10): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+2 more)

### Community 195 - "RepairAction"
Cohesion: 0.26
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 196 - "github-delivery.ts"
Cohesion: 0.04
Nodes (84): currentBoundWorker(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+76 more)

### Community 197 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 198 - "remove-candidate.ts"
Cohesion: 0.06
Nodes (54): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, Execute, notOwned(), removeCandidate() (+46 more)

### Community 199 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 200 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 201 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+27 more)

### Community 202 - "project-graphql.ts"
Cohesion: 0.09
Nodes (54): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, MOVABLE, resolveLane() (+46 more)

### Community 203 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (51): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+43 more)

### Community 204 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 205 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 206 - "candidate-sandbox.ts"
Cohesion: 0.21
Nodes (13): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), assertionReport(), regression(), verifyCandidate(), ancestors() (+5 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (56): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+48 more)

### Community 216 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 217 - "transport.ts"
Cohesion: 0.15
Nodes (16): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+8 more)

### Community 218 - "Ticket"
Cohesion: 0.09
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 219 - "record-quota-writer-settings.ts"
Cohesion: 0.31
Nodes (3): QuotaAttribution, recordQuotaWriterSettings(), QuotaWriterProof

### Community 220 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "pr-transitions.ts"
Cohesion: 0.39
Nodes (6): withGitHubOperation(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 222 - "delivery-ownership.ts"
Cohesion: 0.33
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 223 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 224 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 225 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 226 - "action-inventory.ts"
Cohesion: 0.40
Nodes (4): NativeAction, passiveEvents, passiveItems, passiveRecords

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.transaction`, `activeEffectId`, `shared.ts`, `agents.ts`, `stopped-card/reconcile.ts`, `run-retrospective.ts`, `redact-evidence.ts`, `delivery-retry.ts`, `ref_node_path`, `incidents.ts`, `sanitize`, `coordination.ts`, `recover-source-scan.ts`, `repair-activation.ts`, `github-context.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `lesson-selection.ts`, `incidents/routes.ts`, `github/issue-publication.ts`, `retrospective-subject.ts`, `judge-resumes.ts`, `admit-improvement.ts`, `ref_node_crypto`, `accept-retrospective.ts`, `observed.ts`, `display-slack.ts`, `ref_node_sqlite`, `bound-writer.ts`, `ticket-stage-runner.ts`, `Role`, `restart-writer.ts`, `requireProof`, `.getEffect`, `enrollment-gate.ts`, `read-only-stop.ts`, `scheduled-work.ts`, `api-routes.ts`, `covered-alert/observe.ts`, `Execute`, `TicketJob`, `cms-handoff/ledger.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `it-request.ts`, `plan-handoff.ts`, `original-git.ts`, `features.ts`, `offices.ts`, `ref_zod`, `hours-history.ts`, `blocker-followups.ts`, `classify-marked-commits.ts`, `deploy-command.ts`, `release-marker-stop.ts`, `azure.ts`, `write-boundary.ts`, `marker-correction.ts`, `cms-handoff/capture.ts`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `assignment-poll.ts`, `notifications.ts`, `coordination-pump.ts`, `scheduler.ts`, `config.ts`, `it-specialist.ts`, `accessibility-sources.ts`, `sign-in-unpark.ts`, `request.ts`, `ticket-evidence.ts`, `knowledge.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `goal-reviews.ts`, `enrollment-gate.ts`, `run.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-time.ts`, `engine.ts`, `reconcile-ci-diagnosis.ts`, `Execute`, `session-bridge.ts`, `daily-cto.ts`, `.emit`, `MaintenanceRun`, `candidate-workspace.ts`, `owned-artifact.ts`, `display-proposal.ts`, `assignment-prompt.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `investigations/ledger.ts`, `failed-native-archive.ts`, `outbox.ts`, `intent.ts`, `security.ts`, `interrupted-work-recovery.ts`, `StageResult`, `time-ledger.ts`, `recovery-route.ts`, `HistoryRefusal`, `worker-runtime.ts`, `state-parts.ts`, `follow-operations.ts`, `brain-maintenance.ts`, `source-review-boundary.ts`, `audit.ts`, `run-accounting.ts`, `queue-repairs.ts`, `workflow-log/capture.ts`, `cost-ledger.ts`, `continue-unsealed-qa.ts`, `admit-repair-waits.ts`, `observe-projects.ts`, `discovery-recovery.ts`, `github-delivery.ts`, `remove-candidate.ts`, `source-comparison-packet.ts`, `project-graphql.ts`, `readiness/failed-check-diagnosis.ts`, `OfficeSnapshot`, `Ticket`, `record-quota-writer-settings.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.1039136302294197 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `activeEffectId`, `agents.ts`, `redact-evidence.ts`, `delivery-retry.ts`, `follow-deploy.ts`, `ref_node_path`, `coordination.ts`, `recover-source-scan.ts`, `repair-activation.ts`, `github-context.ts`, `index.ts`, `incidents/routes.ts`, `github/issue-publication.ts`, `admit-improvement.ts`, `deploy.ts`, `observed.ts`, `bound-writer.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `Role`, `restart-writer.ts`, `requireProof`, `.getEffect`, `source-scan-archive.ts`, `api-routes.ts`, `repair-session.ts`, `TicketJob`, `cms-handoff/ledger.ts`, `original-git.ts`, `features.ts`, `offices.ts`, `ref_zod`, `hours-history.ts`, `deploy-command.ts`, `azure.ts`, `marker-correction.ts`, `cms-handoff/capture.ts`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `assignment-poll.ts`, `notifications.ts`, `accessibility-sources.ts`, `request.ts`, `ticket-evidence.ts`, `knowledge.ts`, `investigation/wake.ts`, `publish-pr.ts`, `jira-time.ts`, `engine.ts`, `reconcile-ci-diagnosis.ts`, `session-bridge.ts`, `.emit`, `MaintenanceRun`, `candidate-workspace.ts`, `display-proposal.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `failed-native-archive.ts`, `intent.ts`, `controller-runtime.ts`, `StageResult`, `time-ledger.ts`, `repair-tip.ts`, `worker-runtime.ts`, `follow-operations.ts`, `brain-maintenance.ts`, `queue-repairs.ts`, `pre-tool-command-inventory.ts`, `cost-ledger.ts`, `continue-unsealed-qa.ts`, `github-delivery.ts`, `remove-candidate.ts`, `project-graphql.ts`, `provider-email.ts`, `candidate-sandbox.ts`, `command-registry.ts`, `Ticket`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10460992907801418 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `shared.ts` to `activeEffectId`, `quota-writer-attribution.ts`, `stopped-card/reconcile.ts`, `ref_node_path`, `failed-native-archive.ts`, `sanitize`, `intent.ts`, `recover-source-scan.ts`, `github-context.ts`, `StageResult`, `recovery-route.ts`, `worker-runtime.ts`, `observed.ts`, `follow-operations.ts`, `audit.ts`, `Role`, `Store`, `release-marker-policy.ts`, `queue-repairs.ts`, `workflow-log/capture.ts`, `covered-alert/observe.ts`, `continue-unsealed-qa.ts`, `TicketJob`, `cms-handoff/ledger.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `repair-session.ts`, `plan-handoff.ts`, `github-delivery.ts`, `remove-candidate.ts`, `readiness/failed-check-diagnosis.ts`, `failed-native-files.ts`, `marker-correction.ts`, `pre-tool-vendor-readback.ts`, `record-quota-writer-settings.ts`, `it-specialist.ts`, `accessibility-sources.ts`, `action-inventory.ts`, `knowledge.ts`, `publish-pr.ts`, `reconcile-ci-diagnosis.ts`, `.emit`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.07300652219650747 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.056525157232704404 - nodes in this community are weakly interconnected._