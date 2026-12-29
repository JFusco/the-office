# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2045 files · ~939,665 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11334 nodes · 54109 edges · 218 communities (210 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1550 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `38354b4c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- project-graphql.ts
- conversations/conversations.ts
- MapView.tsx
- officeTime
- hasUncertainEffects
- publish-pr.ts
- process.ts
- run-retrospective.ts
- resume-arrivals.ts
- agents.ts
- decide-review.ts
- plan-competition.ts
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- park-unadmitted-metadata.ts
- assessDeliveryEligibility
- metadata-admission.ts
- azure.ts
- security.ts
- App.tsx
- outbox.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- lifecycle/contract.ts
- display-check.ts
- .save
- owned-artifact.ts
- worker-runtime.ts
- EffectIntent
- PeoplePanel.tsx
- resume-arrivals.ts
- OfficeProject
- shared.ts
- tracking-issue.ts
- ref_node_sqlite
- readBoundedNoFollowSync
- evidence-digest.ts
- link-draft-issue.ts
- knowledge.ts
- covered-alert/observe.ts
- trial-pr-edit.ts
- incidents.ts
- scheduled-captures.ts
- offices.ts
- identity-runtime.ts
- cx
- admit-improvement.ts
- Outbox.tsx
- ref_node_crypto
- credential-spans.ts
- stopped-record.ts
- reconcileGitHubWrite
- task-briefing.ts
- holdReason
- maintenance/maintenance.ts
- brain-suggestion.ts
- cms-handoff/capture.ts
- blocker-followups.ts
- record-push.ts
- qa/assignment.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- provider-observation.ts
- accept-stage-result.ts
- proof-comment.ts
- coordination-pump.ts
- scheduler.ts
- delivery-retry.ts
- sanitize
- observe-reservations.ts
- investigations/ledger.ts
- judge-resumes.ts
- jira-azure/issue-publication.ts
- original-git.ts
- scheduled-work.ts
- engine.ts
- github-calls.ts
- scan.ts
- Execute
- promotion-pr.ts
- ticket-evidence.ts
- Conversation.tsx
- .transaction
- bot-redo/request.ts
- read-only-stop.ts
- on-merge-sync.cjs
- hours-history.ts
- TicketJob
- pnpm-age-violation.ts
- source-scan-archive.ts
- write-boundary.ts
- paired-tests.ts
- continue-unsealed-qa.ts
- local-config.ts
- common.cjs
- unpublished-candidate.ts
- brain/brain-maintenance.ts
- TelemetryPanel.tsx
- preferences-store.ts
- control-store.ts
- handsOff
- ref_node_fs
- .getEffect
- failed-native-archive.ts
- qa-diagnostics.ts
- readiness/failed-check-diagnosis.ts
- snapshot-stores.ts
- goal-reviews.ts
- indeterminate
- github-delivery.ts
- ref_zod
- publish-refresh.cjs
- service-health.ts
- copy.ts
- time-ledger.ts
- accessibility-sources.ts
- merge-wiki-sync.cjs
- Coordinator
- daily-cto.ts
- return-to-pickup.ts
- failed-check-execution.ts
- observe-github-merges.ts
- run-accounting.ts
- assignment-prompt.ts
- recovery-read-scope.ts
- audit-plan-candidates.cjs
- sign-in-unpark.ts
- DeploymentFence
- ITDeskBlockers.tsx
- work.ts
- transport.ts
- useLiveTiming.ts
- retry-publication.ts
- session-context-client.ts
- scoped-reads.ts
- compare-handoffs.ts
- metadata-context.ts
- session-bridge.ts
- call-ledger.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- enrollment-gate.ts
- pr-metadata.ts
- QuestionStepper.tsx
- session-context-file.ts
- intake-owner.ts
- GitHubDelivery
- vendor-readback-action.ts
- harness-baseline.ts
- delivery-scratch.ts
- RecoveryReadEvidence
- recorded-gh-command.ts
- pr-observation-graphql.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- .now
- validate_wiki_pr_body.cjs
- session-context-file.ts
- refresh-issue-state.cjs
- assertDeliveryMayMutate
- incident-command.ts
- cms-handoff/ledger.ts
- recorded-gh-command.ts
- spawn-command.ts
- session-scope.ts
- marker-correction.ts
- move-aside.ts
- dependabot-tracker-timeline.ts
- route-activation.ts
- it-request.ts
- TeamMessage
- publisher-wait.ts
- handover-cms.ts
- excerpts.ts
- npm-proof.ts
- harnessDelivers
- history-budget.ts
- source-comparison-packet.ts
- restoreInPlace
- source-review-boundary.ts
- GitHubOperations
- reconcile-merges.cjs
- ContextThread
- release-marker-policy.ts
- observed.ts
- windowFor
- wait-idle.ts
- create-candidate.ts
- assignment-poll.ts
- packed-consumer-pnpm.ts
- detail-html.cjs
- .emit
- telemetry/report.ts
- session-coverage.ts
- retrospective-subject.ts
- retired-links.cjs
- HistoryRefusal
- SessionBridge
- validate_pr_body.cjs
- extract-worker.mjs
- features.ts
- extract-worker.mjs
- ref_node_child_process
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 799 edges
2. `TicketJob` - 488 edges
3. `digest()` - 440 edges
4. `GitHubDelivery` - 270 edges
5. `command()` - 219 edges
6. `holdReason()` - 211 edges
7. `currentAssignment()` - 208 edges
8. `workKey()` - 175 edges
9. `StageResult` - 165 edges
10. `OfficeSnapshot` - 161 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts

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
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/scheduling/requests.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (218 total, 8 thin omitted)

### Community 0 - "project-graphql.ts"
Cohesion: 0.09
Nodes (61): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+53 more)

### Community 1 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (36): assertConversationReadback(), ConversationResultSchema, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+28 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.03
Nodes (101): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+93 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (135): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+127 more)

### Community 4 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (108): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), draftStoppedByInvestigation(), isInvestigationClaim(), boardOnly() (+100 more)

### Community 5 - "publish-pr.ts"
Cohesion: 0.10
Nodes (58): retryRead(), queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush() (+50 more)

### Community 6 - "process.ts"
Cohesion: 0.05
Nodes (52): credentialOptions(), inHistoryOf(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), blob (+44 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (99): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+91 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (93): writerOutbox(), deliveryRoles, TicketProgress, vendorRejectionRun(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+85 more)

### Community 9 - "agents.ts"
Cohesion: 0.03
Nodes (108): ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+100 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.05
Nodes (118): decisionMarker(), assertParkLocal(), DECISION_KINDS, needsDecision(), park(), RefusalPickupParkFailure, HarnessPark, recordMetadataPark() (+110 more)

### Community 11 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 12 - "call-scope.ts"
Cohesion: 0.07
Nodes (50): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+42 more)

### Community 13 - "index.ts"
Cohesion: 0.04
Nodes (75): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+67 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.09
Nodes (65): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+57 more)

### Community 15 - "park-unadmitted-metadata.ts"
Cohesion: 0.19
Nodes (13): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+5 more)

### Community 16 - "assessDeliveryEligibility"
Cohesion: 0.07
Nodes (69): inheritedOverrides, inspectionOverrides(), deliveryAdmission(), assessDeliveryEligibility(), receipt(), completedBaseRequestClaim(), Pull, verifyConflictTarget() (+61 more)

### Community 17 - "metadata-admission.ts"
Cohesion: 0.09
Nodes (51): metadataCarriedAdvisoryIds(), ownedBefore(), reviewAdvisoryIds(), assertMetadataRecheckCardsCurrent(), metadataReturnEffectIds(), recoverMetadataPark(), retirePreparedParkWrites(), assertDescriptionScope() (+43 more)

### Community 18 - "azure.ts"
Cohesion: 0.10
Nodes (34): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+26 more)

### Community 19 - "security.ts"
Cohesion: 0.04
Nodes (88): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+80 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (61): activity, modes, TeamSettings(), TrialSummary(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT (+53 more)

### Community 21 - "outbox.ts"
Cohesion: 0.09
Nodes (36): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+28 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (64): ActionFact, actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction() (+56 more)

### Community 23 - "index.tsx"
Cohesion: 0.04
Nodes (114): filingGap(), lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), authors, FeatureConversation() (+106 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (68): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+60 more)

### Community 25 - "deploy.ts"
Cohesion: 0.06
Nodes (78): Body, DeploymentFenceState, fenceTokenDigest(), ActiveRelease, readActiveRelease(), StoreDatabase, ControllerEffects, controllerEffects() (+70 more)

### Community 26 - "lifecycle/contract.ts"
Cohesion: 0.24
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 27 - "display-check.ts"
Cohesion: 0.06
Nodes (67): sourceVersions(), displayDescendant(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+59 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (48): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+40 more)

### Community 29 - "owned-artifact.ts"
Cohesion: 0.07
Nodes (62): ghConfigIsCurrent(), deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+54 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (56): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), assertBriefingScope(), ModelRoute, toolActivity(), workerActivity() (+48 more)

### Community 31 - "EffectIntent"
Cohesion: 0.06
Nodes (48): Write, assertEnrollable(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+40 more)

### Community 32 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (72): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+64 more)

### Community 34 - "OfficeProject"
Cohesion: 0.12
Nodes (26): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+18 more)

### Community 35 - "shared.ts"
Cohesion: 0.03
Nodes (184): ConversationRetry, isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), readBoundRecovery(), readBoundResult() (+176 more)

### Community 36 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (56): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue() (+48 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+59 more)

### Community 38 - "readBoundedNoFollowSync"
Cohesion: 0.15
Nodes (22): readBoundedNoFollowSync(), contractCli(), accountKey(), currentSubscription(), attachments, classifyRefusal(), confirmedRefusal(), loginRoute() (+14 more)

### Community 39 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift(), RequirementPostimage

### Community 40 - "link-draft-issue.ts"
Cohesion: 0.12
Nodes (31): pendingQuotaBaseRecovery(), publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL (+23 more)

### Community 41 - "knowledge.ts"
Cohesion: 0.07
Nodes (75): assessLessonGap(), assessment, sentence, knowledgeChatPrompt(), chatRecords(), confirmedBy(), checkExistingWork(), coverageHead() (+67 more)

### Community 42 - "covered-alert/observe.ts"
Cohesion: 0.16
Nodes (27): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix() (+19 more)

### Community 43 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (70): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+62 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), incidentId() (+44 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (55): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+47 more)

### Community 46 - "offices.ts"
Cohesion: 0.07
Nodes (15): reconcileConversation(), QuestionNotifications, connectInitiative(), CommittedBrain, hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS (+7 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), assignableUsers() (+17 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (66): labels, outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask() (+58 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (73): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+65 more)

### Community 50 - "Outbox.tsx"
Cohesion: 0.07
Nodes (43): OwnerStepItem, ownerStepItems(), signIn(), knowledgeOutbox(), OwnerSteps, isCmsVendorStop(), checkpointWorkHistory(), runStatusLabels (+35 more)

### Community 51 - "ref_node_crypto"
Cohesion: 0.08
Nodes (52): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+44 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck (+55 more)

### Community 54 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (45): defaultPickupStatus(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+37 more)

### Community 55 - "task-briefing.ts"
Cohesion: 0.04
Nodes (69): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+61 more)

### Community 56 - "holdReason"
Cohesion: 0.03
Nodes (204): recordJobApproach(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+196 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): qualify(), ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate() (+29 more)

### Community 58 - "brain-suggestion.ts"
Cohesion: 0.10
Nodes (22): brainMaintenance(), PUBLICATION_EVIDENCE, Origin, previewResult, PrivatePreview, safe(), suggestion, text (+14 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (57): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+49 more)

### Community 61 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 62 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+19 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (57): original(), BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+49 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (72): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+64 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 66 - "provider-observation.ts"
Cohesion: 0.07
Nodes (45): commit(), positiveProviderId(), workflowComparison(), correlatedBuild(), wikiRepair, checks, checkWikiMerge(), earlierChecker (+37 more)

### Community 67 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (71): currentBoundWorker(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), acceptStageResult() (+63 more)

### Community 68 - "proof-comment.ts"
Cohesion: 0.21
Nodes (20): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+12 more)

### Community 69 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (44): reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), stampAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+36 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.12
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+44 more)

### Community 72 - "sanitize"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.06
Nodes (73): material(), reservationOutbox(), failedTargetRun(), failing, passing, PushEvidence, PushResult, targetPush() (+65 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (61): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationEvidence() (+53 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (45): invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits() (+37 more)

### Community 76 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (12): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+4 more)

### Community 77 - "original-git.ts"
Cohesion: 0.14
Nodes (32): Classification, fetchMissingTips(), MarkerObservation, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries() (+24 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+37 more)

### Community 79 - "engine.ts"
Cohesion: 0.06
Nodes (25): noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+17 more)

### Community 80 - "github-calls.ts"
Cohesion: 0.10
Nodes (16): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, serviceIdentity (+8 more)

### Community 81 - "scan.ts"
Cohesion: 0.06
Nodes (77): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+69 more)

### Community 82 - "Execute"
Cohesion: 0.09
Nodes (41): Execute, adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+33 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (38): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+30 more)

### Community 84 - "ticket-evidence.ts"
Cohesion: 0.06
Nodes (56): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+48 more)

### Community 85 - "Conversation.tsx"
Cohesion: 0.13
Nodes (28): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), BrainDrawer(), DrawerHeading(), DrawerNavigation (+20 more)

### Community 86 - ".transaction"
Cohesion: 0.10
Nodes (50): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), automaticIntakeWait(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+42 more)

### Community 87 - "bot-redo/request.ts"
Cohesion: 0.11
Nodes (41): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl() (+33 more)

### Community 88 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (60): nextAttemptAt(), finishedSubjectResolution(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP (+52 more)

### Community 89 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): withWriteCredential(), Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+14 more)

### Community 91 - "TicketJob"
Cohesion: 0.03
Nodes (167): NOT_AT_TARGET, recheckBasePreflight(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), activeRetry(), initialBacklog(), laneEffectKey() (+159 more)

### Community 92 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.13
Nodes (24): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+16 more)

### Community 95 - "paired-tests.ts"
Cohesion: 0.14
Nodes (26): ancestry, deferred, nodeCases(), observedCases(), pass, plan, position, success (+18 more)

### Community 96 - "continue-unsealed-qa.ts"
Cohesion: 0.10
Nodes (30): OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), continueOwnershipRead() (+22 more)

### Community 97 - "local-config.ts"
Cohesion: 0.08
Nodes (49): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), projectListScope(), goalEvidencePath() (+41 more)

### Community 98 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 99 - "unpublished-candidate.ts"
Cohesion: 0.10
Nodes (30): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+22 more)

### Community 100 - "brain/brain-maintenance.ts"
Cohesion: 0.11
Nodes (22): completeNativeCheckpoint(), reconcileNativeDelivery(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+14 more)

### Community 101 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+9 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 103 - "control-store.ts"
Cohesion: 0.06
Nodes (31): systemClock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+23 more)

### Community 104 - "handsOff"
Cohesion: 0.07
Nodes (83): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+75 more)

### Community 105 - "ref_node_fs"
Cohesion: 0.09
Nodes (39): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+31 more)

### Community 106 - ".getEffect"
Cohesion: 0.08
Nodes (25): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackResultSchema, SlackVerificationSchema (+17 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (42): nativeRecoveryAuthority(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+34 more)

### Community 108 - "qa-diagnostics.ts"
Cohesion: 0.14
Nodes (24): stoppedDeliveryTitle(), HarnessControl, withHarnessWork(), Check, qaCommand(), completePrefix(), diagnosticOutput(), passingCaseLines() (+16 more)

### Community 109 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.18
Nodes (21): completedCheckFailed(), safeName(), selectedFailureSummary(), describe(), diagnoseFailedCheck(), read(), Result, sameExecution() (+13 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 111 - "goal-reviews.ts"
Cohesion: 0.07
Nodes (45): leadershipContext(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs() (+37 more)

### Community 112 - "indeterminate"
Cohesion: 0.10
Nodes (40): ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+32 more)

### Community 113 - "github-delivery.ts"
Cohesion: 0.03
Nodes (130): queueMergeNotice(), BasePreflightBoardRetry, assertNoModelFallback(), scratchInstructions(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+122 more)

### Community 114 - "ref_zod"
Cohesion: 0.08
Nodes (47): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+39 more)

### Community 115 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.07
Nodes (44): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+36 more)

### Community 117 - "copy.ts"
Cohesion: 0.13
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 118 - "time-ledger.ts"
Cohesion: 0.15
Nodes (24): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), Board, boardHours(), coverageSeconds(), fullReceipt() (+16 more)

### Community 119 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (30): previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+22 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 122 - "daily-cto.ts"
Cohesion: 0.06
Nodes (44): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+36 more)

### Community 123 - "return-to-pickup.ts"
Cohesion: 0.19
Nodes (18): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+10 more)

### Community 124 - "failed-check-execution.ts"
Cohesion: 0.16
Nodes (18): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+10 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.05
Nodes (72): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+64 more)

### Community 127 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (24): itChatPrompt(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject() (+16 more)

### Community 128 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (22): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 131 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 132 - "ITDeskBlockers.tsx"
Cohesion: 0.11
Nodes (28): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+20 more)

### Community 133 - "work.ts"
Cohesion: 0.06
Nodes (47): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+39 more)

### Community 134 - "transport.ts"
Cohesion: 0.08
Nodes (40): auditGhOptions, logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+32 more)

### Community 135 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 136 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, LiveSession, contextThread(), postedProjects() (+11 more)

### Community 138 - "scoped-reads.ts"
Cohesion: 0.14
Nodes (21): SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts, EditReceipt (+13 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 140 - "metadata-context.ts"
Cohesion: 0.24
Nodes (16): retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor(), correctionHeads(), validCorrectionHistory(), metadataAdmissionRefusal(), metadataAppliesToHead(), settledEarlierMetadataRepair() (+8 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "enrollment-gate.ts"
Cohesion: 0.28
Nodes (15): compatible(), issueKey(), validatePrerequisites(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight (+7 more)

### Community 147 - "pr-metadata.ts"
Cohesion: 0.15
Nodes (21): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), PatchReadSink (+13 more)

### Community 148 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "intake-owner.ts"
Cohesion: 0.38
Nodes (8): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), maintenanceSuperseded()

### Community 151 - "GitHubDelivery"
Cohesion: 0.06
Nodes (88): hasOrdinaryLaneWrite(), removeAdoptedClone(), DeliveryAuthorityInput, resolveDeliveryWork(), observePrerequisites(), GitHubDelivery, stopReason(), restoreBlockedDecision() (+80 more)

### Community 152 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (52): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands() (+44 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "delivery-scratch.ts"
Cohesion: 0.24
Nodes (13): cleanOne(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry, detachedPath() (+5 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+46 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.07
Nodes (55): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+47 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - ".now"
Cohesion: 0.15
Nodes (5): checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 163 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 164 - "session-context-file.ts"
Cohesion: 0.15
Nodes (19): Bound, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone() (+11 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (104): deliveryHumanHeld(), assertDeliveryMayMutate(), majorBranch(), majorIdentityRefusal(), majorTurn(), LABEL, readBotClosure(), retirable() (+96 more)

### Community 167 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 168 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (38): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+30 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.11
Nodes (36): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+28 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.10
Nodes (25): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure() (+17 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.08
Nodes (54): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, retain() (+46 more)

### Community 173 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 174 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.07
Nodes (63): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+55 more)

### Community 176 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 177 - "TeamMessage"
Cohesion: 0.10
Nodes (26): Conversations, finishLegacyItReadback(), conversationResolved(), decisionHistory(), admitRecheck(), dispatchRecheck(), queueAnsweredRecheck(), resumablePilots() (+18 more)

### Community 178 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 179 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectData()

### Community 180 - "excerpts.ts"
Cohesion: 0.52
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 181 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 182 - "harnessDelivers"
Cohesion: 0.06
Nodes (65): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver() (+57 more)

### Community 183 - "history-budget.ts"
Cohesion: 0.10
Nodes (18): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+10 more)

### Community 184 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 185 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 186 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 187 - "GitHubOperations"
Cohesion: 0.22
Nodes (9): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, Assessment, closeNativeRefresh() (+1 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "observed.ts"
Cohesion: 0.07
Nodes (62): assessments(), forLesson(), lessonInProject(), decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson() (+54 more)

### Community 192 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 193 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 194 - "create-candidate.ts"
Cohesion: 0.20
Nodes (16): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+8 more)

### Community 195 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (83): currentOutbox(), cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, promotionBase(), promotionEffects(), rejectStalePromotions() (+75 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 200 - ".emit"
Cohesion: 0.04
Nodes (81): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+73 more)

### Community 201 - "telemetry/report.ts"
Cohesion: 0.07
Nodes (41): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+33 more)

### Community 202 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 203 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (53): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+45 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.10
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+37 more)

### Community 208 - "SessionBridge"
Cohesion: 0.15
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "features.ts"
Cohesion: 0.09
Nodes (52): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), planningContext(), draftAccessWait(), draftCaptureRetryOption(), failedDraftCapture() (+44 more)

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "ref_node_child_process"
Cohesion: 0.15
Nodes (13): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+5 more)

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `project-graphql.ts`, `conversations/conversations.ts`, `hasUncertainEffects`, `publish-pr.ts`, `process.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `agents.ts`, `decide-review.ts`, `index.ts`, `metadata-recheck-cards.ts`, `assessDeliveryEligibility`, `metadata-admission.ts`, `azure.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `.save`, `worker-runtime.ts`, `EffectIntent`, `resume-arrivals.ts`, `OfficeProject`, `tracking-issue.ts`, `ref_node_sqlite`, `readBoundedNoFollowSync`, `link-draft-issue.ts`, `knowledge.ts`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `scheduled-captures.ts`, `offices.ts`, `identity-runtime.ts`, `cx`, `admit-improvement.ts`, `ref_node_crypto`, `stopped-record.ts`, `reconcileGitHubWrite`, `task-briefing.ts`, `holdReason`, `maintenance/maintenance.ts`, `brain-suggestion.ts`, `cms-handoff/capture.ts`, `blocker-followups.ts`, `record-push.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `provider-observation.ts`, `accept-stage-result.ts`, `proof-comment.ts`, `coordination-pump.ts`, `scheduler.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `investigations/ledger.ts`, `judge-resumes.ts`, `jira-azure/issue-publication.ts`, `original-git.ts`, `scheduled-work.ts`, `engine.ts`, `Execute`, `promotion-pr.ts`, `ticket-evidence.ts`, `.transaction`, `bot-redo/request.ts`, `read-only-stop.ts`, `hours-history.ts`, `TicketJob`, `write-boundary.ts`, `paired-tests.ts`, `continue-unsealed-qa.ts`, `unpublished-candidate.ts`, `brain/brain-maintenance.ts`, `control-store.ts`, `handsOff`, `.getEffect`, `failed-native-archive.ts`, `qa-diagnostics.ts`, `goal-reviews.ts`, `indeterminate`, `github-delivery.ts`, `service-health.ts`, `copy.ts`, `time-ledger.ts`, `accessibility-sources.ts`, `daily-cto.ts`, `return-to-pickup.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `assignment-prompt.ts`, `sign-in-unpark.ts`, `ITDeskBlockers.tsx`, `transport.ts`, `scoped-reads.ts`, `metadata-context.ts`, `session-bridge.ts`, `time-scope.ts`, `cost-ledger.ts`, `enrollment-gate.ts`, `pr-metadata.ts`, `intake-owner.ts`, `GitHubDelivery`, `vendor-readback-action.ts`, `delivery-scratch.ts`, `recorded-gh-command.ts`, `pr-observation-graphql.ts`, `workflow-audit/audit.ts`, `.now`, `assertDeliveryMayMutate`, `cms-handoff/ledger.ts`, `recorded-gh-command.ts`, `marker-correction.ts`, `dependabot-tracker-timeline.ts`, `route-activation.ts`, `it-request.ts`, `TeamMessage`, `harnessDelivers`, `source-comparison-packet.ts`, `source-review-boundary.ts`, `GitHubOperations`, `observed.ts`, `create-candidate.ts`, `assignment-poll.ts`, `.emit`, `telemetry/report.ts`, `retrospective-subject.ts`, `HistoryRefusal`, `SessionBridge`, `features.ts`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0863157894736842 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `project-graphql.ts`, `recovery-read-scope.ts`, `sign-in-unpark.ts`, `officeTime`, `hasUncertainEffects`, `publish-pr.ts`, `transport.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `process.ts`, `decide-review.ts`, `plan-competition.ts`, `metadata-context.ts`, `call-scope.ts`, `metadata-recheck-cards.ts`, `park-unadmitted-metadata.ts`, `assessDeliveryEligibility`, `metadata-admission.ts`, `enrollment-gate.ts`, `App.tsx`, `outbox.ts`, `GitHubDelivery`, `delivery-scratch.ts`, `worker-runtime.ts`, `workflow-audit/audit.ts`, `resume-arrivals.ts`, `shared.ts`, `tracking-issue.ts`, `assertDeliveryMayMutate`, `link-draft-issue.ts`, `recorded-gh-command.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `stopped-record.ts`, `harnessDelivers`, `holdReason`, `record-push.ts`, `ticket-stage-runner.ts`, `create-candidate.ts`, `accept-stage-result.ts`, `proof-comment.ts`, `coordination-pump.ts`, `assignment-poll.ts`, `delivery-retry.ts`, `sanitize`, `observe-reservations.ts`, `scheduler.ts`, `retrospective-subject.ts`, `original-git.ts`, `scheduled-work.ts`, `HistoryRefusal`, `scan.ts`, `Execute`, `bot-redo/request.ts`, `paired-tests.ts`, `unpublished-candidate.ts`, `handsOff`, `.getEffect`, `qa-diagnostics.ts`, `readiness/failed-check-diagnosis.ts`, `goal-reviews.ts`, `github-delivery.ts`, `service-health.ts`, `return-to-pickup.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `conversations/conversations.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08843537414965986 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `project-graphql.ts`, `hasUncertainEffects`, `publish-pr.ts`, `agents.ts`, `decide-review.ts`, `call-scope.ts`, `index.ts`, `session-bridge.ts`, `cost-ledger.ts`, `azure.ts`, `incidents/routes.ts`, `GitHubDelivery`, `ref_node_fs`, `vendor-readback-action.ts`, `deploy.ts`, `display-check.ts`, `.save`, `recorded-gh-command.ts`, `worker-runtime.ts`, `EffectIntent`, `shared.ts`, `ref_node_sqlite`, `readBoundedNoFollowSync`, `link-draft-issue.ts`, `knowledge.ts`, `covered-alert/observe.ts`, `cms-handoff/ledger.ts`, `move-aside.ts`, `identity-runtime.ts`, `admit-improvement.ts`, `ref_node_crypto`, `reconcileGitHubWrite`, `task-briefing.ts`, `holdReason`, `maintenance/maintenance.ts`, `GitHubOperations`, `cms-handoff/capture.ts`, `record-push.ts`, `observed.ts`, `ticket-stage-runner.ts`, `source-review-evidence.ts`, `create-candidate.ts`, `assignment-poll.ts`, `provider-observation.ts`, `coordination-pump.ts`, `jira-time.ts`, `scheduler.ts`, `.emit`, `sanitize`, `telemetry/report.ts`, `jira-azure/issue-publication.ts`, `original-git.ts`, `engine.ts`, `SessionBridge`, `ticket-evidence.ts`, `.transaction`, `bot-redo/request.ts`, `hours-history.ts`, `TicketJob`, `source-scan-archive.ts`, `continue-unsealed-qa.ts`, `unpublished-candidate.ts`, `brain/brain-maintenance.ts`, `ref_node_fs`, `failed-native-archive.ts`, `github-delivery.ts`, `ref_zod`, `service-health.ts`, `copy.ts`, `time-ledger.ts`, `accessibility-sources.ts`, `daily-cto.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.033635413035901014 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.052790157554453584 - nodes in this community are weakly interconnected._