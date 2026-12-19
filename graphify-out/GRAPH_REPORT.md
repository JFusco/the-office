# Graph Report - the-office  (2026-12-19)

## Corpus Check
- 1974 files · ~894,969 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10895 nodes · 51524 edges · 224 communities (216 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1509 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ea831ee6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- tracking-issue.ts
- officeTime
- EffectIntent
- metadata-admission.ts
- hasUncertainEffects
- repair.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- knowledge.ts
- MapView.tsx
- Ticket
- App.tsx
- FeatureWorkspace.tsx
- goal-reporting.ts
- work.ts
- decide-review.ts
- github/issue-publication.ts
- retrospective-subject.ts
- route-activation.ts
- blocker-followups.ts
- index.ts
- handsOff
- .emit
- process.ts
- TicketJob
- engine.ts
- checkedProjectKey
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- observed.ts
- artifact
- agents.ts
- ref_node_sqlite
- controller-runtime.ts
- ticket-stage-runner.ts
- JiraIssuePublisher
- state-parts.ts
- brain/brain-maintenance.ts
- subjectKey
- plan-handoff.ts
- close-office-improvement.ts
- deploy-command.ts
- offices.ts
- outbox.ts
- stopped-record.ts
- it-specialist.ts
- Outbox.tsx
- identity-runtime.ts
- pr-observation-graphql.ts
- private-draft.ts
- verify-retirement.ts
- workKey
- accept-stage-result.ts
- LessonReviewActions.tsx
- notifications.ts
- checkpoint-completion.ts
- read-command.ts
- assertDeliveryMayMutate
- sanitize
- .save
- OfficeScene.tsx
- .transaction
- ITDeskBlockers.tsx
- ref_node_crypto
- accessibility-sources.ts
- read-only-stop.ts
- hours-history.ts
- CommandFailure
- security.ts
- report-evidence.ts
- ref_node_path
- .getEffect
- write-boundary.ts
- delivery-preview.ts
- MaintenanceRun
- shared.ts
- deliveryInputSha256
- control-store.ts
- delivery-retry.ts
- original-git.ts
- remove-candidate.ts
- source-scan-archive.ts
- contracts/failed-check-diagnosis.ts
- marker-correction.ts
- replay.ts
- vendor-issue.ts
- enrollment-gate.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- supersedingDelivery
- time-scope.ts
- run-accounting.ts
- recorded-gh-command.ts
- inspect.ts
- pr-observation-graphql.ts
- validate-stage.ts
- transport.ts
- currentAssignment
- poll-timings.ts
- metered-runner.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- RecoveryReadEvidence
- excerpts.ts
- resolve-recipient.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- covered-alert/observe.ts
- readBoundedNoFollowSync
- store.ts
- publish-refresh.cjs
- pr-observation-shape.ts
- provider-observation.ts
- prewriter.ts
- audit.ts
- projectPolicy
- goal-evidence.ts
- projects.ts
- display-check.ts
- action-maintenance.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- OfficeProject
- useLiveTiming.ts
- telemetry/report.ts
- team-conversation-pump.ts
- pnpm-age-violation.ts
- digest
- pre-tool-command-inventory.ts
- preferences-store.ts
- TelemetryPanel.tsx
- vendor-issue-operator.ts
- github-context.ts
- cms-handoff/capture.ts
- owned-artifact.ts
- repoRoot
- session-scope.ts
- recorded-gh-command.ts
- store/effects.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- scan.ts
- history-budget.ts
- proof-comment.ts
- worker-runtime.ts
- windowFor
- conversations/conversations.ts
- reconcile-merges.cjs
- bound-writer.ts
- it-report.ts
- features/publication.ts
- cms-source-coverage.ts
- on-merge-sync.cjs
- pre-push-boundary.ts
- ref_zod
- discovery-prompts.ts
- work-results/scheduled.ts
- ref_node_util
- goal-reviews.ts
- live-reach.ts
- isSha
- incidents.ts
- daily-cto.ts
- scoped-reads.ts
- service-plist.ts
- rate-limit-samples.ts
- validate_pr_body.cjs
- Role
- original-evidence.ts
- release-marker-policy.ts
- refusal.ts
- detail-html.cjs
- compare-handoffs.ts
- OfficeConfigView.tsx
- serve-graph.cjs
- scheduler.ts
- api-routes.ts
- conflict-refresh-budget.ts
- validate_wiki_pr_body.cjs
- interrupted-work-recovery.ts
- DeploymentFence
- Store
- restoreInPlace
- claude-session-context.ts
- command-registry.ts
- merge-summary.ts
- seeded-office-lessons.ts
- session-coverage.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- salvage-worktree.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- incident-command.ts
- CommittedBrain
- open-issue-list.ts
- spawn-command.ts
- wait-idle.ts
- session-snapshot-cleanup.ts
- limitFindings
- packed-consumer-pnpm.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 771 edges
2. `TicketJob` - 460 edges
3. `digest()` - 396 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 215 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 165 edges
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

## Communities (224 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (41): readOnlyHistory(), stoppedDeliveryTitle(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), wikiWriterWait(), gateFeatureWork() (+33 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+30 more)

### Community 2 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (80): coveredIssueReadback(), closure(), comment(), AlertContext, coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody() (+72 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (116): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+108 more)

### Community 4 - "EffectIntent"
Cohesion: 0.03
Nodes (153): queueMergeNotice(), accountedWrite(), publishedHead(), sha(), findingsBlock(), MISSING_NATIVE_LINK, botAccount(), LABEL (+145 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (111): retryRead(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), retainsMetadataAdvisories() (+103 more)

### Community 6 - "hasUncertainEffects"
Cohesion: 0.09
Nodes (40): draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), metadataParkRecheck(), Park, parkLease() (+32 more)

### Community 7 - "repair.ts"
Cohesion: 0.11
Nodes (44): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+36 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (76): authors, LinkedFeatures(), Briefing(), EmployeeJournal(), MemoryRow(), ReviewTable(), Thread(), useTeam() (+68 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (122): bindLegacyRetries(), LEGACY_LIMIT, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger (+114 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (43): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+35 more)

### Community 11 - "knowledge.ts"
Cohesion: 0.09
Nodes (37): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), learningSignals() (+29 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.05
Nodes (61): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+53 more)

### Community 13 - "Ticket"
Cohesion: 0.04
Nodes (77): APPROACH_GUIDANCE, reviewInstructions(), carriedNotRepeated(), changeScopeNote(), Scoped, intakeMembership(), JiraOperations, movedHeadNote() (+69 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (75): createConversationDrafts(), outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), App() (+67 more)

### Community 15 - "FeatureWorkspace.tsx"
Cohesion: 0.07
Nodes (52): KnowledgeActivity, KnowledgeActivityPage, FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments() (+44 more)

### Community 16 - "goal-reporting.ts"
Cohesion: 0.16
Nodes (23): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+15 more)

### Community 17 - "work.ts"
Cohesion: 0.08
Nodes (40): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+32 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (87): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+79 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.12
Nodes (16): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+8 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (42): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), withDemand(), appendLearningFacts() (+34 more)

### Community 21 - "route-activation.ts"
Cohesion: 0.07
Nodes (64): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+56 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), readBackConversations() (+44 more)

### Community 23 - "index.ts"
Cohesion: 0.07
Nodes (28): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+20 more)

### Community 24 - "handsOff"
Cohesion: 0.05
Nodes (118): backlogPromotionActionFields(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, deliveryIntakeBlocker(), gateRegisteredDelivery() (+110 more)

### Community 25 - ".emit"
Cohesion: 0.11
Nodes (32): configureChannelNotices(), configureNotices(), recoverCTOInput(), clearOwnership(), quotaRestartDecision(), boardPreflightCandidate(), DiscoveryResumeInput, requeueWaitedImplement() (+24 more)

### Community 26 - "process.ts"
Cohesion: 0.05
Nodes (83): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+75 more)

### Community 27 - "TicketJob"
Cohesion: 0.03
Nodes (149): BasePreflightBoardRetry, exhaustBasePreflight(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), scratchInstructions(), removeAdoptedClone(), OPEN_FINDINGS_STOP (+141 more)

### Community 28 - "engine.ts"
Cohesion: 0.06
Nodes (30): noQuotaHold, ResumeProject, continueImplementation(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+22 more)

### Community 29 - "checkedProjectKey"
Cohesion: 0.04
Nodes (103): knowledgeActivity(), knowledgeActivityPage(), assessments(), forLesson(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common (+95 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (52): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing (+44 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (34): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+26 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (55): ControllerEffects, DEPLOY_PROJECT, deployLockPath(), deployPaths(), publishDurable(), writeDurableIfAbsent(), approvedReview(), approvedTargets() (+47 more)

### Community 33 - "deploy.ts"
Cohesion: 0.09
Nodes (60): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), abandon(), advance() (+52 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.13
Nodes (57): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+49 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (76): discoveredAuthor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches() (+68 more)

### Community 36 - "observed.ts"
Cohesion: 0.07
Nodes (67): commit(), positiveProviderId(), workflowComparison(), confirmedBy(), Curation, CurationAction, mergeEvidence(), lessonInProject() (+59 more)

### Community 37 - "artifact"
Cohesion: 0.03
Nodes (199): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+191 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (78): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+70 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (70): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+62 more)

### Community 40 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (16): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+8 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (82): CheckoutMismatch, afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+74 more)

### Community 42 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 43 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 44 - "brain/brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): ProducedIssue, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+13 more)

### Community 45 - "subjectKey"
Cohesion: 0.07
Nodes (54): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId() (+46 more)

### Community 46 - "plan-handoff.ts"
Cohesion: 0.07
Nodes (54): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+46 more)

### Community 47 - "close-office-improvement.ts"
Cohesion: 0.20
Nodes (16): displayDescendant(), inHistoryOf(), regression(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+8 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (54): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+46 more)

### Community 49 - "offices.ts"
Cohesion: 0.05
Nodes (16): ConversationRetry, reconcileConversation(), QuestionNotifications, bindGitHubRunner(), GitHubCalls, connectInitiative(), hasUnsavedOfficeMirror(), DELIVERY_CONCURRENCY (+8 more)

### Community 50 - "outbox.ts"
Cohesion: 0.09
Nodes (39): currentOutbox(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+31 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), actionFacts(), ActionStores, currentContract(), finding(), readback, Source (+57 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.09
Nodes (30): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor() (+22 more)

### Community 53 - "Outbox.tsx"
Cohesion: 0.05
Nodes (57): ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), send(), ConversationDraft, handoffStatusLabel, SendMessage (+49 more)

### Community 54 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (33): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+25 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "private-draft.ts"
Cohesion: 0.18
Nodes (34): commandFeature(), stageBudget(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption(), draftInputDigest() (+26 more)

### Community 57 - "verify-retirement.ts"
Cohesion: 0.15
Nodes (25): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+17 more)

### Community 58 - "workKey"
Cohesion: 0.04
Nodes (75): completedPRReview(), completedPRReviews(), completedPreparation(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact() (+67 more)

### Community 59 - "accept-stage-result.ts"
Cohesion: 0.08
Nodes (47): currentBoundWorker(), readBoundRecovery(), acceptStageResult(), openFindingsStop(), StageContext, acceptConflictRepair(), recordJobApproach(), deliveryNextStage() (+39 more)

### Community 60 - "LessonReviewActions.tsx"
Cohesion: 0.08
Nodes (37): knowledgeOutbox(), lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS (+29 more)

### Community 61 - "notifications.ts"
Cohesion: 0.09
Nodes (25): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), MergeNotifications, NoticeSettings, noticeState(), reconcileNoticeConfirmations() (+17 more)

### Community 62 - "checkpoint-completion.ts"
Cohesion: 0.11
Nodes (20): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+12 more)

### Community 63 - "read-command.ts"
Cohesion: 0.28
Nodes (10): publicationClosingQuery, publishedClosingIssues(), assertExistingPublication(), ExistingPublicationConflict, protectedOriginalClaim(), accountRead(), publicationHasNativeLink(), publicationReadArgs() (+2 more)

### Community 64 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (109): assertDeliveryMayMutate(), admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+101 more)

### Community 65 - "sanitize"
Cohesion: 0.07
Nodes (79): CommentReceipt, ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState() (+71 more)

### Community 66 - ".save"
Cohesion: 0.10
Nodes (57): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+49 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+57 more)

### Community 68 - ".transaction"
Cohesion: 0.12
Nodes (39): featureItemComplete(), reconcileFeatureCompletion(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), helperTelemetry(), reserveReplacement() (+31 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.25
Nodes (12): assignmentDiagnostics(), diagnosticContext(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), ITDeskBlockers() (+4 more)

### Community 70 - "ref_node_crypto"
Cohesion: 0.07
Nodes (58): approveFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+50 more)

### Community 71 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (28): GitHubOperations, writerRefused(), writerSuccessor(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding (+20 more)

### Community 72 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+25 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.08
Nodes (40): Finding, Attempt, spentHours(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+32 more)

### Community 74 - "CommandFailure"
Cohesion: 0.14
Nodes (14): CommandFailure, currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+6 more)

### Community 75 - "security.ts"
Cohesion: 0.04
Nodes (88): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+80 more)

### Community 76 - "report-evidence.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 77 - "ref_node_path"
Cohesion: 0.04
Nodes (74): outputs, writer(), cleanupDeliveryScratch(), pushArguments(), quotaProposal(), Candidate, recordedPush(), readRejection() (+66 more)

### Community 78 - ".getEffect"
Cohesion: 0.05
Nodes (132): resumeBasePreflightBoard(), recheckBasePreflight(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), writerRestartPending(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+124 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.12
Nodes (26): operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), claimRefusal(), executeGitHubWrite(), Identified, newWriter() (+18 more)

### Community 80 - "delivery-preview.ts"
Cohesion: 0.29
Nodes (10): commitChanges(), deliveryPreview(), command, Entry, Practice, previewEnabled(), previewStore(), projects (+2 more)

### Community 81 - "MaintenanceRun"
Cohesion: 0.13
Nodes (29): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, inspectHistoricalCommands(), bindOriginalComments(), readOriginalComments(), must(), proveOriginalFollowUp() (+21 more)

### Community 82 - "shared.ts"
Cohesion: 0.03
Nodes (167): cleanupDue(), retryCandidateCleanup(), observeCoveredAlert(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, implementationLane(), rejectStalePromotions() (+159 more)

### Community 83 - "deliveryInputSha256"
Cohesion: 0.10
Nodes (64): hasOrdinaryLaneWrite(), laneEffectKey(), resolveDeliveryWork(), assertCurrent(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, assertBoardAdmissionBinding() (+56 more)

### Community 84 - "control-store.ts"
Cohesion: 0.19
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 85 - "delivery-retry.ts"
Cohesion: 0.06
Nodes (81): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+73 more)

### Community 86 - "original-git.ts"
Cohesion: 0.15
Nodes (13): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+5 more)

### Community 87 - "remove-candidate.ts"
Cohesion: 0.20
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 88 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 89 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.40
Nodes (9): FailedCheckDiagnosis, FailedCheckIdentity, failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail() (+1 more)

### Community 90 - "marker-correction.ts"
Cohesion: 0.04
Nodes (135): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+127 more)

### Community 91 - "replay.ts"
Cohesion: 0.12
Nodes (22): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+14 more)

### Community 92 - "vendor-issue.ts"
Cohesion: 0.18
Nodes (20): closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+12 more)

### Community 93 - "enrollment-gate.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), createFeature(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+51 more)

### Community 94 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+15 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (56): original(), BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+48 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (43): DELAYS, MAX_EXECUTIONS, MAX_REPLANS, FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument (+35 more)

### Community 97 - "supersedingDelivery"
Cohesion: 0.23
Nodes (12): finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery() (+4 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.11
Nodes (38): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), JiraWorklogAttempt (+30 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.05
Nodes (68): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout (+60 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "inspect.ts"
Cohesion: 0.14
Nodes (19): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+11 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 103 - "validate-stage.ts"
Cohesion: 0.19
Nodes (15): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+7 more)

### Community 104 - "transport.ts"
Cohesion: 0.14
Nodes (21): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+13 more)

### Community 105 - "currentAssignment"
Cohesion: 0.06
Nodes (53): assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), withoutReviewAdvisories(), DeliveryAuthorityInput, assertUnpublishedEffects(), CloseoutSupervisionProofRef (+45 more)

### Community 106 - "poll-timings.ts"
Cohesion: 0.07
Nodes (34): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+26 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.07
Nodes (47): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+39 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (46): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+38 more)

### Community 110 - "common.cjs"
Cohesion: 0.16
Nodes (24): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+16 more)

### Community 111 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "RecoveryReadEvidence"
Cohesion: 0.11
Nodes (16): PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap, RecoveryReadPoll, breakdown(), emptyPhysical() (+8 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "resolve-recipient.ts"
Cohesion: 0.17
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.20
Nodes (20): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+12 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "covered-alert/observe.ts"
Cohesion: 0.25
Nodes (15): assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject(), pinHistory(), readFixedAlert(), targetOid(), trackingIdentity() (+7 more)

### Community 122 - "readBoundedNoFollowSync"
Cohesion: 0.21
Nodes (14): done(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+6 more)

### Community 123 - "store.ts"
Cohesion: 0.05
Nodes (74): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+66 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "pr-observation-shape.ts"
Cohesion: 0.27
Nodes (14): failPRInventory(), PRInventoryError, ObservedPR, enumValue(), graphqlPR(), mapped(), member(), MERGEABLE (+6 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.08
Nodes (40): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+32 more)

### Community 127 - "prewriter.ts"
Cohesion: 0.27
Nodes (10): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+2 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - "projectPolicy"
Cohesion: 0.07
Nodes (42): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+34 more)

### Community 130 - "goal-evidence.ts"
Cohesion: 0.23
Nodes (12): githubPRDescription(), closingDirectives(), restPR(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), collectAzureGoalDocuments(), EvidenceStore (+4 more)

### Community 131 - "projects.ts"
Cohesion: 0.06
Nodes (66): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+58 more)

### Community 132 - "display-check.ts"
Cohesion: 0.06
Nodes (76): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+68 more)

### Community 133 - "action-maintenance.ts"
Cohesion: 0.53
Nodes (4): ActionFact, harperReviewed(), maintenanceAction(), nativeReadbackOwner()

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
Cohesion: 0.07
Nodes (38): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate() (+30 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.12
Nodes (26): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+18 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "OfficeProject"
Cohesion: 0.14
Nodes (26): IntakeView, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+18 more)

### Community 142 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 144 - "team-conversation-pump.ts"
Cohesion: 0.12
Nodes (45): assertConversationReadback(), consultDeliveryTeam(), validateDiscussionHelp(), finishLegacyItReadback(), pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff() (+37 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.25
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 146 - "digest"
Cohesion: 0.06
Nodes (78): readBoundResult(), inspect(), assessOriginal(), privatePath(), inheritedOverrides, inspectionEnv, inspectionOverrides(), accounting (+70 more)

### Community 147 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 150 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 151 - "github-context.ts"
Cohesion: 0.05
Nodes (85): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), identity, input, publishedConflict() (+77 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (37): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+29 more)

### Community 153 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (61): project, [projectId, jobId, ...extra], isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), originalQuotaReceipts() (+53 more)

### Community 154 - "repoRoot"
Cohesion: 0.15
Nodes (17): main(), parse(), fs, main(), parse(), path, atomicWrite(), repoRoot() (+9 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (21): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+13 more)

### Community 157 - "store/effects.ts"
Cohesion: 0.10
Nodes (27): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+19 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+2 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "scan.ts"
Cohesion: 0.14
Nodes (22): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, incident (+14 more)

### Community 161 - "history-budget.ts"
Cohesion: 0.22
Nodes (6): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, Execute

### Community 162 - "proof-comment.ts"
Cohesion: 0.19
Nodes (21): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+13 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (56): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+48 more)

### Community 164 - "windowFor"
Cohesion: 0.33
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 165 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (19): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+11 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "bound-writer.ts"
Cohesion: 0.23
Nodes (11): validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, QuotaRoute, setting (+3 more)

### Community 168 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 169 - "features/publication.ts"
Cohesion: 0.28
Nodes (8): assertEnrollable(), publishFeature(), canReleaseOrdinary(), offerOrdinaryRelease(), QuestionOwnership, reconcilePublication(), uncertainPublications(), reserveIdentity()

### Community 170 - "cms-source-coverage.ts"
Cohesion: 0.15
Nodes (18): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId(), canonicalObservationTime() (+10 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (36): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+28 more)

### Community 172 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 173 - "ref_zod"
Cohesion: 0.11
Nodes (26): Fetch, NpmPublication, statementSchema, captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding() (+18 more)

### Community 174 - "discovery-prompts.ts"
Cohesion: 0.26
Nodes (10): discoveryPrompt(), planPrompt(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+2 more)

### Community 175 - "work-results/scheduled.ts"
Cohesion: 0.29
Nodes (10): runEvidence(), group(), ExaminedRun, earlier(), Lineage, Root, runKey(), scheduled() (+2 more)

### Community 176 - "ref_node_util"
Cohesion: 0.06
Nodes (98): reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), originalRefusalResult(), byteDigest(), pathWithin(), readReviewBytes() (+90 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+12 more)

### Community 178 - "live-reach.ts"
Cohesion: 0.24
Nodes (10): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls(), claudeError(), ErrorMetadata, schemaErrorMetadata() (+2 more)

### Community 179 - "isSha"
Cohesion: 0.35
Nodes (9): historyOid(), ambiguous(), commitSeries(), LandedPull, landingBoundary(), Read, targetUpdate(), windows (+1 more)

### Community 180 - "incidents.ts"
Cohesion: 0.04
Nodes (85): planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+77 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.10
Nodes (19): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+11 more)

### Community 182 - "scoped-reads.ts"
Cohesion: 0.29
Nodes (8): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, ScopedReadFacts, EditReceipt

### Community 183 - "service-plist.ts"
Cohesion: 0.11
Nodes (30): ROOT, ActiveRelease, BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+22 more)

### Community 184 - "rate-limit-samples.ts"
Cohesion: 0.06
Nodes (31): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, Runner, AppPrincipals, AppReadiness, serviceAppPrincipals (+23 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.07
Nodes (92): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest() (+84 more)

### Community 187 - "original-evidence.ts"
Cohesion: 0.31
Nodes (9): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), OriginalGap, originalWorkflowEvidence() (+1 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "refusal.ts"
Cohesion: 0.31
Nodes (9): accountKey(), retainQuotaRefusal(), attachments, classifyRefusal(), confirmedRefusal(), loginRoute(), metadata, refusalProof() (+1 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.13
Nodes (15): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 195 - "api-routes.ts"
Cohesion: 0.10
Nodes (34): resumeSwitch(), respond(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext, declaredWithin(), deploymentFenceGate() (+26 more)

### Community 196 - "conflict-refresh-budget.ts"
Cohesion: 0.36
Nodes (8): namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 199 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceGateContext

### Community 200 - "Store"
Cohesion: 0.04
Nodes (71): claimOwnsReviewStage(), acceptedConflictUpdate(), readAttestedLeadResult(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), effectId, input (+63 more)

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 203 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 204 - "merge-summary.ts"
Cohesion: 0.36
Nodes (7): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), mergeText()

### Community 205 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 206 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 216 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 218 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 219 - "spawn-command.ts"
Cohesion: 0.13
Nodes (22): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+14 more)

### Community 220 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 221 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 222 - "limitFindings"
Cohesion: 0.83
Nodes (4): limitFindings(), apply(), reserve(), selection()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `tracking-issue.ts`, `EffectIntent`, `metadata-admission.ts`, `hasUncertainEffects`, `run-retrospective.ts`, `weekly-rollup.ts`, `knowledge.ts`, `Ticket`, `goal-reporting.ts`, `work.ts`, `decide-review.ts`, `github/issue-publication.ts`, `retrospective-subject.ts`, `route-activation.ts`, `blocker-followups.ts`, `handsOff`, `.emit`, `process.ts`, `TicketJob`, `engine.ts`, `checkedProjectKey`, `judge-resumes.ts`, `cost-ledger.ts`, `read-inventory.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `observed.ts`, `artifact`, `agents.ts`, `ref_node_sqlite`, `controller-runtime.ts`, `ticket-stage-runner.ts`, `JiraIssuePublisher`, `state-parts.ts`, `brain/brain-maintenance.ts`, `subjectKey`, `plan-handoff.ts`, `close-office-improvement.ts`, `offices.ts`, `outbox.ts`, `stopped-record.ts`, `it-specialist.ts`, `identity-runtime.ts`, `private-draft.ts`, `verify-retirement.ts`, `workKey`, `accept-stage-result.ts`, `notifications.ts`, `checkpoint-completion.ts`, `read-command.ts`, `assertDeliveryMayMutate`, `sanitize`, `.save`, `.transaction`, `ITDeskBlockers.tsx`, `ref_node_crypto`, `accessibility-sources.ts`, `read-only-stop.ts`, `hours-history.ts`, `CommandFailure`, `ref_node_path`, `.getEffect`, `write-boundary.ts`, `delivery-preview.ts`, `MaintenanceRun`, `shared.ts`, `deliveryInputSha256`, `control-store.ts`, `delivery-retry.ts`, `remove-candidate.ts`, `marker-correction.ts`, `vendor-issue.ts`, `enrollment-gate.ts`, `source-review-evidence.ts`, `supersedingDelivery`, `time-scope.ts`, `run-accounting.ts`, `inspect.ts`, `pr-observation-graphql.ts`, `validate-stage.ts`, `currentAssignment`, `poll-timings.ts`, `jira-time.ts`, `session-bridge.ts`, `covered-alert/observe.ts`, `readBoundedNoFollowSync`, `store.ts`, `provider-observation.ts`, `prewriter.ts`, `projectPolicy`, `goal-evidence.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `OfficeProject`, `telemetry/report.ts`, `team-conversation-pump.ts`, `digest`, `github-context.ts`, `cms-handoff/capture.ts`, `owned-artifact.ts`, `store/effects.ts`, `proof-comment.ts`, `worker-runtime.ts`, `conversations/conversations.ts`, `bound-writer.ts`, `features/publication.ts`, `ref_zod`, `ref_node_util`, `goal-reviews.ts`, `incidents.ts`, `scoped-reads.ts`, `Role`, `original-evidence.ts`, `scheduler.ts`, `api-routes.ts`, `interrupted-work-recovery.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08244897959183674 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `projectPolicy`, `tracking-issue.ts`, `officeTime`, `EffectIntent`, `metadata-admission.ts`, `hasUncertainEffects`, `run-retrospective.ts`, `App.tsx`, `goal-reporting.ts`, `digest`, `decide-review.ts`, `retrospective-subject.ts`, `github-context.ts`, `handsOff`, `owned-artifact.ts`, `scan.ts`, `resume-arrivals.ts`, `proof-comment.ts`, `artifact`, `bound-writer.ts`, `ticket-stage-runner.ts`, `subjectKey`, `plan-handoff.ts`, `ref_node_util`, `outbox.ts`, `stopped-record.ts`, `it-specialist.ts`, `verify-retirement.ts`, `Role`, `accept-stage-result.ts`, `workKey`, `original-evidence.ts`, `read-command.ts`, `assertDeliveryMayMutate`, `scheduler.ts`, `conflict-refresh-budget.ts`, `interrupted-work-recovery.ts`, `Store`, `CommandFailure`, `ref_node_path`, `.getEffect`, `shared.ts`, `deliveryInputSha256`, `delivery-retry.ts`, `remove-candidate.ts`, `contracts/failed-check-diagnosis.ts`, `marker-correction.ts`, `enrollment-gate.ts`, `inspect.ts`, `validate-stage.ts`, `currentAssignment`, `poll-timings.ts`, `covered-alert/observe.ts`, `prewriter.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10453283996299723 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `audit.ts`, `EffectIntent`, `metadata-admission.ts`, `hasUncertainEffects`, `maintenance/maintenance.ts`, `github-context.ts`, `owned-artifact.ts`, `.emit`, `TicketJob`, `store/effects.ts`, `worker-runtime.ts`, `observed.ts`, `artifact`, `ref_zod`, `plan-handoff.ts`, `ref_node_util`, `verify-retirement.ts`, `workKey`, `accept-stage-result.ts`, `release-marker-policy.ts`, `original-evidence.ts`, `Role`, `assertDeliveryMayMutate`, `sanitize`, `Store`, `ref_node_path`, `.getEffect`, `MaintenanceRun`, `shared.ts`, `deliveryInputSha256`, `delivery-retry.ts`, `marker-correction.ts`, `source-review-evidence.ts`, `currentAssignment`, `covered-alert/observe.ts`, `store.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `tracking-issue.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056633663366336635 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06361101429069362 - nodes in this community are weakly interconnected._