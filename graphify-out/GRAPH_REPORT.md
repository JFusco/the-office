# Graph Report - the-office  (2026-12-28)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 11040 nodes · 52302 edges · 234 communities (227 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `507b125d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TicketJob
- Store
- .getEffect
- officeTime
- hasUncertainEffects
- MapView.tsx
- shared.ts
- run-retrospective.ts
- resume-arrivals.ts
- ref_node_util
- run-retrospective.ts
- holdReason
- OfficeSnapshot
- index.ts
- metadata-recheck-cards.ts
- observed.ts
- sanitize
- scan.ts
- knowledge.ts
- display-check.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- handsOff
- continuation-evidence.ts
- .save
- review-dependencies.ts
- assignment-poll.ts
- features.ts
- ref_node_path
- ref_node_crypto
- review-dependencies.ts
- accept-stage-result.ts
- retrospective-facts.ts
- ref_node_sqlite
- conversations/conversations.ts
- project-bindings.ts
- publish-pr.ts
- route-activation.ts
- trial-pr-edit.ts
- tracking-issue.ts
- incidents.ts
- scheduled-captures.ts
- OfficeProject
- workKey
- cx
- draft-provenance.ts
- coordination.ts
- authorize.ts
- credential-spans.ts
- stopped-record.ts
- ownedPath
- stale-base-update.ts
- worker-runtime.ts
- maintenance/maintenance.ts
- ref_zod
- cms-handoff/capture.ts
- scheduled-captures.ts
- digest
- features/workflow.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- marker-correction.ts
- owned-artifact.ts
- conversations/conversations.ts
- pr-observation-graphql.ts
- MaintenanceRun
- pr-observation-graphql.ts
- original-git.ts
- recovery-read-scope.ts
- investigations/ledger.ts
- quota-governor.ts
- agents.ts
- engine.ts
- scheduled-work.ts
- azure.ts
- spawn-command.ts
- call-scope.ts
- request.ts
- promotion-pr.ts
- outbox.ts
- jira-stage.ts
- features/commands.ts
- Role
- TimeBook.tsx
- pilot-delivery.ts
- hours-history.ts
- restart-writer.ts
- weekly-rollup.ts
- source-scan-archive.ts
- readBoundedNoFollowSync
- jira-reads.ts
- promotion-pr.ts
- it-request.ts
- StageResult
- bot-redo/ledger.ts
- github-check-selection.ts
- Offices
- useOfficePreferences.ts
- state-parts.ts
- backlog-promotion.ts
- service-plist.ts
- ticket-evidence.ts
- writer-admission.ts
- change-scope.ts
- source-scan-archive.ts
- snapshot-stores.ts
- Agents
- indeterminate
- session-bridge.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- admit.ts
- run.ts
- on-merge-sync.cjs
- merge-wiki-sync.cjs
- it-specialist.ts
- session-context-client.ts
- credential-spans.ts
- conversations/slack.ts
- merge-wiki-sync.cjs
- telemetry.ts
- write-boundary.ts
- route-activation.ts
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- provider-observation.ts
- work.ts
- jira-time.ts
- readiness/failed-check-diagnosis.ts
- failed-native-archive.ts
- session-context-client.ts
- cost-ledger.ts
- workflow-log/capture.ts
- session-context-client.ts
- session-bridge.ts
- identity-runtime.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- installation-token.ts
- JiraIssuePublisher
- vendor-readback-action.ts
- harness-baseline.ts
- .pump
- remove-candidate.ts
- recorded-gh-command.ts
- transport.ts
- routing.cjs
- provider-evidence.ts
- common.cjs
- plans.cjs
- action-facts.ts
- goal-reviews.ts
- session-context-file.ts
- refresh-issue-state.cjs
- trial-comment.ts
- assignment-prompt.ts
- session-scope.ts
- recorded-gh-command.ts
- controller-runtime.ts
- session-scope.ts
- workflow-audit/audit.ts
- RecoveryReadEvidence
- ControlStore
- time-ledger.ts
- cto-collector.ts
- daily-cto.ts
- github-readiness.ts
- pnpm-age-violation.ts
- control-store.ts
- source-review-boundary.ts
- supersedingDelivery
- retired-links.cjs
- launch-profile.ts
- bareSpans
- .now
- verify-retirement.ts
- reconcile-merges.cjs
- Execute
- release-marker-policy.ts
- call-ledger.ts
- json-layers.ts
- Ticket
- security.ts
- request-contract.ts
- dates.cjs
- reuse-quality.mjs
- detail-html.cjs
- scoped-reads.ts
- commit-object.ts
- publisher-wait.ts
- retired-links.cjs
- bare-value.ts
- source-comparison-packet.ts
- retired-links.cjs
- inventory-startup-wait.ts
- checkout-status.ts
- pre-push-boundary.ts
- pr-transitions.ts
- DeploymentFence
- validate_pr_body.cjs
- claude-session-inventory.ts
- validate_pr_body.cjs
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- maintenance/source-recheck.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- recover-read-only.ts
- reuse-quality.mjs
- restoreInPlace
- schema-refusal.ts
- session-snapshot-cleanup.ts
- wait-idle.ts
- highestStableAtLeast
- qa-plan-retry.ts
- slack-supersession.ts
- packed-consumer-pnpm.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 785 edges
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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (234 total, 7 thin omitted)

### Community 0 - "TicketJob"
Cohesion: 0.03
Nodes (166): readQuotaCandidate(), quotaLinkedPR(), identity, input, publishedConflict(), assertOriginal(), assertQuotaEffectsSettled(), scratchInstructions() (+158 more)

### Community 1 - "Store"
Cohesion: 0.03
Nodes (127): ConversationRetry, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim() (+119 more)

### Community 2 - ".getEffect"
Cohesion: 0.04
Nodes (130): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+122 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (130): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, FeatureConversation() (+122 more)

### Community 4 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (118): inspect(), assessDeliveryEligibility(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+110 more)

### Community 5 - "MapView.tsx"
Cohesion: 0.03
Nodes (99): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+91 more)

### Community 6 - "shared.ts"
Cohesion: 0.04
Nodes (93): quotaEffects(), readQuotaEffects(), expiredRefusal(), originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate(), pendingQuotaWriter(), QuotaRestartAuthorization (+85 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (120): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+112 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (102): JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+94 more)

### Community 9 - "ref_node_util"
Cohesion: 0.07
Nodes (94): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+86 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (100): reviewedImplementer(), assertRecoveredImplementationApproach(), nextJobStage(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes() (+92 more)

### Community 11 - "holdReason"
Cohesion: 0.06
Nodes (104): verifyOriginalLead(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, partialLocalCleanupCandidate(), completedPreparation(), savedActivationFailure(), continuationArtifacts(), continuationNativeReview() (+96 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (95): writerRefused(), writerSuccessor(), hasIssueBody(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+87 more)

### Community 13 - "index.ts"
Cohesion: 0.04
Nodes (81): project, [projectId, jobId, ...extra], resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices (+73 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (95): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+87 more)

### Community 15 - "observed.ts"
Cohesion: 0.05
Nodes (94): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+86 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+80 more)

### Community 17 - "scan.ts"
Cohesion: 0.05
Nodes (89): checkProvenance(), carry(), Source, Checks, ChecksForHead, labels, Observation, observations() (+81 more)

### Community 18 - "knowledge.ts"
Cohesion: 0.05
Nodes (84): read(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+76 more)

### Community 19 - "display-check.ts"
Cohesion: 0.05
Nodes (86): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+78 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (80): createConversationDrafts(), outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context (+72 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.04
Nodes (79): TeamView, officeDate(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage (+71 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (83): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+75 more)

### Community 23 - "index.tsx"
Cohesion: 0.07
Nodes (68): lessonDecisionState(), OutboxLessonDecision(), authors, LinkedFeatures(), EmployeeJournal(), MemoryRow(), BrainSuggestions(), save() (+60 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (69): assignableUsers(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+61 more)

### Community 25 - "deploy.ts"
Cohesion: 0.08
Nodes (75): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+67 more)

### Community 26 - "handsOff"
Cohesion: 0.08
Nodes (71): deliveryIntakeBlocker(), handsOff(), admit(), admitReadyCards(), intakeControls(), IntakeContext, WAIT_STATUSES, automaticLane() (+63 more)

### Community 27 - "continuation-evidence.ts"
Cohesion: 0.06
Nodes (79): checkAdoption(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+71 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (63): assignmentKnowledge(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+55 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (63): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists() (+55 more)

### Community 30 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (62): currentOutbox(), cleanupDeliveryScratch(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+54 more)

### Community 31 - "features.ts"
Cohesion: 0.06
Nodes (58): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+50 more)

### Community 32 - "ref_node_path"
Cohesion: 0.05
Nodes (51): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), Fetch (+43 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.10
Nodes (68): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+60 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.05
Nodes (65): configureChannelNotices(), clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), configureNotices() (+57 more)

### Community 35 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (75): currentBoundWorker(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), acceptStageResult() (+67 more)

### Community 36 - "retrospective-facts.ts"
Cohesion: 0.06
Nodes (57): knowledgeActivity(), knowledgeActivityPage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+49 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+57 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (59): coveredAuthority(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition() (+51 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.06
Nodes (57): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+49 more)

### Community 40 - "publish-pr.ts"
Cohesion: 0.07
Nodes (59): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+51 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.05
Nodes (52): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+44 more)

### Community 42 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (69): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+61 more)

### Community 43 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (66): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), fixedPrewriter(), readBackOrThrow(), AlertIssue, alertIssueBody() (+58 more)

### Community 44 - "incidents.ts"
Cohesion: 0.07
Nodes (62): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+54 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (58): admissionBlocker(), IntakeRequest, automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+50 more)

### Community 46 - "OfficeProject"
Cohesion: 0.06
Nodes (61): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+53 more)

### Community 47 - "workKey"
Cohesion: 0.06
Nodes (56): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), adoptOne(), DependencyBot, Guard (+48 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 49 - "draft-provenance.ts"
Cohesion: 0.06
Nodes (60): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+52 more)

### Community 50 - "coordination.ts"
Cohesion: 0.07
Nodes (38): reconcileNoticeConfirmations(), Admission, savePickup(), admitQueuedReview(), reviewAdmission(), dependencyCompletionKey(), withGitHubSource(), captureDeliveryFailures() (+30 more)

### Community 51 - "authorize.ts"
Cohesion: 0.08
Nodes (52): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+44 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.09
Nodes (50): boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, COLLECTORS, SOURCE_OF, FEATURE_QUESTIONS (+42 more)

### Community 54 - "ownedPath"
Cohesion: 0.05
Nodes (58): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+50 more)

### Community 55 - "stale-base-update.ts"
Cohesion: 0.09
Nodes (53): inspectionOverrides(), retiredStageClaim(), METADATA_FINDING, intent(), completedBaseRequestClaim(), readStaleCandidate(), resumeStaleBaseUpdate(), salvageRef() (+45 more)

### Community 56 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (46): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), dispatchExposure(), prepareExposure(), assignmentLookups, CODEX_DEFAULTS, CODEX_EFFORTS, ModelRoute (+38 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (42): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+34 more)

### Community 58 - "ref_zod"
Cohesion: 0.06
Nodes (49): recoverCompletedQuota(), observePrerequisites(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+41 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+47 more)

### Community 61 - "digest"
Cohesion: 0.08
Nodes (44): verifiedCloseoutCleanupRequest(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+36 more)

### Community 62 - "features/workflow.ts"
Cohesion: 0.11
Nodes (43): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), planningContext(), DELAYS (+35 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (57): original(), BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+49 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (53): afterDraft(), APPROACH_GUIDANCE, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+45 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 66 - "marker-correction.ts"
Cohesion: 0.08
Nodes (48): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+40 more)

### Community 67 - "owned-artifact.ts"
Cohesion: 0.07
Nodes (47): BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), attributedThread(), backfillClaudeCost() (+39 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (36): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+28 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+38 more)

### Community 70 - "MaintenanceRun"
Cohesion: 0.07
Nodes (44): completeNativeCheckpoint(), BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+36 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (47): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+39 more)

### Community 72 - "original-git.ts"
Cohesion: 0.11
Nodes (45): Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+37 more)

### Community 73 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (37): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+29 more)

### Community 75 - "quota-governor.ts"
Cohesion: 0.07
Nodes (27): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, bindGitHubRunner(), Runner, AppPrincipals, serviceAppPrincipals (+19 more)

### Community 76 - "agents.ts"
Cohesion: 0.08
Nodes (37): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, featureDeliveryContext(), GITHUB_ISSUE_SKILL, implementationWorkerContext(), stageInstructions, QA_STAGES, REFUSED_RECEIPT (+29 more)

### Community 77 - "engine.ts"
Cohesion: 0.06
Nodes (25): defaultPickupStatus(), noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+17 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved() (+34 more)

### Community 79 - "azure.ts"
Cohesion: 0.09
Nodes (39): archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+31 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.08
Nodes (33): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+25 more)

### Community 81 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+34 more)

### Community 82 - "request.ts"
Cohesion: 0.11
Nodes (42): REBASE, rebaseArgs(), rebaseComment(), matchesRedo(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox() (+34 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.10
Nodes (41): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+33 more)

### Community 84 - "outbox.ts"
Cohesion: 0.09
Nodes (35): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+27 more)

### Community 85 - "jira-stage.ts"
Cohesion: 0.09
Nodes (34): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, reviewInstructions(), movedHeadNote() (+26 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.17
Nodes (35): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+27 more)

### Community 87 - "Role"
Cohesion: 0.12
Nodes (37): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+29 more)

### Community 88 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (36): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+28 more)

### Community 89 - "pilot-delivery.ts"
Cohesion: 0.13
Nodes (36): compatible(), dependencyEligibility(), issueKey(), validatePrerequisites(), prerequisitesMet(), approvedDelivery(), bindDelivery(), featureEffectGate() (+28 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.10
Nodes (37): Finding, Attempt, spentHours(), ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+29 more)

### Community 91 - "restart-writer.ts"
Cohesion: 0.11
Nodes (36): outputs, quotaObserver(), quotaOriginal(), requireEmptyWriter(), sameQuotaOriginal(), writer(), quotaRestartGuard(), quotaReplayBlocker() (+28 more)

### Community 92 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (35): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), Input, BRAIN_SCOPE, retired() (+27 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 94 - "readBoundedNoFollowSync"
Cohesion: 0.10
Nodes (25): LOCAL_BINDINGS, readBoundedNoFollowSync(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey() (+17 more)

### Community 95 - "jira-reads.ts"
Cohesion: 0.09
Nodes (35): intakeMembership(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance(), rerunsInterruptedQA(), officeRefusedQA() (+27 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 97 - "it-request.ts"
Cohesion: 0.15
Nodes (36): finishLegacyItReadback(), pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 98 - "StageResult"
Cohesion: 0.10
Nodes (24): readBoundRecovery(), readBoundResult(), sanitizeObject(), attributedCliVersions, nativeThread(), QuotaAttribution, Receipt, recordQuotaWriterSettings() (+16 more)

### Community 99 - "bot-redo/ledger.ts"
Cohesion: 0.15
Nodes (32): majorBranch(), majorIdentityRefusal(), majorTurn(), MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy() (+24 more)

### Community 100 - "github-check-selection.ts"
Cohesion: 0.12
Nodes (34): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+26 more)

### Community 101 - "Offices"
Cohesion: 0.10
Nodes (10): QuestionNotifications, GitHubCalls, connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS (+2 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "backlog-promotion.ts"
Cohesion: 0.11
Nodes (32): refreshBacklogPromotionOutbox(), deliveryRetryDecisions(), cleanupDue(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion (+24 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.11
Nodes (32): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+24 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+20 more)

### Community 107 - "writer-admission.ts"
Cohesion: 0.14
Nodes (31): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+23 more)

### Community 108 - "change-scope.ts"
Cohesion: 0.12
Nodes (31): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+23 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.08
Nodes (13): GitHubFeaturePublisher, JiraFeaturePublisher, FeatureReviewRunner, FeatureWorkflow, PublishedPR, CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS (+5 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 111 - "Agents"
Cohesion: 0.08
Nodes (19): followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, canFileGithubIssue() (+11 more)

### Community 112 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+20 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.11
Nodes (30): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+22 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.11
Nodes (24): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), changedPaths(), { execFileSync }, files, isMapInput() (+16 more)

### Community 116 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+16 more)

### Community 117 - "admit.ts"
Cohesion: 0.10
Nodes (18): FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, LANES, observeProjects(), Projected, absent() (+10 more)

### Community 118 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (32): fs, main(), path, hasSymlinkComponent(), slugify(), substantive(), fieldSpan(), frontmatterProblems() (+24 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "it-specialist.ts"
Cohesion: 0.13
Nodes (24): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot(), recoveryHeld() (+16 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.13
Nodes (26): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+18 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 124 - "conversations/slack.ts"
Cohesion: 0.12
Nodes (17): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt (+9 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): comparable(), EvidenceOutcome, recordRunEvidence(), CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS (+21 more)

### Community 127 - "write-boundary.ts"
Cohesion: 0.12
Nodes (24): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+16 more)

### Community 128 - "route-activation.ts"
Cohesion: 0.14
Nodes (30): ActiveEntry, RollbackEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held() (+22 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (29): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), Run (+21 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+8 more)

### Community 132 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 133 - "work.ts"
Cohesion: 0.11
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.13
Nodes (23): AlertContext, legacyRecovery(), DECISION_KINDS, needsDecision(), assertRefusalInputs(), candidateMatches(), Refusal, APPROACH_GUARD_REJECTION (+15 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.15
Nodes (24): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+16 more)

### Community 136 - "failed-native-archive.ts"
Cohesion: 0.14
Nodes (27): coveredMaintenanceStop(), dailyCheckpointRoute(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold (+19 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.08
Nodes (26): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text (+18 more)

### Community 139 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (24): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+16 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.15
Nodes (27): previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+19 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "identity-runtime.ts"
Cohesion: 0.12
Nodes (22): KeychainKeySource, Execute, keychainKeySource(), bound, githubIdentity(), service, discoveryAuthors(), assertPushCredential() (+14 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), ticketUnresolved() (+15 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 146 - "routing.cjs"
Cohesion: 0.16
Nodes (22): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.18
Nodes (17): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason(), itAgent() (+9 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "installation-token.ts"
Cohesion: 0.13
Nodes (19): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceIdentity, API_VERSION, AuthenticationCounters (+11 more)

### Community 151 - "JiraIssuePublisher"
Cohesion: 0.20
Nodes (5): JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 152 - "vendor-readback-action.ts"
Cohesion: 0.15
Nodes (22): vendorRetrospective(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, ORDINARY_VENDOR_WORKER_UNAVAILABLE, requiresVendorReadback(), vendorReadbackRoute() (+14 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - ".pump"
Cohesion: 0.13
Nodes (16): MergeNotifications, DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile() (+8 more)

### Community 155 - "remove-candidate.ts"
Cohesion: 0.20
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "transport.ts"
Cohesion: 0.13
Nodes (17): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+9 more)

### Community 158 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 160 - "common.cjs"
Cohesion: 0.19
Nodes (20): crypto, ensureInside(), { execFileSync }, fs, path, slash(), wikiPath(), collect() (+12 more)

### Community 161 - "plans.cjs"
Cohesion: 0.17
Nodes (21): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+13 more)

### Community 162 - "action-facts.ts"
Cohesion: 0.17
Nodes (19): independentPlan(), planningRejection(), ActionFact, ActionStores, currentContract(), finding(), readback, Source (+11 more)

### Community 163 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+12 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 166 - "trial-comment.ts"
Cohesion: 0.24
Nodes (19): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+11 more)

### Community 167 - "assignment-prompt.ts"
Cohesion: 0.16
Nodes (16): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+8 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.16
Nodes (20): awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost, ticketCosts(), ISSUE_KEY, TimeLedgerState, Acc (+12 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "controller-runtime.ts"
Cohesion: 0.14
Nodes (14): StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController(), DEFAULT_TIMINGS (+6 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 174 - "ControlStore"
Cohesion: 0.25
Nodes (3): DailyCTO, ControlStore, DailyCTOReport

### Community 175 - "time-ledger.ts"
Cohesion: 0.21
Nodes (13): publishableEntry(), settlementPending(), superseded(), syncing, TimeLedger, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 176 - "cto-collector.ts"
Cohesion: 0.21
Nodes (16): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+8 more)

### Community 177 - "daily-cto.ts"
Cohesion: 0.16
Nodes (13): EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema (+5 more)

### Community 178 - "github-readiness.ts"
Cohesion: 0.24
Nodes (13): findingsBlock(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), finishLeadReview(), merge(), verifyPR(), assertHarnessMayMerge() (+5 more)

### Community 179 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 180 - "control-store.ts"
Cohesion: 0.16
Nodes (9): Briefing, saveReviewBriefing(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+1 more)

### Community 181 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 182 - "supersedingDelivery"
Cohesion: 0.28
Nodes (10): finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+2 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.18
Nodes (13): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), originalCase(), refusal (+5 more)

### Community 184 - "launch-profile.ts"
Cohesion: 0.23
Nodes (11): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader, config(), ghLaunchProfile(), verify() (+3 more)

### Community 185 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 186 - ".now"
Cohesion: 0.14
Nodes (6): Clock, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 187 - "verify-retirement.ts"
Cohesion: 0.30
Nodes (12): [id, job, ...extra], project, matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers(), fixedHandoffObservation(), matchesFixedObservation() (+4 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 189 - "Execute"
Cohesion: 0.24
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, Execute, MarkerCheckInput

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 192 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 193 - "Ticket"
Cohesion: 0.22
Nodes (6): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, ReleasablePilot, Ticket

### Community 194 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 195 - "request-contract.ts"
Cohesion: 0.23
Nodes (11): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+3 more)

### Community 196 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.33
Nodes (4): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 200 - "commit-object.ts"
Cohesion: 0.35
Nodes (10): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+2 more)

### Community 201 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.30
Nodes (10): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+2 more)

### Community 203 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 204 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "inventory-startup-wait.ts"
Cohesion: 0.29
Nodes (10): pendingQuotaBaseRecovery(), clearHandoffOwner(), savedStaleBaseWriter(), ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON (+2 more)

### Community 207 - "checkout-status.ts"
Cohesion: 0.20
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation() (+1 more)

### Community 208 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 209 - "pr-transitions.ts"
Cohesion: 0.35
Nodes (7): withGitHubOperation(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 210 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.22
Nodes (8): Commit, DEPLOY_STEPS, DeployStatus, Digest, RollbackFacts, commit, LegacyRepairBinding, path

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 216 - "maintenance/source-recheck.ts"
Cohesion: 0.36
Nodes (6): origin, receipt, recheckProof(), sourceRechecked(), sourceStop(), SourceRecheck

### Community 217 - "extract-worker.mjs"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 219 - "recover-read-only.ts"
Cohesion: 0.62
Nodes (6): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single()

### Community 220 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 221 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 222 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 225 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `TicketJob`, `.getEffect`, `hasUncertainEffects`, `shared.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `ref_node_util`, `run-retrospective.ts`, `holdReason`, `OfficeSnapshot`, `index.ts`, `metadata-recheck-cards.ts`, `observed.ts`, `sanitize`, `knowledge.ts`, `display-check.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `handsOff`, `continuation-evidence.ts`, `.save`, `assignment-poll.ts`, `features.ts`, `ref_node_path`, `ref_node_crypto`, `review-dependencies.ts`, `accept-stage-result.ts`, `retrospective-facts.ts`, `ref_node_sqlite`, `conversations/conversations.ts`, `project-bindings.ts`, `publish-pr.ts`, `route-activation.ts`, `trial-pr-edit.ts`, `tracking-issue.ts`, `scheduled-captures.ts`, `workKey`, `draft-provenance.ts`, `coordination.ts`, `authorize.ts`, `ownedPath`, `stale-base-update.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `ref_zod`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `digest`, `features/workflow.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `marker-correction.ts`, `owned-artifact.ts`, `conversations/conversations.ts`, `pr-observation-graphql.ts`, `MaintenanceRun`, `pr-observation-graphql.ts`, `original-git.ts`, `investigations/ledger.ts`, `agents.ts`, `engine.ts`, `scheduled-work.ts`, `azure.ts`, `request.ts`, `promotion-pr.ts`, `outbox.ts`, `jira-stage.ts`, `features/commands.ts`, `pilot-delivery.ts`, `hours-history.ts`, `restart-writer.ts`, `weekly-rollup.ts`, `readBoundedNoFollowSync`, `jira-reads.ts`, `promotion-pr.ts`, `it-request.ts`, `StageResult`, `bot-redo/ledger.ts`, `Offices`, `state-parts.ts`, `backlog-promotion.ts`, `ticket-evidence.ts`, `writer-admission.ts`, `source-scan-archive.ts`, `Agents`, `indeterminate`, `session-bridge.ts`, `admit.ts`, `run.ts`, `it-specialist.ts`, `session-context-client.ts`, `conversations/slack.ts`, `merge-wiki-sync.cjs`, `telemetry.ts`, `write-boundary.ts`, `route-activation.ts`, `read-only-stop.ts`, `scheduler.ts`, `provider-observation.ts`, `jira-time.ts`, `readiness/failed-check-diagnosis.ts`, `failed-native-archive.ts`, `workflow-log/capture.ts`, `session-context-client.ts`, `session-bridge.ts`, `identity-runtime.ts`, `time-scope.ts`, `cost-ledger.ts`, `routing.cjs`, `exercise.cjs`, `vendor-readback-action.ts`, `.pump`, `remove-candidate.ts`, `action-facts.ts`, `goal-reviews.ts`, `trial-comment.ts`, `assignment-prompt.ts`, `controller-runtime.ts`, `time-ledger.ts`, `github-readiness.ts`, `control-store.ts`, `source-review-boundary.ts`, `supersedingDelivery`, `retired-links.cjs`, `.now`, `verify-retirement.ts`, `Execute`, `Ticket`, `request-contract.ts`, `reuse-quality.mjs`, `scoped-reads.ts`, `retired-links.cjs`, `source-comparison-packet.ts`, `inventory-startup-wait.ts`, `recover-read-only.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.028457814661134163 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `Store`, `.getEffect`, `scheduler.ts`, `hasUncertainEffects`, `work.ts`, `shared.ts`, `run-retrospective.ts`, `jira-time.ts`, `ref_node_util`, `run-retrospective.ts`, `readiness/failed-check-diagnosis.ts`, `holdReason`, `workflow-log/capture.ts`, `metadata-recheck-cards.ts`, `resume-arrivals.ts`, `sanitize`, `scan.ts`, `routing.cjs`, `officeTime`, `handsOff`, `remove-candidate.ts`, `continuation-evidence.ts`, `ref_node_path`, `ref_node_crypto`, `action-facts.ts`, `accept-stage-result.ts`, `conversations/conversations.ts`, `trial-comment.ts`, `publish-pr.ts`, `tracking-issue.ts`, `incidents.ts`, `workKey`, `cto-collector.ts`, `draft-provenance.ts`, `github-readiness.ts`, `coordination.ts`, `stopped-record.ts`, `ownedPath`, `retired-links.cjs`, `worker-runtime.ts`, `stale-base-update.ts`, `ref_zod`, `verify-retirement.ts`, `Execute`, `ticket-stage-runner.ts`, `marker-correction.ts`, `pr-observation-graphql.ts`, `original-git.ts`, `recovery-read-scope.ts`, `retired-links.cjs`, `agents.ts`, `scheduled-work.ts`, `call-scope.ts`, `request.ts`, `outbox.ts`, `pilot-delivery.ts`, `restart-writer.ts`, `readBoundedNoFollowSync`, `StageResult`, `bot-redo/ledger.ts`, `github-check-selection.ts`, `backlog-promotion.ts`, `writer-admission.ts`, `it-specialist.ts`, `merge-wiki-sync.cjs`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.03212634360175344 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `source-scan-archive.ts` to `TicketJob`, `Store`, `.getEffect`, `scheduler.ts`, `provider-observation.ts`, `shared.ts`, `jira-time.ts`, `failed-native-archive.ts`, `ref_node_util`, `OfficeSnapshot`, `index.ts`, `identity-runtime.ts`, `observed.ts`, `sanitize`, `session-context-client.ts`, `cost-ledger.ts`, `display-check.ts`, `session-bridge.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `.pump`, `remove-candidate.ts`, `continuation-evidence.ts`, `.save`, `assignment-poll.ts`, `features.ts`, `ref_node_path`, `review-dependencies.ts`, `ref_node_sqlite`, `project-bindings.ts`, `publish-pr.ts`, `controller-runtime.ts`, `time-ledger.ts`, `draft-provenance.ts`, `github-readiness.ts`, `authorize.ts`, `coordination.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `ref_zod`, `verify-retirement.ts`, `cms-handoff/capture.ts`, `digest`, `features/workflow.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `Ticket`, `marker-correction.ts`, `jira-time.ts`, `reuse-quality.mjs`, `MaintenanceRun`, `original-git.ts`, `quota-governor.ts`, `agents.ts`, `engine.ts`, `azure.ts`, `call-scope.ts`, `request.ts`, `hours-history.ts`, `restart-writer.ts`, `source-scan-archive.ts`, `readBoundedNoFollowSync`, `promotion-pr.ts`, `service-plist.ts`, `ticket-evidence.ts`, `change-scope.ts`, `Agents`, `deploy-command.ts`, `service-health.ts`, `admit.ts`, `merge-wiki-sync.cjs`, `write-boundary.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.042023741509553736 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05188358493132055 - nodes in this community are weakly interconnected._