# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2062 files · ~942,975 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11530 nodes · 54542 edges · 240 communities (231 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1645 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2c96c485`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- Store
- officeTime
- github-readiness.ts
- digest
- trial-proof.ts
- scan.ts
- index.tsx
- run-retrospective.ts
- lesson-selection.ts
- delivery-retry.ts
- follow-deploy.ts
- jiraBinding
- App.tsx
- engine.ts
- sanitize
- assign-unowned-issue.ts
- decide-review.ts
- github/issue-publication.ts
- MaintenanceRun
- repair-activation.ts
- provider-email.ts
- security.ts
- handsOff
- notifications.ts
- failed-native-files.ts
- accept-stage-result.ts
- incidents.ts
- recover-native.ts
- judge-resumes.ts
- .getEffect
- read-inventory.ts
- deploy.ts
- repairFreeze
- accept-retrospective.ts
- observed.ts
- follow-checkpoint.ts
- agents.ts
- ref_node_sqlite
- github-delivery.ts
- ticket-stage-runner.ts
- sign-in-unpark.ts
- snapshot-stores.ts
- authorization.ts
- stopped-record.ts
- holdReason
- requireProof
- resume-arrivals.ts
- Offices
- command-registry.ts
- scheduled-captures.ts
- original-cache.ts
- retry-read-only-stop.ts
- process.ts
- pr-observation-graphql.ts
- outbox.ts
- covered-alert/observe.ts
- follow-worker.ts
- release-marker-stop.ts
- effect.ts
- repair-session.ts
- statusField
- api-routes.ts
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- recovery-ledger.ts
- OfficeScene.tsx
- quota-writer-attribution.ts
- Library.tsx
- features.ts
- daily-cto.ts
- goal-reporting.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- qa/assignment.ts
- pre-tool-vendor-readback.ts
- GitHubDelivery
- .constructor
- classify-marked-commits.ts
- azure.ts
- interrupted-work-recovery.ts
- spawn-command.ts
- investigations/ledger.ts
- brain/brain-maintenance.ts
- original-git.ts
- state-parts.ts
- call-scope.ts
- OfficeSnapshot
- cms-handoff/ledger.ts
- provider-observation.ts
- marker-correction.ts
- features/commands.ts
- service-health.ts
- accessibility-sources.ts
- QuestionStepper.tsx
- remove-candidate.ts
- cost-ledger.ts
- redactEvidence
- recorded-gh-command.ts
- model-routes.ts
- pr-observation-graphql.ts
- investigation/session.ts
- inspect.ts
- pilot-delivery.ts
- time-readback.ts
- coordination.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- publisher-wait.ts
- ServiceHealthPanel.tsx
- jira-azure/issue-publication.ts
- pnpm-age-violation.ts
- audit-plan-candidates.cjs
- tracking-issue.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- investigation/wake.ts
- DrawerTopic.tsx
- weekly-rollup.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- pr-transitions.ts
- intent.ts
- audit.ts
- jira-move.ts
- readiness/failed-check-diagnosis.ts
- ref_zod
- .emit
- action-facts.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- useLiveTiming.ts
- archive-plan.cjs
- writer-admission.ts
- restart-writer.ts
- telemetry.ts
- it-request.ts
- draft-provenance.ts
- http/commands.ts
- checkedProjectKey
- preferences-store.ts
- SyncStatus.tsx
- ref_node_crypto
- decide-review.ts
- cms-handoff/capture.ts
- request.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- record-event.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- RecoveryReadEvidence
- shared.ts
- display-check.ts
- CommandFailure
- control-store.ts
- follow-operations.ts
- reconcile-merges.cjs
- Coordinator
- worker-runtime.ts
- poll-timings.ts
- turn.ts
- on-merge-sync.cjs
- replay.ts
- owned-artifact.ts
- validate-stage.ts
- OFFICE_REPOSITORY
- HistoryRefusal
- knowledge.ts
- refused-commented-park.ts
- local-history.ts
- pre-push-boundary.ts
- work.ts
- transport.ts
- candidate-build.ts
- telemetry/report.ts
- validate_pr_body.cjs
- harper.ts
- time-scope.ts
- release-marker-policy.ts
- call-ledger.ts
- detail-html.cjs
- wiki-check.ts
- failed-native-archive.ts
- serve-graph.cjs
- offices.ts
- DeploymentFence
- migrations.ts
- validate_wiki_pr_body.cjs
- session-inventory-worker.ts
- session-coverage.ts
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- evidence-text.ts
- owner-merged-stopped.ts
- .transaction
- cms-source-coverage.ts
- recover-read-only.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- bareSpans
- jira-stage.ts
- Ticket
- sources.ts
- quota/reconcile.ts
- jira-to-do.ts
- original-evidence.ts
- json-layers.ts
- pre-tool-command-inventory.ts
- assessment.ts
- assignment-poll-interval.ts
- resume-control.ts
- closeout-supervision-proof.ts
- bare-value.ts
- initiative/maintenance.ts
- project-bindings.ts
- dependabot-tracker-timeline.ts
- connectWith
- jira-attempts.ts
- SessionBridge
- incident-command.ts
- github-backlog.ts
- plan-competition.ts
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 806 edges
2. `TicketJob` - 448 edges
3. `digest()` - 381 edges
4. `command()` - 246 edges
5. `GitHubDelivery` - 238 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 181 edges
8. `workKey()` - 175 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 153 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (240 total, 9 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (54): settledSlackReadback(), slackRequestSettled(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+46 more)

### Community 1 - "Role"
Cohesion: 0.07
Nodes (52): directions, contribution, role, text, Contribution, Experience, InitiativeControl, Inquiry (+44 more)

### Community 2 - "Store"
Cohesion: 0.04
Nodes (106): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+98 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (132): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, FeatureList() (+124 more)

### Community 4 - "github-readiness.ts"
Cohesion: 0.04
Nodes (117): pendingQuotaWriter(), adoptedQuotaWriter(), assess(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryHumanHeld(), incompleteDeliveryWriters(), gateRegisteredDelivery() (+109 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (158): retryRead(), runHarnessStage(), finishMetadataPark(), assertParkDecision(), assertParkLocal(), Parked, metadataParkRecheck(), Park (+150 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.10
Nodes (38): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+30 more)

### Community 7 - "scan.ts"
Cohesion: 0.05
Nodes (90): checkProvenance(), carry(), Source, workResults(), Checks, ChecksForHead, labels, Observation (+82 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (105): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), reconcile(), authors (+97 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (95): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning(), recordLearningOpportunity(), baselined() (+87 more)

### Community 10 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (64): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+56 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (53): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+45 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.06
Nodes (76): activatedFollow(), binding(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), readActiveRelease(), BUILD_ENV (+68 more)

### Community 13 - "jiraBinding"
Cohesion: 0.24
Nodes (22): findComment(), LiveIssue, commentDecision(), commentRefused(), decisionComment(), effectFields(), moveToBlocked(), parkDecision() (+14 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (63): activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish(), start() (+55 more)

### Community 15 - "engine.ts"
Cohesion: 0.05
Nodes (35): GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp(), ListedIssue (+27 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (41): assertConversationReadback(), ConversationResultSchema, Conversations, MessageInput, ReplySchema, consultDeliveryTeam(), DiscussionHelp, Result (+33 more)

### Community 17 - "assign-unowned-issue.ts"
Cohesion: 0.15
Nodes (23): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+15 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (93): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+85 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (47): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+39 more)

### Community 20 - "MaintenanceRun"
Cohesion: 0.08
Nodes (49): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+41 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (95): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+87 more)

### Community 22 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 23 - "security.ts"
Cohesion: 0.04
Nodes (74): runningRevision(), runningRevision(), planningOwner(), sourceVersions(), readRepairIssue(), incidentsRoute(), liveDisplay(), packetOf() (+66 more)

### Community 24 - "handsOff"
Cohesion: 0.07
Nodes (82): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+74 more)

### Community 25 - "notifications.ts"
Cohesion: 0.05
Nodes (54): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+46 more)

### Community 26 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (126): currentBoundWorker(), recoverCompletedQuota(), scratchInstructions(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+118 more)

### Community 28 - "incidents.ts"
Cohesion: 0.10
Nodes (39): ObservedIncident, ObservedSubject, digest(), details(), planSync(), Provenance, retainedSubjectKeys(), setProvenance() (+31 more)

### Community 29 - "recover-native.ts"
Cohesion: 0.06
Nodes (54): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+46 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): absent(), IncidentLedger, isOpen(), recordIncidentEvent(), replayed(), requireIdleDisplay(), boundaryCrossed(), Crossing (+40 more)

### Community 31 - ".getEffect"
Cohesion: 0.04
Nodes (88): NOT_LANDED_SETTLE_MS, settleNotLanded(), settleReceiptlessPromotion(), Write, diagnosticProof(), recoverDiscovery(), scopeNote(), publishFeature() (+80 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (55): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+47 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (90): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+82 more)

### Community 34 - "repairFreeze"
Cohesion: 0.13
Nodes (49): coveredAuthority(), deliveryAdmission(), stoppedCardEligible(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume() (+41 more)

### Community 35 - "accept-retrospective.ts"
Cohesion: 0.11
Nodes (42): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+34 more)

### Community 36 - "observed.ts"
Cohesion: 0.06
Nodes (73): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+65 more)

### Community 37 - "follow-checkpoint.ts"
Cohesion: 0.05
Nodes (72): displayEnabled(), ledger, ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists() (+64 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (69): followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+61 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (58): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+50 more)

### Community 40 - "github-delivery.ts"
Cohesion: 0.04
Nodes (128): BasePreflightBoardRetry, readBoundRecovery(), readQuotaCandidate(), CheckoutMismatch, removeAdoptedClone(), file, run, runs (+120 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (79): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+71 more)

### Community 42 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): MAX_SIGN_IN_UNPARKS, hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 44 - "authorization.ts"
Cohesion: 0.13
Nodes (33): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), assertEmployeeBase() (+25 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.09
Nodes (51): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector (+43 more)

### Community 46 - "holdReason"
Cohesion: 0.03
Nodes (192): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+184 more)

### Community 47 - "requireProof"
Cohesion: 0.09
Nodes (58): OPERATOR_LOGIN, assertPushCredential(), currentWriteCredential(), branchQuality(), Candidate, completedJobs(), latest(), observedCreation() (+50 more)

### Community 48 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (69): displayDescendant(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+61 more)

### Community 49 - "Offices"
Cohesion: 0.12
Nodes (4): QuestionNotifications, hasUnsavedOfficeMirror(), InFlightOperations, Offices

### Community 50 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (39): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+31 more)

### Community 52 - "original-cache.ts"
Cohesion: 0.20
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 53 - "retry-read-only-stop.ts"
Cohesion: 0.36
Nodes (8): nextAttemptAt(), consecutiveReadOnlyStops(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops(), StatusHeld

### Community 54 - "process.ts"
Cohesion: 0.05
Nodes (59): appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness, AMBIENT_TOKENS (+51 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "outbox.ts"
Cohesion: 0.05
Nodes (67): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+59 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.17
Nodes (25): [id, job, ...extra], project, matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence() (+17 more)

### Community 58 - "follow-worker.ts"
Cohesion: 0.07
Nodes (58): DISPLAY_PROBE, displayBinding(), displayBySubject(), displayFailure(), displaySpec(), Loaded, parseUniqueJson(), readDisplay() (+50 more)

### Community 59 - "release-marker-stop.ts"
Cohesion: 0.12
Nodes (29): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+21 more)

### Community 60 - "effect.ts"
Cohesion: 0.11
Nodes (30): HarnessEffect, NEEDS_EFFECT_ID, runGuard(), botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField() (+22 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (41): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+33 more)

### Community 62 - "statusField"
Cohesion: 0.08
Nodes (70): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialManualStart(), Lane, laneName() (+62 more)

### Community 63 - "api-routes.ts"
Cohesion: 0.06
Nodes (40): Link, linkFeature(), featureRoute(), initiativeRoute(), implementationPreview(), implementationContinuationRoute(), committedNotePage(), BrainGraph (+32 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (71): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, startMetadataParkReadBack(), advanceHistoricalPark() (+63 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (95): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+87 more)

### Community 66 - "recovery-ledger.ts"
Cohesion: 0.29
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (67): labels, toolActivity(), workerActivity(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark() (+59 more)

### Community 68 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (27): files(), invalid(), priorSessions(), rollouts(), attributedThread(), add(), CodexRequest, CodexRollout (+19 more)

### Community 69 - "Library.tsx"
Cohesion: 0.08
Nodes (43): KnowledgeActivity, Activity(), AssignmentKnowledge(), Lookup(), BrainWorkspace(), DocumentMetadata, documentText(), KnowledgeDocumentText (+35 more)

### Community 70 - "features.ts"
Cohesion: 0.06
Nodes (72): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+64 more)

### Community 71 - "daily-cto.ts"
Cohesion: 0.07
Nodes (36): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+28 more)

### Community 72 - "goal-reporting.ts"
Cohesion: 0.10
Nodes (37): githubPRDescription(), initiativeFacts(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+29 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.14
Nodes (32): Finding, spentHours(), Project, Registry, ticketNumber(), HoursActions, correctHours(), HoursGrant (+24 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 76 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (31): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), isQAStage() (+23 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.15
Nodes (28): ProducedIssue, inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp() (+20 more)

### Community 78 - "GitHubDelivery"
Cohesion: 0.03
Nodes (148): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+140 more)

### Community 79 - ".constructor"
Cohesion: 0.11
Nodes (9): GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, view(), recoveryReadProject() (+1 more)

### Community 80 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 81 - "azure.ts"
Cohesion: 0.11
Nodes (30): archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+22 more)

### Community 82 - "interrupted-work-recovery.ts"
Cohesion: 0.23
Nodes (10): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+2 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.09
Nodes (33): NOTIFY_HELPER, BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch() (+25 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.05
Nodes (69): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource() (+61 more)

### Community 85 - "brain/brain-maintenance.ts"
Cohesion: 0.14
Nodes (16): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+8 more)

### Community 86 - "original-git.ts"
Cohesion: 0.16
Nodes (31): Classification, ClassifyInput, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), Execute (+23 more)

### Community 87 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.08
Nodes (46): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+38 more)

### Community 89 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (37): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage (+29 more)

### Community 90 - "cms-handoff/ledger.ts"
Cohesion: 0.18
Nodes (19): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+11 more)

### Community 91 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 92 - "marker-correction.ts"
Cohesion: 0.12
Nodes (35): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+27 more)

### Community 93 - "features/commands.ts"
Cohesion: 0.13
Nodes (53): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure() (+45 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (30): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+22 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.03
Nodes (151): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+143 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.13
Nodes (27): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+19 more)

### Community 97 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (36): initialBacklog(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity() (+28 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (30): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+22 more)

### Community 99 - "redactEvidence"
Cohesion: 0.10
Nodes (31): deliveryRetryDecisions(), WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), activeDisplayRepair(), FailedMailCheck, lastFailedMailCheck() (+23 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "model-routes.ts"
Cohesion: 0.15
Nodes (17): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), claudeArguments() (+9 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "investigation/session.ts"
Cohesion: 0.11
Nodes (32): caseContext(), turnHistory(), Entry, readEvidence(), evidence, investigationBudget(), isSource(), Operation (+24 more)

### Community 104 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 105 - "pilot-delivery.ts"
Cohesion: 0.14
Nodes (38): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled() (+30 more)

### Community 106 - "time-readback.ts"
Cohesion: 0.16
Nodes (14): Attempt, JiraWorklogExpected, Ledger, Read, TimeLedger, dueReadback(), missedSinceVerified(), Readback (+6 more)

### Community 107 - "coordination.ts"
Cohesion: 0.10
Nodes (40): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores, issueKey(), observePrerequisites() (+32 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.24
Nodes (10): { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes(), parseArgs(), path (+2 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.13
Nodes (36): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+28 more)

### Community 110 - "common.cjs"
Cohesion: 0.12
Nodes (33): main(), parse(), connections(), fs, main(), path, fs, main() (+25 more)

### Community 111 - "routing.cjs"
Cohesion: 0.17
Nodes (22): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatGithubRef(), fs, githubRefText() (+14 more)

### Community 112 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 113 - "ServiceHealthPanel.tsx"
Cohesion: 0.12
Nodes (26): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), DailyCTOSummary, officeDate(), deskBlockerSummary() (+18 more)

### Community 114 - "jira-azure/issue-publication.ts"
Cohesion: 0.11
Nodes (14): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher (+6 more)

### Community 115 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 117 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (76): coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+68 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "investigation/wake.ts"
Cohesion: 0.16
Nodes (31): referInvestigation(), withoutProviderOccurrence(), investigationOwner, investigationStage, isInvestigationClaim(), interruption(), missingCoverage(), sameResearch() (+23 more)

### Community 122 - "DrawerTopic.tsx"
Cohesion: 0.15
Nodes (25): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry (+17 more)

### Community 123 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (28): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+20 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 126 - "pr-transitions.ts"
Cohesion: 0.39
Nodes (6): withGitHubOperation(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 127 - "intent.ts"
Cohesion: 0.07
Nodes (45): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+37 more)

### Community 128 - "audit.ts"
Cohesion: 0.09
Nodes (38): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+30 more)

### Community 129 - "jira-move.ts"
Cohesion: 0.21
Nodes (20): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), document(), transitionWithComment(), jiraAccount() (+12 more)

### Community 130 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (24): completedCheckFailed(), safeName(), selectedFailureSummary(), describe(), diagnoseFailedCheck(), read(), Result, sameExecution() (+16 more)

### Community 131 - "ref_zod"
Cohesion: 0.04
Nodes (85): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig() (+77 more)

### Community 132 - ".emit"
Cohesion: 0.07
Nodes (48): cleanupDeliveryScratch(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls() (+40 more)

### Community 133 - "action-facts.ts"
Cohesion: 0.06
Nodes (60): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), finding(), readback, Source (+52 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (29): qualify(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), GitHubMaintenance (+21 more)

### Community 139 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "writer-admission.ts"
Cohesion: 0.18
Nodes (28): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+20 more)

### Community 142 - "restart-writer.ts"
Cohesion: 0.12
Nodes (30): unreplayableQuotaWriter(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+22 more)

### Community 143 - "telemetry.ts"
Cohesion: 0.10
Nodes (26): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+18 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "draft-provenance.ts"
Cohesion: 0.20
Nodes (18): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+10 more)

### Community 146 - "http/commands.ts"
Cohesion: 0.07
Nodes (42): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+34 more)

### Community 147 - "checkedProjectKey"
Cohesion: 0.17
Nodes (22): assessLessonGap(), assessment, sentence, checkExistingWork(), coverageHead(), read(), verifyCitation(), checkTarget() (+14 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "SyncStatus.tsx"
Cohesion: 0.24
Nodes (14): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+6 more)

### Community 150 - "ref_node_crypto"
Cohesion: 0.08
Nodes (42): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+34 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.05
Nodes (121): reviewedImplementer(), effectiveParkPickup(), decisionMarker(), park(), RefusalPickupParkFailure, HarnessPark, recordMetadataPark(), admitTechnicalReviewPark() (+113 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (37): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+29 more)

### Community 153 - "request.ts"
Cohesion: 0.10
Nodes (51): REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects() (+43 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (22): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 157 - "record-event.ts"
Cohesion: 0.10
Nodes (23): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+15 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+2 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 161 - "shared.ts"
Cohesion: 0.04
Nodes (109): recoverCTOInput(), outputs, originalQuotaReceipts(), requireAssignedCandidate(), actionInventory(), NativeAction, passiveEvents, passiveItems (+101 more)

### Community 162 - "display-check.ts"
Cohesion: 0.10
Nodes (23): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+15 more)

### Community 163 - "CommandFailure"
Cohesion: 0.11
Nodes (22): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+14 more)

### Community 164 - "control-store.ts"
Cohesion: 0.12
Nodes (13): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema() (+5 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.05
Nodes (74): displayIncident(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+66 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 168 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (38): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), recall(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), assertBriefingScope() (+30 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "turn.ts"
Cohesion: 0.19
Nodes (17): meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contributionFor(), finish() (+9 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (39): fs, main(), path, { spawnSync }, hasSymlinkComponent(), substantive(), fieldSpan(), frontmatterProblems() (+31 more)

### Community 172 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 173 - "owned-artifact.ts"
Cohesion: 0.10
Nodes (31): BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome (+23 more)

### Community 174 - "validate-stage.ts"
Cohesion: 0.19
Nodes (15): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+7 more)

### Community 175 - "OFFICE_REPOSITORY"
Cohesion: 0.17
Nodes (21): inHistoryOf(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), closeOfficeImprovement(), completed() (+13 more)

### Community 176 - "HistoryRefusal"
Cohesion: 0.09
Nodes (40): boundedOutput(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryBudget, HistoryLimits, historyLimits (+32 more)

### Community 177 - "knowledge.ts"
Cohesion: 0.05
Nodes (56): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), knowledgeChatPrompt(), chatRecords(), KnowledgeContext, storeKnowledgeSnapshot(), learningMetrics() (+48 more)

### Community 178 - "refused-commented-park.ts"
Cohesion: 0.18
Nodes (19): resolveBlockedTransition(), jiraCollection(), readIssue(), readIssues(), jira(), jiraResponse(), digest(), reconcileRefusedCommentedPark() (+11 more)

### Community 179 - "local-history.ts"
Cohesion: 0.13
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 180 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 181 - "work.ts"
Cohesion: 0.09
Nodes (29): replacedReadback(), retryableMarkerStop(), REPLACED, ITContext, recoveryWait(), informationalRecovery(), ownAzureCheck(), delays (+21 more)

### Community 182 - "transport.ts"
Cohesion: 0.11
Nodes (24): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+16 more)

### Community 183 - "candidate-build.ts"
Cohesion: 0.08
Nodes (39): assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved() (+31 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.19
Nodes (17): TelemetryReport, TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "harper.ts"
Cohesion: 0.22
Nodes (15): harperContext(), harperSuggestion(), linkExistingSuggestion(), suggestions(), addTeam(), controlFor(), optionalTeam(), activeMeeting() (+7 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.17
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), ticketUnresolved() (+16 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 192 - "failed-native-archive.ts"
Cohesion: 0.20
Nodes (18): readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent, records(), retireIncompleteHistory() (+10 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "offices.ts"
Cohesion: 0.10
Nodes (21): ConversationRetry, reconcileConversation(), leadershipContext(), knowledgeEntries(), DELIVERY_CONCURRENCY, LEGACY_AUTOMATION, LOCAL_BINDINGS, OfficeCapacity (+13 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 196 - "migrations.ts"
Cohesion: 0.17
Nodes (14): GoalChangeSchema, pumpCTO(), queueCTOHandoff(), saveGoals(), bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, seedProjectLessons() (+6 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 199 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 202 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 203 - "owner-merged-stopped.ts"
Cohesion: 0.09
Nodes (37): notOwned(), scheduleRetiredCheckout(), pendingCoveredBinding(), originalAlertClaimRows(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue() (+29 more)

### Community 204 - ".transaction"
Cohesion: 0.10
Nodes (16): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, stopReview(), FeatureWorkflow (+8 more)

### Community 205 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 206 - "recover-read-only.ts"
Cohesion: 0.24
Nodes (14): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+6 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+55 more)

### Community 216 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 217 - "jira-stage.ts"
Cohesion: 0.04
Nodes (82): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema (+74 more)

### Community 218 - "Ticket"
Cohesion: 0.07
Nodes (45): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+37 more)

### Community 219 - "sources.ts"
Cohesion: 0.23
Nodes (14): NO_RECORD, recoveryRecord(), Coverage, caseKey(), CaseWork, evidenceText(), isJira(), leads() (+6 more)

### Community 220 - "quota/reconcile.ts"
Cohesion: 0.30
Nodes (12): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+4 more)

### Community 221 - "jira-to-do.ts"
Cohesion: 0.30
Nodes (12): deliveryIntakeBlocker(), enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+4 more)

### Community 222 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 223 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 224 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 225 - "assessment.ts"
Cohesion: 0.17
Nodes (13): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+5 more)

### Community 226 - "assignment-poll-interval.ts"
Cohesion: 0.21
Nodes (10): BACKLOG_PROMOTION, listenerHealth(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay(), POLL_INTERVAL_MS, PollFacts (+2 more)

### Community 227 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 228 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 229 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 230 - "initiative/maintenance.ts"
Cohesion: 0.26
Nodes (11): contradictedAssignments(), experiencePreview(), reconcileExperience(), specialties(), maintainTeam(), reviewed, initiativeLane(), newInquiry() (+3 more)

### Community 231 - "project-bindings.ts"
Cohesion: 0.27
Nodes (8): legacyProjectPrompt(), bindings(), frozen(), legacyProjectBindings(), projectBindings(), PromptBinding, Project, Registry

### Community 232 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+1 more)

### Community 233 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 234 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 236 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 237 - "github-backlog.ts"
Cohesion: 0.48
Nodes (6): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), GitHubBoard, TriageSettings

### Community 238 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 239 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `Role`, `github-readiness.ts`, `digest`, `trial-proof.ts`, `scan.ts`, `run-retrospective.ts`, `lesson-selection.ts`, `delivery-retry.ts`, `jiraBinding`, `engine.ts`, `sanitize`, `assign-unowned-issue.ts`, `github/issue-publication.ts`, `MaintenanceRun`, `repair-activation.ts`, `security.ts`, `handsOff`, `notifications.ts`, `accept-stage-result.ts`, `recover-native.ts`, `judge-resumes.ts`, `.getEffect`, `deploy.ts`, `repairFreeze`, `accept-retrospective.ts`, `observed.ts`, `follow-checkpoint.ts`, `agents.ts`, `ref_node_sqlite`, `github-delivery.ts`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `authorization.ts`, `holdReason`, `requireProof`, `resume-arrivals.ts`, `Offices`, `scheduled-captures.ts`, `retry-read-only-stop.ts`, `process.ts`, `outbox.ts`, `covered-alert/observe.ts`, `release-marker-stop.ts`, `effect.ts`, `statusField`, `api-routes.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `recovery-ledger.ts`, `OfficeScene.tsx`, `features.ts`, `daily-cto.ts`, `goal-reporting.ts`, `hours-history.ts`, `blocker-followups.ts`, `qa/assignment.ts`, `pre-tool-vendor-readback.ts`, `GitHubDelivery`, `.constructor`, `classify-marked-commits.ts`, `azure.ts`, `interrupted-work-recovery.ts`, `spawn-command.ts`, `investigations/ledger.ts`, `brain/brain-maintenance.ts`, `original-git.ts`, `state-parts.ts`, `OfficeSnapshot`, `cms-handoff/ledger.ts`, `provider-observation.ts`, `marker-correction.ts`, `features/commands.ts`, `accessibility-sources.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `redactEvidence`, `pr-observation-graphql.ts`, `investigation/session.ts`, `inspect.ts`, `pilot-delivery.ts`, `time-readback.ts`, `coordination.ts`, `jira-time.ts`, `ServiceHealthPanel.tsx`, `jira-azure/issue-publication.ts`, `tracking-issue.ts`, `session-bridge.ts`, `investigation/wake.ts`, `weekly-rollup.ts`, `intent.ts`, `jira-move.ts`, `readiness/failed-check-diagnosis.ts`, `.emit`, `action-facts.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `writer-admission.ts`, `restart-writer.ts`, `it-request.ts`, `draft-provenance.ts`, `http/commands.ts`, `checkedProjectKey`, `ref_node_crypto`, `decide-review.ts`, `cms-handoff/capture.ts`, `request.ts`, `shared.ts`, `CommandFailure`, `control-store.ts`, `follow-operations.ts`, `worker-runtime.ts`, `poll-timings.ts`, `turn.ts`, `owned-artifact.ts`, `validate-stage.ts`, `OFFICE_REPOSITORY`, `HistoryRefusal`, `knowledge.ts`, `refused-commented-park.ts`, `work.ts`, `harper.ts`, `time-scope.ts`, `failed-native-archive.ts`, `offices.ts`, `migrations.ts`, `owner-merged-stopped.ts`, `.transaction`, `recover-read-only.ts`, `jira-stage.ts`, `Ticket`, `sources.ts`, `quota/reconcile.ts`, `original-evidence.ts`, `assessment.ts`, `assignment-poll-interval.ts`, `closeout-supervision-proof.ts`, `initiative/maintenance.ts`, `dependabot-tracker-timeline.ts`, `jira-attempts.ts`, `SessionBridge`, `github-backlog.ts`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06377204884667571 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `Store`, `readiness/failed-check-diagnosis.ts`, `github-readiness.ts`, `digest`, `.emit`, `scan.ts`, `officeTime`, `run-retrospective.ts`, `delivery-retry.ts`, `writer-admission.ts`, `restart-writer.ts`, `App.tsx`, `draft-provenance.ts`, `decide-review.ts`, `MaintenanceRun`, `decide-review.ts`, `handsOff`, `notifications.ts`, `request.ts`, `accept-stage-result.ts`, `repairFreeze`, `CommandFailure`, `agents.ts`, `github-delivery.ts`, `sign-in-unpark.ts`, `authorization.ts`, `stopped-record.ts`, `validate-stage.ts`, `holdReason`, `HistoryRefusal`, `work.ts`, `outbox.ts`, `covered-alert/observe.ts`, `release-marker-stop.ts`, `effect.ts`, `statusField`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `migrations.ts`, `goal-reporting.ts`, `owner-merged-stopped.ts`, `GitHubDelivery`, `interrupted-work-recovery.ts`, `original-git.ts`, `call-scope.ts`, `jira-stage.ts`, `quota/reconcile.ts`, `marker-correction.ts`, `original-evidence.ts`, `remove-candidate.ts`, `assessment.ts`, `redactEvidence`, `closeout-supervision-proof.ts`, `assignment-poll-interval.ts`, `inspect.ts`, `pilot-delivery.ts`, `coordination.ts`, `plan-competition.ts`, `tracking-issue.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.07374254049445865 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `scheduled-work.ts`, `Store`, `github-readiness.ts`, `digest`, `trial-proof.ts`, `follow-deploy.ts`, `engine.ts`, `assign-unowned-issue.ts`, `github/issue-publication.ts`, `provider-email.ts`, `security.ts`, `notifications.ts`, `accept-stage-result.ts`, `recover-native.ts`, `.getEffect`, `deploy.ts`, `observed.ts`, `follow-checkpoint.ts`, `agents.ts`, `ref_node_sqlite`, `github-delivery.ts`, `ticket-stage-runner.ts`, `authorization.ts`, `holdReason`, `requireProof`, `resume-arrivals.ts`, `command-registry.ts`, `covered-alert/observe.ts`, `follow-worker.ts`, `repair-session.ts`, `statusField`, `api-routes.ts`, `features.ts`, `hours-history.ts`, `pre-tool-vendor-readback.ts`, `GitHubDelivery`, `azure.ts`, `brain/brain-maintenance.ts`, `original-git.ts`, `call-scope.ts`, `cms-handoff/ledger.ts`, `provider-observation.ts`, `marker-correction.ts`, `service-health.ts`, `accessibility-sources.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `investigation/session.ts`, `pilot-delivery.ts`, `time-readback.ts`, `coordination.ts`, `jira-time.ts`, `jira-azure/issue-publication.ts`, `session-bridge.ts`, `intent.ts`, `jira-move.ts`, `ref_zod`, `maintenance/maintenance.ts`, `restart-writer.ts`, `http/commands.ts`, `checkedProjectKey`, `ref_node_crypto`, `cms-handoff/capture.ts`, `request.ts`, `shared.ts`, `CommandFailure`, `follow-operations.ts`, `worker-runtime.ts`, `poll-timings.ts`, `turn.ts`, `validate-stage.ts`, `OFFICE_REPOSITORY`, `candidate-build.ts`, `wiki-check.ts`, `failed-native-archive.ts`, `.transaction`, `Ticket`, `pre-tool-command-inventory.ts`, `connectWith`, `SessionBridge`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.0447427293064877 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05359477124183006 - nodes in this community are weakly interconnected._