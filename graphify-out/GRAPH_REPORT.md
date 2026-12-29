# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2034 files · ~929,417 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11229 nodes · 53523 edges · 232 communities (222 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1546 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f6593f7b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- action-facts.ts
- LessonReviewState.tsx
- MapView.tsx
- officeTime
- unsettledEffects
- publish-metadata.ts
- retired-completion.ts
- run-retrospective.ts
- resume-arrivals.ts
- agents.ts
- hasUncertainEffects
- GitHubDelivery
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- ownedPath
- delivery-authority.ts
- repair.ts
- sanitize
- close-office-improvement.ts
- App.tsx
- OfficeSnapshot
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- run.ts
- display-check.ts
- .save
- review-dependencies.ts
- worker-runtime.ts
- github/issue-publication.ts
- OrgChart.tsx
- resume-arrivals.ts
- projects.ts
- draft-provenance.ts
- .getEffect
- ref_node_sqlite
- CommandFailure
- project-bindings.ts
- link-draft-issue.ts
- Library.tsx
- trial-pr-edit.ts
- trial-comment.ts
- incidents.ts
- scheduled-captures.ts
- offices.ts
- identity-runtime.ts
- cx
- checkedProjectKey
- pr-metadata.ts
- features/workflow.ts
- credential-spans.ts
- stopped-record.ts
- linked-pickup.ts
- Coordinator
- holdReason
- maintenance/maintenance.ts
- knowledge.ts
- cms-handoff/capture.ts
- blocker-followups.ts
- record-push.ts
- github.ts
- ref_zod
- ticket-stage-runner.ts
- jira-time.ts
- provider-observation.ts
- accept-stage-result.ts
- coordination.ts
- pr-observation-graphql.ts
- .transaction
- delivery-retry.ts
- Role
- github-readiness.ts
- investigations/ledger.ts
- redactEvidence
- jira-azure/issue-publication.ts
- indeterminate
- scheduled-work.ts
- engine.ts
- RateLimitSamples
- metadata-context.ts
- bot-redo/request.ts
- promotion-pr.ts
- write-boundary.ts
- qa/assignment.ts
- features/commands.ts
- bot-redo/ledger.ts
- accessibility-sources.ts
- on-merge-sync.cjs
- hours-history.ts
- Store
- assignment-prompt.ts
- source-scan-archive.ts
- unit-test-scope.mjs
- paired-tests.ts
- controller-runtime.ts
- it-request.ts
- common.cjs
- owner-merged-stopped.ts
- weekly-rollup.ts
- ServiceHealthPanel.tsx
- preferences-store.ts
- control-store.ts
- handsOff
- deploy-plan.ts
- ticket-evidence.ts
- failed-native-archive.ts
- publish-pr.ts
- readiness/failed-check-diagnosis.ts
- snapshot-stores.ts
- writer-admission.ts
- classify-marked-commits.ts
- observe-prs.ts
- deploy-command.ts
- refresh.cjs
- service-health.ts
- intent.ts
- unsent-time.ts
- it-specialist.ts
- merge-wiki-sync.cjs
- daily-cto.ts
- publisher-target.ts
- credential-spans.ts
- assign-unowned-issue.ts
- observe-github-merges.ts
- run-accounting.ts
- config.ts
- recovery-read-scope.ts
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- DeploymentFence
- work.ts
- transport.ts
- github-check-selection.ts
- publish-refresh.cjs
- session-context-client.ts
- useLiveTiming.ts
- model-routes.ts
- sealed-source-capture.ts
- session-bridge.ts
- call-ledger.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- timed-statements.ts
- store/effects.ts
- features.ts
- session-context-file.ts
- intake-owner.ts
- TicketJob
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- harnessDelivers
- RecoveryReadEvidence
- recorded-gh-command.ts
- github-progress-action.ts
- routing.cjs
- workflow-audit/audit.ts
- wiki-graph.cjs
- plans.cjs
- GitHubOperations
- restoreInPlace
- session-context-file.ts
- refresh-issue-state.cjs
- ref_node_path
- handover-cms.ts
- local-config.ts
- recorded-gh-command.ts
- spawn-command.ts
- session-scope.ts
- marker-correction.ts
- move-aside.ts
- scan.ts
- route-activation.ts
- conversations/conversations.ts
- MaintenanceRun
- notifications.ts
- digest
- assignment-poll-interval.ts
- checkout-status.ts
- stopped-card/eligible.ts
- Execute
- delivery-scratch.ts
- commit-object.ts
- source-review-boundary.ts
- validate-stage.ts
- reconcile-merges.cjs
- write-credential-scope.ts
- release-marker-policy.ts
- observed.ts
- windowFor
- shipped-paths.ts
- shared.ts
- .emit
- session-inventory-worker.ts
- CommandRegistry
- detail-html.cjs
- ProjectProgress
- http/commands.ts
- telemetry/report.ts
- reuse-quality.mjs
- readOwnedSessionArtifact
- candidateProof
- retired-links.cjs
- metadata-admission.ts
- HistoryRefusal
- resume-control.ts
- retryMergeScanner
- wait-idle.ts
- session-coverage.ts
- requests.ts
- validate_pr_body.cjs
- extract-worker.mjs
- projectPolicy
- CheckoutMismatch
- extract-worker.mjs
- ref_node_child_process
- source-comparison-packet.ts
- jira-stage.ts
- session-snapshot-cleanup.ts
- SessionBridge
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- delivery-ownership.ts
- highestStableAtLeast

## God Nodes (most connected - your core abstractions)
1. `Store` - 797 edges
2. `TicketJob` - 484 edges
3. `digest()` - 436 edges
4. `GitHubDelivery` - 266 edges
5. `command()` - 219 edges
6. `holdReason()` - 209 edges
7. `currentAssignment()` - 202 edges
8. `workKey()` - 172 edges
9. `StageResult` - 162 edges
10. `OfficeSnapshot` - 159 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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

## Communities (232 total, 10 thin omitted)

### Community 0 - "action-facts.ts"
Cohesion: 0.17
Nodes (19): planningRejection(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source (+11 more)

### Community 1 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.05
Nodes (67): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+59 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (143): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+135 more)

### Community 4 - "unsettledEffects"
Cohesion: 0.07
Nodes (57): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+49 more)

### Community 5 - "publish-metadata.ts"
Cohesion: 0.16
Nodes (33): CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection(), correctionPush() (+25 more)

### Community 6 - "retired-completion.ts"
Cohesion: 0.13
Nodes (20): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+12 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (155): bindLegacyRetries(), LEGACY_LIMIT, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger (+147 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (85): stageRole(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+77 more)

### Community 9 - "agents.ts"
Cohesion: 0.04
Nodes (70): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), dueSlackReread(), rereadUncertainSlack(), runningRevision() (+62 more)

### Community 10 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (128): assertOriginal(), assertQuotaEffectsSettled(), recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput (+120 more)

### Community 11 - "GitHubDelivery"
Cohesion: 0.09
Nodes (34): cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding(), adoptedQuotaWriter(), deliveryHumanHeld(), incompleteDeliveryWriters(), subjectEffects(), GitHubDelivery (+26 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.07
Nodes (55): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+47 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (61): alertScanHealth(), followupAction(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+53 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.05
Nodes (110): laneName(), movableLane(), moveLane(), cardsAtStatus(), requireDeliveryAuthority(), effectIdGuard(), assertDeliveryMayMutate(), assertMayMutate() (+102 more)

### Community 15 - "ownedPath"
Cohesion: 0.05
Nodes (87): assessOriginal(), privatePath(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+79 more)

### Community 16 - "delivery-authority.ts"
Cohesion: 0.06
Nodes (85): inheritedOverrides, inspectionOverrides(), namedRepairIds(), assessDeliveryEligibility(), DeliveryAuthorityInput, field(), FIELDS, MetadataField (+77 more)

### Community 17 - "repair.ts"
Cohesion: 0.07
Nodes (69): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+61 more)

### Community 18 - "sanitize"
Cohesion: 0.06
Nodes (58): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), archiveOldReports(), RETAINED_REPORTS, az() (+50 more)

### Community 19 - "close-office-improvement.ts"
Cohesion: 0.17
Nodes (19): displayDescendant(), inHistoryOf(), regression(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+11 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (78): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+70 more)

### Community 21 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (71): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+63 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (57): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+49 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (108): filingGap(), lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+100 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (69): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+61 more)

### Community 25 - "deploy.ts"
Cohesion: 0.10
Nodes (52): Body, DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+44 more)

### Community 26 - "run.ts"
Cohesion: 0.13
Nodes (25): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+17 more)

### Community 27 - "display-check.ts"
Cohesion: 0.07
Nodes (65): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+57 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (48): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+40 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.03
Nodes (99): qualify(), [cmd,...rawArgs], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+91 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (32): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), labels, toolActivity(), workerActivity(), boundCodexArguments() (+24 more)

### Community 31 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (46): assertEnrollable(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+38 more)

### Community 32 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (32): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+24 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (60): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+52 more)

### Community 34 - "projects.ts"
Cohesion: 0.09
Nodes (37): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), azureSchema, deploymentSchema (+29 more)

### Community 35 - "draft-provenance.ts"
Cohesion: 0.08
Nodes (41): maintenanceVerifiedDraft(), returnDraftToPromotion(), draftPushEffectId(), readBackRejectedDraftPush(), readRejection(), pairedEvidence(), prepareReporter(), reportCompletion() (+33 more)

### Community 36 - ".getEffect"
Cohesion: 0.04
Nodes (137): notOwned(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent() (+129 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (70): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+62 more)

### Community 38 - "CommandFailure"
Cohesion: 0.09
Nodes (31): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey() (+23 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.07
Nodes (43): [id, job, ...extra], project, plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords() (+35 more)

### Community 40 - "link-draft-issue.ts"
Cohesion: 0.10
Nodes (33): pendingQuotaBaseRecovery(), cardStatusFrom(), commentAuthor(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication() (+25 more)

### Community 41 - "Library.tsx"
Cohesion: 0.07
Nodes (43): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline() (+35 more)

### Community 42 - "trial-pr-edit.ts"
Cohesion: 0.09
Nodes (45): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+37 more)

### Community 43 - "trial-comment.ts"
Cohesion: 0.09
Nodes (47): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment, conversationUrl() (+39 more)

### Community 44 - "incidents.ts"
Cohesion: 0.09
Nodes (45): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+37 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (56): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+48 more)

### Community 46 - "offices.ts"
Cohesion: 0.07
Nodes (19): ConversationRetry, reconcileConversation(), QuestionNotifications, connectInitiative(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), CONSOLIDATED (+11 more)

### Community 47 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (63): outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+55 more)

### Community 49 - "checkedProjectKey"
Cohesion: 0.06
Nodes (75): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+67 more)

### Community 50 - "pr-metadata.ts"
Cohesion: 0.10
Nodes (39): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), attestedDescriptionProof(), matchesPatchTarget(), Binding, historyBeforeWrite() (+31 more)

### Community 51 - "features/workflow.ts"
Cohesion: 0.07
Nodes (57): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+49 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, fingerprint() (+58 more)

### Community 54 - "linked-pickup.ts"
Cohesion: 0.10
Nodes (37): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publicationClosingQuery, DEPENDABOT (+29 more)

### Community 55 - "Coordinator"
Cohesion: 0.08
Nodes (15): deliveryIntakeBlocker(), intakeControls(), savePickup(), dependencyEligibility(), enumerateIntakeList(), jiraIssueRows(), coordination(), Coordinator (+7 more)

### Community 56 - "holdReason"
Cohesion: 0.05
Nodes (109): parkUnadmittedMetadata(), resumeReviewedMerge(), publisherReviewEvidence(), partialLocalCleanupCandidate(), savedActivationFailure(), continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership() (+101 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.09
Nodes (28): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+20 more)

### Community 58 - "knowledge.ts"
Cohesion: 0.05
Nodes (90): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+82 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.04
Nodes (88): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+80 more)

### Community 60 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), readBackConversations() (+48 more)

### Community 61 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 62 - "github.ts"
Cohesion: 0.10
Nodes (27): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+19 more)

### Community 63 - "ref_zod"
Cohesion: 0.06
Nodes (73): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+65 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (83): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+75 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (51): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 66 - "provider-observation.ts"
Cohesion: 0.08
Nodes (40): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+32 more)

### Community 67 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (104): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds() (+96 more)

### Community 68 - "coordination.ts"
Cohesion: 0.06
Nodes (54): reconcileNoticeConfirmations(), admitQueuedReview(), reviewAdmission(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema (+46 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (52): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), closingDirectives(), ObservedPR, readOpenPRs() (+44 more)

### Community 70 - ".transaction"
Cohesion: 0.11
Nodes (21): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+13 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+44 more)

### Community 72 - "Role"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+81 more)

### Community 73 - "github-readiness.ts"
Cohesion: 0.16
Nodes (31): publishedClosingIssues(), AdoptionBinding, assertAutomationAuthority(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge() (+23 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (36): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+28 more)

### Community 75 - "redactEvidence"
Cohesion: 0.05
Nodes (61): sourceVersions(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded (+53 more)

### Community 76 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (12): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 77 - "indeterminate"
Cohesion: 0.13
Nodes (47): classifyMarkedCommits(), readSuffix(), fetchMissingTips(), Candidate, Owner, applyCorrection(), moveBranch(), assertCorrectionCheckout() (+39 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (46): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), vendorReadbackConversationHistory(), deliverySlot() (+38 more)

### Community 79 - "engine.ts"
Cohesion: 0.07
Nodes (11): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), drainMaintenance(), reconcileMaintenance() (+3 more)

### Community 80 - "RateLimitSamples"
Cohesion: 0.12
Nodes (7): GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 81 - "metadata-context.ts"
Cohesion: 0.19
Nodes (23): verifyAttestedPostWrite(), retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor(), currentAttestedRecheck(), correctionHeads(), validCorrectionHistory(), metadataAdmissionRefusal() (+15 more)

### Community 82 - "bot-redo/request.ts"
Cohesion: 0.11
Nodes (40): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl() (+32 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "write-boundary.ts"
Cohesion: 0.11
Nodes (28): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+20 more)

### Community 85 - "qa/assignment.ts"
Cohesion: 0.09
Nodes (36): stagePrompt(), METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage() (+28 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.16
Nodes (40): commandFeature(), reviewQuestions(), readEvidence(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait() (+32 more)

### Community 87 - "bot-redo/ledger.ts"
Cohesion: 0.17
Nodes (23): outstandingBodyEdit(), MISSING_NATIVE_LINK, observeAutomationConflict(), automationEffectsRefusal(), UnresolvedAutomationWrites, belongsTo(), botOf(), matchesRedo() (+15 more)

### Community 88 - "accessibility-sources.ts"
Cohesion: 0.16
Nodes (25): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+17 more)

### Community 89 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.10
Nodes (35): Attempt, correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers() (+27 more)

### Community 91 - "Store"
Cohesion: 0.05
Nodes (112): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+104 more)

### Community 92 - "assignment-prompt.ts"
Cohesion: 0.22
Nodes (15): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+7 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (6): CaptureRecipient, ArchiveBinding, ScanOrigin, buildSourcePacket(), ExpiredSourceArchive, SourceScanArchive

### Community 94 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 95 - "paired-tests.ts"
Cohesion: 0.10
Nodes (36): HarnessControl, withHarnessWork(), Candidate, ancestry, deferred, nodeCases(), observedCases(), pass (+28 more)

### Community 96 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (19): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+11 more)

### Community 97 - "it-request.ts"
Cohesion: 0.15
Nodes (36): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 98 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 99 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 100 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (27): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+19 more)

### Community 101 - "ServiceHealthPanel.tsx"
Cohesion: 0.08
Nodes (46): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), TelemetryReport, deskBlockerSummary(), DeskRecord (+38 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 103 - "control-store.ts"
Cohesion: 0.09
Nodes (17): systemClock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+9 more)

### Community 104 - "handsOff"
Cohesion: 0.10
Nodes (52): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest (+44 more)

### Community 105 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (48): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+40 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+26 more)

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (43): nativeRecoveryAuthority(), accessibilitySources(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership (+35 more)

### Community 108 - "publish-pr.ts"
Cohesion: 0.16
Nodes (22): retryRead(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, lintPRContent(), officePRContent(), parseDeveloperPR() (+14 more)

### Community 109 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.10
Nodes (40): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+32 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "writer-admission.ts"
Cohesion: 0.24
Nodes (21): implementationLane(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding(), coveringDeliveryOwnsAlert() (+13 more)

### Community 112 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (26): Classification, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+18 more)

### Community 113 - "observe-prs.ts"
Cohesion: 0.19
Nodes (22): resumeProviderReviews(), observe(), checksReadAgain(), rememberMajorStop(), applyReviewWait(), executing(), readReviewWait(), ReviewWait (+14 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.07
Nodes (54): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), exclusively() (+46 more)

### Community 115 - "refresh.cjs"
Cohesion: 0.24
Nodes (13): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync } (+5 more)

### Community 116 - "service-health.ts"
Cohesion: 0.08
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 117 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 118 - "unsent-time.ts"
Cohesion: 0.15
Nodes (22): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Board, boardHours(), coverageSeconds(), fullReceipt() (+14 more)

### Community 119 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (64): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+56 more)

### Community 122 - "publisher-target.ts"
Cohesion: 0.18
Nodes (17): inspectTarget(), oid(), proveAdvance(), publisherBase(), publisherReviewStart(), publisherTarget(), PublisherTargetNotClean, requireClean() (+9 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 124 - "assign-unowned-issue.ts"
Cohesion: 0.12
Nodes (28): rejectStalePromotions(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+20 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.05
Nodes (73): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+65 more)

### Community 127 - "config.ts"
Cohesion: 0.15
Nodes (29): discoveryPrompt(), planPrompt(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), classifyFeatureFailure() (+21 more)

### Community 128 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (39): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+31 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (60): nextAttemptAt(), waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA() (+52 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.12
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 132 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 133 - "work.ts"
Cohesion: 0.05
Nodes (53): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+45 more)

### Community 134 - "transport.ts"
Cohesion: 0.08
Nodes (40): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+32 more)

### Community 135 - "github-check-selection.ts"
Cohesion: 0.13
Nodes (32): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+24 more)

### Community 136 - "publish-refresh.cjs"
Cohesion: 0.20
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 137 - "session-context-client.ts"
Cohesion: 0.13
Nodes (15): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), THREAD_ANSWER_MS, THREAD_STOPPED (+7 more)

### Community 138 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 139 - "model-routes.ts"
Cohesion: 0.18
Nodes (13): CODEX_DEFAULTS, CODEX_EFFORTS, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting(), DEVELOPER_MODEL, codexArguments() (+5 more)

### Community 140 - "sealed-source-capture.ts"
Cohesion: 0.18
Nodes (13): captureRecipient(), openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, origin (+5 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.13
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+21 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 147 - "store/effects.ts"
Cohesion: 0.20
Nodes (17): CommentReceipt, botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), AppTrialResult, nextStep(), trialResult() (+9 more)

### Community 148 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "intake-owner.ts"
Cohesion: 0.42
Nodes (7): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects()

### Community 151 - "TicketJob"
Cohesion: 0.05
Nodes (97): hasOrdinaryLaneWrite(), laneEffectKey(), accounting, DeliverySubject, nonDelivery, originalReads, resolveDeliveryWork(), retiredStageClaim() (+89 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (39): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+31 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "harnessDelivers"
Cohesion: 0.08
Nodes (54): removeAdoptedClone(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), harnessDelivers() (+46 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "github-progress-action.ts"
Cohesion: 0.32
Nodes (4): legacyPRInventoryCountError, PRInventoryError, credentialFailure, GitHubState

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "workflow-audit/audit.ts"
Cohesion: 0.05
Nodes (64): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+56 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "GitHubOperations"
Cohesion: 0.36
Nodes (4): GitHubOperations, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 163 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 164 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "ref_node_path"
Cohesion: 0.05
Nodes (81): ctoInputIdentityMatches(), ctoInputRecovered(), readBoundResult(), inspect(), verifyMergeActions(), verifiedSuccessorForCloseout(), verifyQuotaWriterReview(), readAttestedLeadResult() (+73 more)

### Community 167 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 168 - "local-config.ts"
Cohesion: 0.11
Nodes (32): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath(), CmsSourceHandoffPolicy (+24 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.09
Nodes (33): observeBinaryWrite(), childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure(), inactivityWatch(), At (+25 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.08
Nodes (45): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, retain() (+37 more)

### Community 173 - "move-aside.ts"
Cohesion: 0.38
Nodes (12): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+4 more)

### Community 174 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.07
Nodes (61): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+53 more)

### Community 176 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (45): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+37 more)

### Community 177 - "MaintenanceRun"
Cohesion: 0.10
Nodes (32): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock(), stoppedInVendorReview() (+24 more)

### Community 178 - "notifications.ts"
Cohesion: 0.08
Nodes (33): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+25 more)

### Community 179 - "digest"
Cohesion: 0.08
Nodes (39): recoverCTOInput(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+31 more)

### Community 180 - "assignment-poll-interval.ts"
Cohesion: 0.11
Nodes (23): cleanupDue(), Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue() (+15 more)

### Community 181 - "checkout-status.ts"
Cohesion: 0.20
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation() (+1 more)

### Community 182 - "stopped-card/eligible.ts"
Cohesion: 0.07
Nodes (58): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), identity, input, publishedConflict() (+50 more)

### Community 183 - "Execute"
Cohesion: 0.24
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, Execute, MarkerCheckInput

### Community 184 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 185 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 186 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 187 - "validate-stage.ts"
Cohesion: 0.33
Nodes (8): Execute, installDependencies(), major(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible(), scriptExit()

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "write-credential-scope.ts"
Cohesion: 0.20
Nodes (16): githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+8 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "observed.ts"
Cohesion: 0.05
Nodes (102): DeclaredReviewInput, WriterHandoff, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), coverageGuidance() (+94 more)

### Community 192 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 193 - "shipped-paths.ts"
Cohesion: 0.33
Nodes (8): blob(), exportSnapshot(), MODES, treeEntries(), TreeEntry, verifySnapshot(), walk(), withMarkerScratch()

### Community 194 - "shared.ts"
Cohesion: 0.06
Nodes (48): initialManualStart(), recordCandidateCleanup(), checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+40 more)

### Community 195 - ".emit"
Cohesion: 0.06
Nodes (64): currentOutbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), closesIssue() (+56 more)

### Community 196 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 198 - "detail-html.cjs"
Cohesion: 0.25
Nodes (5): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 200 - "http/commands.ts"
Cohesion: 0.07
Nodes (49): configureNotices(), noticeState(), retryRecipientLookup(), clearOwnership(), quotaRestartDecision(), admitPublisherRecovery(), requeueWaitedImplement(), enqueueMarkerReview() (+41 more)

### Community 201 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 202 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 203 - "readOwnedSessionArtifact"
Cohesion: 0.05
Nodes (50): read(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader (+42 more)

### Community 204 - "candidateProof"
Cohesion: 0.40
Nodes (4): candidateProof(), requireMatch(), oid(), read()

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "metadata-admission.ts"
Cohesion: 0.15
Nodes (28): assertMetadataRecheckCardsCurrent(), verifyPublishedMetadataComment(), recoverMetadataPark(), assertDescriptionScope(), reviewedDescription(), acceptedConflictUpdate(), attestedMetadataAdvisories(), isAttestedMetadataFinding() (+20 more)

### Community 207 - "HistoryRefusal"
Cohesion: 0.10
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+37 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 209 - "retryMergeScanner"
Cohesion: 0.70
Nodes (5): retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs()

### Community 210 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 211 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 212 - "requests.ts"
Cohesion: 0.05
Nodes (66): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+58 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "projectPolicy"
Cohesion: 0.08
Nodes (33): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+25 more)

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "ref_node_child_process"
Cohesion: 0.12
Nodes (12): file, folder, logs, root, { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+4 more)

### Community 219 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 221 - "jira-stage.ts"
Cohesion: 0.04
Nodes (73): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, address (+65 more)

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 236 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 237 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `action-facts.ts`, `unsettledEffects`, `publish-metadata.ts`, `retired-completion.ts`, `run-retrospective.ts`, `agents.ts`, `hasUncertainEffects`, `GitHubDelivery`, `index.ts`, `metadata-recheck-cards.ts`, `ownedPath`, `delivery-authority.ts`, `sanitize`, `close-office-improvement.ts`, `OfficeSnapshot`, `incidents/routes.ts`, `ref_node_fs`, `run.ts`, `.save`, `review-dependencies.ts`, `worker-runtime.ts`, `github/issue-publication.ts`, `resume-arrivals.ts`, `draft-provenance.ts`, `.getEffect`, `ref_node_sqlite`, `CommandFailure`, `project-bindings.ts`, `link-draft-issue.ts`, `trial-pr-edit.ts`, `trial-comment.ts`, `scheduled-captures.ts`, `offices.ts`, `identity-runtime.ts`, `cx`, `checkedProjectKey`, `pr-metadata.ts`, `features/workflow.ts`, `stopped-record.ts`, `linked-pickup.ts`, `holdReason`, `maintenance/maintenance.ts`, `knowledge.ts`, `cms-handoff/capture.ts`, `blocker-followups.ts`, `record-push.ts`, `github.ts`, `ref_zod`, `ticket-stage-runner.ts`, `jira-time.ts`, `provider-observation.ts`, `accept-stage-result.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `.transaction`, `delivery-retry.ts`, `Role`, `github-readiness.ts`, `investigations/ledger.ts`, `redactEvidence`, `jira-azure/issue-publication.ts`, `indeterminate`, `scheduled-work.ts`, `engine.ts`, `metadata-context.ts`, `bot-redo/request.ts`, `promotion-pr.ts`, `write-boundary.ts`, `qa/assignment.ts`, `features/commands.ts`, `bot-redo/ledger.ts`, `accessibility-sources.ts`, `hours-history.ts`, `assignment-prompt.ts`, `paired-tests.ts`, `controller-runtime.ts`, `it-request.ts`, `owner-merged-stopped.ts`, `weekly-rollup.ts`, `ServiceHealthPanel.tsx`, `control-store.ts`, `handsOff`, `ticket-evidence.ts`, `failed-native-archive.ts`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `writer-admission.ts`, `classify-marked-commits.ts`, `intent.ts`, `unsent-time.ts`, `it-specialist.ts`, `daily-cto.ts`, `publisher-target.ts`, `assign-unowned-issue.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `config.ts`, `read-only-stop.ts`, `scheduler.ts`, `transport.ts`, `session-bridge.ts`, `time-scope.ts`, `cost-ledger.ts`, `store/effects.ts`, `intake-owner.ts`, `TicketJob`, `pre-tool-vendor-readback.ts`, `harnessDelivers`, `GitHubOperations`, `ref_node_path`, `marker-correction.ts`, `route-activation.ts`, `conversations/conversations.ts`, `MaintenanceRun`, `notifications.ts`, `digest`, `assignment-poll-interval.ts`, `stopped-card/eligible.ts`, `Execute`, `delivery-scratch.ts`, `source-review-boundary.ts`, `write-credential-scope.ts`, `observed.ts`, `shipped-paths.ts`, `shared.ts`, `.emit`, `ProjectProgress`, `http/commands.ts`, `readOwnedSessionArtifact`, `metadata-admission.ts`, `HistoryRefusal`, `resume-control.ts`, `requests.ts`, `source-comparison-packet.ts`, `jira-stage.ts`, `SessionBridge`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0474129045557617 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `action-facts.ts`, `scheduler.ts`, `unsettledEffects`, `publish-metadata.ts`, `transport.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `github-check-selection.ts`, `hasUncertainEffects`, `GitHubDelivery`, `call-scope.ts`, `agents.ts`, `metadata-recheck-cards.ts`, `ownedPath`, `delivery-authority.ts`, `officeTime`, `App.tsx`, `OfficeSnapshot`, `harnessDelivers`, `review-dependencies.ts`, `worker-runtime.ts`, `workflow-audit/audit.ts`, `resume-arrivals.ts`, `draft-provenance.ts`, `.getEffect`, `ref_node_path`, `CommandFailure`, `link-draft-issue.ts`, `marker-correction.ts`, `scan.ts`, `pr-metadata.ts`, `digest`, `assignment-poll-interval.ts`, `stopped-record.ts`, `stopped-card/eligible.ts`, `linked-pickup.ts`, `delivery-scratch.ts`, `holdReason`, `Execute`, `validate-stage.ts`, `knowledge.ts`, `record-push.ts`, `observed.ts`, `ticket-stage-runner.ts`, `shared.ts`, `accept-stage-result.ts`, `.emit`, `coordination.ts`, `delivery-retry.ts`, `ProjectProgress`, `github-readiness.ts`, `Role`, `indeterminate`, `metadata-admission.ts`, `HistoryRefusal`, `scheduled-work.ts`, `metadata-context.ts`, `bot-redo/request.ts`, `requests.ts`, `qa/assignment.ts`, `projectPolicy`, `bot-redo/ledger.ts`, `Store`, `paired-tests.ts`, `owner-merged-stopped.ts`, `ServiceHealthPanel.tsx`, `handsOff`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `writer-admission.ts`, `observe-prs.ts`, `it-specialist.ts`, `daily-cto.ts`, `publisher-target.ts`, `observe-github-merges.ts`, `config.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.04882301656495205 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `unsettledEffects`, `publish-metadata.ts`, `github-check-selection.ts`, `hasUncertainEffects`, `GitHubDelivery`, `sealed-source-capture.ts`, `metadata-recheck-cards.ts`, `ownedPath`, `delivery-authority.ts`, `OfficeSnapshot`, `TicketJob`, `pre-tool-vendor-readback.ts`, `harnessDelivers`, `review-dependencies.ts`, `worker-runtime.ts`, `workflow-audit/audit.ts`, `draft-provenance.ts`, `.getEffect`, `ref_node_sqlite`, `ref_node_path`, `trial-pr-edit.ts`, `marker-correction.ts`, `conversations/conversations.ts`, `MaintenanceRun`, `pr-metadata.ts`, `stopped-card/eligible.ts`, `holdReason`, `knowledge.ts`, `cms-handoff/capture.ts`, `record-push.ts`, `release-marker-policy.ts`, `observed.ts`, `ref_zod`, `shared.ts`, `accept-stage-result.ts`, `http/commands.ts`, `github-readiness.ts`, `Role`, `indeterminate`, `scheduled-work.ts`, `metadata-admission.ts`, `metadata-context.ts`, `requests.ts`, `Store`, `it-request.ts`, `failed-native-archive.ts`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `intent.ts`, `run-accounting.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `unsettledEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.06759259259259259 - nodes in this community are weakly interconnected._
- **Should `retired-completion.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12615384615384614 - nodes in this community are weakly interconnected._