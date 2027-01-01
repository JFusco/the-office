# Graph Report - the-office  (2027-01-01)

## Corpus Check
- 2100 files · ~974,960 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11650 nodes · 56356 edges · 224 communities (216 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1578 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6dc06a09`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .emit
- digest
- ref_react
- index.tsx
- knowledge.ts
- write-boundary.ts
- .activeClaims
- run-retrospective.ts
- resume-arrivals.ts
- provider-observation.ts
- decide-review.ts
- recovery-read-scope.ts
- metered-runner.ts
- security.ts
- assertDeliveryMayMutate
- vendor-readback-action.ts
- promotion-pr.ts
- Outbox.tsx
- activeEffectId
- credential-spans.ts
- App.tsx
- enrollment-gate.ts
- incidents/routes.ts
- Button
- .getEffect
- deploy-plan.ts
- Ticket
- redactEvidence
- .save
- review-dependencies.ts
- sync-incidents.ts
- EffectIntent
- effect.ts
- resume-arrivals.ts
- repair-redo-link.ts
- ref_node_util
- quota-governor.ts
- ref_node_sqlite
- checkedProjectKey
- projects.ts
- marker-correction.ts
- investigations/ledger.ts
- assignment-prompt.ts
- CommandFailure
- stopped-record.ts
- scheduled-captures.ts
- original-git.ts
- supplemental-assignment.ts
- cx
- admit-improvement.ts
- outbox.ts
- MapView.tsx
- credential-spans.ts
- JiraIssuePublisher
- agents.ts
- store/effects.ts
- delivery-task.ts
- jira-stage.ts
- refresh-issue-state.cjs
- cms-handoff/capture.ts
- classify-marked-commits.ts
- record-push.ts
- bot-redo/reconcile.ts
- owner-merged-stopped.ts
- ticket-stage-runner.ts
- command
- release-marker-stop.ts
- reconcileGitHubWrite
- time-scope.ts
- coordination.ts
- scheduler.ts
- delivery-retry.ts
- authorization.ts
- observe-reservations.ts
- stop-reason.ts
- sanitize
- project-graphql.ts
- shared.ts
- scheduled-work.ts
- trial-comment.ts
- .transaction
- run.ts
- it/context.ts
- trial-pr-edit.ts
- brain/brain-maintenance.ts
- statusField
- process.ts
- architecture/audit.ts
- owned-artifact.ts
- read-only-stop.ts
- pr-metadata.ts
- github-delivery.ts
- writer-admission.ts
- publish-refresh.cjs
- readBoundedNoFollowSync
- identity-runtime.ts
- ref_node_crypto
- worker-runtime.ts
- service-health.ts
- follow-up-alerts.ts
- github-readiness.ts
- daily-cto.ts
- cms-handoff/ledger.ts
- state-parts.ts
- handsOff
- failed-native-archive.ts
- route-activation.ts
- Inspector.tsx
- original-writer.ts
- dependency-bots/adopt.ts
- snapshot-stores.ts
- link-draft-issue.ts
- verify-retirement.ts
- recorded-gh-command.ts
- deploy-command.ts
- ref_zod
- command-registry.ts
- checkout-ownership.ts
- on-merge-sync.cjs
- delivery-evidence.ts
- merge-wiki-sync.cjs
- Execute
- detail-html.cjs
- action-facts.ts
- Store
- observe-github-merges.ts
- return-to-pickup.ts
- OfficeProject
- board-preflight.ts
- audit-plan-candidates.cjs
- automation-merge.ts
- original-evidence.ts
- call-ledger.ts
- dependabot-tracker-timeline.ts
- recoverMergeCI
- TelemetryPanel.tsx
- release-marker-policy.ts
- session-context-client.ts
- module-facts.ts
- readBoundedBytesNoFollowSync
- requests.ts
- session-bridge.ts
- maintenance/maintenance.ts
- offices.ts
- cost-ledger.ts
- archive-plan.cjs
- incidents.ts
- ref_node_path
- features.ts
- session-context-file.ts
- checkout-status.ts
- blocker-followups.ts
- follow-up-tools.ts
- harness-baseline.ts
- change-scope.ts
- validation-recheck.ts
- poll-timings.ts
- pr-observation-graphql.ts
- routing.cjs
- compare-handoffs.ts
- source-comparison-packet.ts
- plans.cjs
- spawn-command.ts
- inspect.ts
- session-context-file.ts
- linked-pr.ts
- history-archive.ts
- retry-publication.ts
- deploy.ts
- Engine
- QuestionNotifications
- session-scope.ts
- MaintenanceRun
- remove-candidate.ts
- source-review-boundary.ts
- readArtifact
- it-request.ts
- open-issue-list.ts
- observeAutomaticReturn
- packed-consumer-pnpm.ts
- team-conversation-pump.ts
- TicketJob
- DailyCTO.tsx
- scan.ts
- observe-prs.ts
- excerpts.ts
- observed.ts
- reconcile-merges.cjs
- workflow-audit/audit.ts
- proof-comment.ts
- reconcile-ci-diagnosis.ts
- validate_wiki_pr_body.cjs
- windowFor
- lessons-view.ts
- useLiveTiming.ts
- session-snapshot-cleanup.ts
- work.ts
- delivery-scratch.ts
- project-holds.ts
- telemetry/report.ts
- retired-links.cjs
- covered-alert/observe.ts
- resume-control.ts
- RecoveryReadEvidence
- verified-ci-retry.ts
- accessibility-sources.ts
- wiki-graph.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- extract-worker.mjs
- publisher/checkout.ts
- ticket-evidence.ts
- qa-plan-retry.ts
- slack-supersession.ts
- common.cjs
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- handover-cms.ts
- ref_node_child_process
- push-credentials.ts
- reuse-quality.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 820 edges
2. `TicketJob` - 514 edges
3. `digest()` - 477 edges
4. `GitHubDelivery` - 275 edges
5. `command()` - 215 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 214 edges
8. `workKey()` - 176 edges
9. `StageResult` - 168 edges
10. `OfficeSnapshot` - 168 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `openActions()` --calls--> `actionMatchesProject()`  [EXTRACTED]
  server/conversations/outbox.ts → src/shared.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/readiness/automation-merge.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/readiness/preparation-checks.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/readiness/major-upgrades/evidence.ts -> server/delivery/readiness/major-upgrades/supplemental-evidence.ts -> server/delivery/readiness/major-upgrades/review-correction.ts -> server/delivery/readiness/major-upgrades/evidence.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/leadership/send-goal-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/conversations/notifications.ts -> server/maintenance/brain/send-maintenance-notice.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/board/base-preflight-status.ts -> server/delivery/board/read-status-effect.ts -> server/delivery/board/lane-effect.ts -> server/delivery/board/base-preflight-status.ts`

## Communities (224 total, 8 thin omitted)

### Community 0 - ".emit"
Cohesion: 0.04
Nodes (71): maintenanceCandidate(), cleanupDue(), retryCandidateCleanup(), AdmissionOwners, matchingOwner(), rejectStalePromotions(), confirmedGone(), goneQuery() (+63 more)

### Community 1 - "digest"
Cohesion: 0.05
Nodes (123): retryRead(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), retainsMetadataAdvisories() (+115 more)

### Community 2 - "ref_react"
Cohesion: 0.07
Nodes (54): ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+46 more)

### Community 3 - "index.tsx"
Cohesion: 0.05
Nodes (152): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, SendMessage (+144 more)

### Community 4 - "knowledge.ts"
Cohesion: 0.06
Nodes (52): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), learningSignals(), expireLessons(), expiring(), graduateLessons(), graduating() (+44 more)

### Community 5 - "write-boundary.ts"
Cohesion: 0.09
Nodes (33): project, [projectId, jobId, ...extra], AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+25 more)

### Community 6 - ".activeClaims"
Cohesion: 0.07
Nodes (49): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+41 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (102): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+94 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (103): failedLookup(), stopInstruction(), Stopped, stoppedDeliveryTitle(), retryableMarkerStop(), pairedQASummary(), completionReadback(), deliveryProgress() (+95 more)

### Community 9 - "provider-observation.ts"
Cohesion: 0.08
Nodes (42): correlatedBuild(), currentEnvironmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome() (+34 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.05
Nodes (110): pendingQuotaBaseRecovery(), reviewedImplementer(), assertRecoveredImplementationApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT (+102 more)

### Community 11 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (37): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+29 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.07
Nodes (47): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+39 more)

### Community 13 - "security.ts"
Cohesion: 0.04
Nodes (78): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+70 more)

### Community 14 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (91): BLOCK, harnessBlockMove(), noted(), ProjectCard, assertDeliveryMayMutate(), admittedOwners(), advanceMetadataPark(), Parked (+83 more)

### Community 15 - "vendor-readback-action.ts"
Cohesion: 0.04
Nodes (86): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+78 more)

### Community 16 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 17 - "Outbox.tsx"
Cohesion: 0.05
Nodes (66): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS, dueLessonDecisions() (+58 more)

### Community 18 - "activeEffectId"
Cohesion: 0.10
Nodes (54): hasLaneEffect(), readBackLegacyLane(), Route, CurrentOwner, activeEffectId(), protectedPlanning(), restoreBlockedDecision(), revisionTime() (+46 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.05
Nodes (72): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+64 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (78): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+70 more)

### Community 21 - "enrollment-gate.ts"
Cohesion: 0.23
Nodes (19): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), recoveryHeld(), DeliveryPreflight (+11 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.11
Nodes (36): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+28 more)

### Community 23 - "Button"
Cohesion: 0.06
Nodes (64): Experience, lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), authors, FeatureConversation(), LinkedFeatures(), QuestionRound() (+56 more)

### Community 24 - ".getEffect"
Cohesion: 0.06
Nodes (77): settleNotLanded(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+69 more)

### Community 25 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (47): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+39 more)

### Community 26 - "Ticket"
Cohesion: 0.08
Nodes (40): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+32 more)

### Community 27 - "redactEvidence"
Cohesion: 0.07
Nodes (51): credentialSpans(), ordered(), dismissalLapse(), invalidateDismissals(), clip(), clipLapse(), evidencePacket(), ordered() (+43 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (57): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+49 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+48 more)

### Community 30 - "sync-incidents.ts"
Cohesion: 0.09
Nodes (42): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), fingerprint() (+34 more)

### Community 31 - "EffectIntent"
Cohesion: 0.06
Nodes (53): GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+45 more)

### Community 32 - "effect.ts"
Cohesion: 0.07
Nodes (51): HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), DependabotPR, ensureTrackingIssue(), findTrackingIssue(), issueTarget() (+43 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (71): restartStoppedWriters(), unchangedSinceAccepted(), partialLocalCleanupKey(), canonical(), displayBySubject(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+63 more)

### Community 34 - "repair-redo-link.ts"
Cohesion: 0.21
Nodes (20): majorIdentityRefusal(), pinCourierCommitsMatchHead(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), adoptionKey(), editorMatches(), linkHead(), LinkIdentityConflict (+12 more)

### Community 35 - "ref_node_util"
Cohesion: 0.03
Nodes (203): readBoundResult(), inspect(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership() (+195 more)

### Community 36 - "quota-governor.ts"
Cohesion: 0.08
Nodes (23): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, AuthenticationCounters (+15 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (70): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+62 more)

### Community 38 - "checkedProjectKey"
Cohesion: 0.05
Nodes (95): assessLessonGap(), assessment, sentence, AssignmentHints, assignmentQuery(), common, problems, products (+87 more)

### Community 39 - "projects.ts"
Cohesion: 0.05
Nodes (76): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+68 more)

### Community 40 - "marker-correction.ts"
Cohesion: 0.10
Nodes (37): CheckoutMismatch, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+29 more)

### Community 41 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (34): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution() (+26 more)

### Community 42 - "assignment-prompt.ts"
Cohesion: 0.14
Nodes (22): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+14 more)

### Community 43 - "CommandFailure"
Cohesion: 0.19
Nodes (17): Execute, installDependencies(), major(), HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate() (+9 more)

### Community 44 - "stopped-record.ts"
Cohesion: 0.10
Nodes (45): boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, normalizeCause(), IncidentCollector, ProjectObservation (+37 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (52): createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+44 more)

### Community 46 - "original-git.ts"
Cohesion: 0.13
Nodes (40): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+32 more)

### Community 47 - "supplemental-assignment.ts"
Cohesion: 0.12
Nodes (48): assessMajor(), baselineReturn(), gitLauncherCases(), installerReturn(), literalProposal(), proposalBody(), Entry, literalReservation() (+40 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (65): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+57 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (80): GitHubOperations, writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+72 more)

### Community 50 - "outbox.ts"
Cohesion: 0.05
Nodes (87): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), timeout, metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, deliveryStopKind() (+79 more)

### Community 51 - "MapView.tsx"
Cohesion: 0.05
Nodes (68): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget() (+60 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 54 - "agents.ts"
Cohesion: 0.04
Nodes (65): ConversationResultSchema, followupReadOnly(), itChatPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema (+57 more)

### Community 55 - "store/effects.ts"
Cohesion: 0.04
Nodes (67): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+59 more)

### Community 56 - "delivery-task.ts"
Cohesion: 0.20
Nodes (13): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+5 more)

### Community 57 - "jira-stage.ts"
Cohesion: 0.04
Nodes (81): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+73 more)

### Community 58 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 61 - "record-push.ts"
Cohesion: 0.11
Nodes (26): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+18 more)

### Community 62 - "bot-redo/reconcile.ts"
Cohesion: 0.07
Nodes (74): accountedWrite(), publishedHead(), sha(), PinCourierCommitHeadMismatch, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), REBASE (+66 more)

### Community 63 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (89): namedRepairIds(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+81 more)

### Community 65 - "command"
Cohesion: 0.05
Nodes (88): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+80 more)

### Community 66 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (29): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+21 more)

### Community 67 - "reconcileGitHubWrite"
Cohesion: 0.10
Nodes (44): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), initialBacklog(), LaneOperation (+36 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.17
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), midnight(), TicketDay (+16 more)

### Community 69 - "coordination.ts"
Cohesion: 0.06
Nodes (47): reconcileNoticeConfirmations(), sameDisposition(), admittedMajor(), holdsMajor(), majorClosed(), majorReservation(), externalMajor(), followup() (+39 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.12
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (60): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+52 more)

### Community 72 - "authorization.ts"
Cohesion: 0.07
Nodes (85): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+77 more)

### Community 73 - "observe-reservations.ts"
Cohesion: 0.06
Nodes (70): material(), reservationOutbox(), WRITER_STAGES, failedTargetRun(), failing, passing, PushEvidence, PushResult (+62 more)

### Community 74 - "stop-reason.ts"
Cohesion: 0.31
Nodes (7): Counts, planningCheck, planningHold, automationEffectsRefusal(), UnresolvedAutomationWrites, settledRequest(), StopReason

### Community 75 - "sanitize"
Cohesion: 0.07
Nodes (37): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), currentOutbox() (+29 more)

### Community 76 - "project-graphql.ts"
Cohesion: 0.13
Nodes (26): harnessParkedCard(), CARD_STATUS_QUERY, cardFieldValuesFrom(), cardsAtStatus(), cardStatusFrom(), Execute, IncompleteCardStatusRead, projectGraphql() (+18 more)

### Community 77 - "shared.ts"
Cohesion: 0.05
Nodes (57): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), PreferencesRouteContext, fields, PreferencesPatch (+49 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (55): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+47 more)

### Community 79 - "trial-comment.ts"
Cohesion: 0.09
Nodes (48): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, assertSavedTrial() (+40 more)

### Community 80 - ".transaction"
Cohesion: 0.19
Nodes (14): helperTelemetry(), observeHelperGroups(), stopHelperGroups(), stopReview(), dispatchExposure(), prepareExposure(), reconcileStoppingClaims(), releases (+6 more)

### Community 81 - "run.ts"
Cohesion: 0.12
Nodes (28): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, effectEvidenceRef(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, workerEvidenceRef(), INVOCATION_SOURCE_REFS (+20 more)

### Community 82 - "it/context.ts"
Cohesion: 0.13
Nodes (21): replacedReadback(), providerFailure(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+13 more)

### Community 83 - "trial-pr-edit.ts"
Cohesion: 0.14
Nodes (29): bindEditPacket(), editPatchTarget(), editPreState(), describeReads(), SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome (+21 more)

### Community 84 - "brain/brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), reconcileNativeDelivery(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+13 more)

### Community 85 - "statusField"
Cohesion: 0.09
Nodes (54): recheckBasePreflight(), initialManualStart(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane() (+46 more)

### Community 86 - "process.ts"
Cohesion: 0.07
Nodes (62): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+54 more)

### Community 87 - "architecture/audit.ts"
Cohesion: 0.16
Nodes (22): Audit, audit(), browser(), inventory(), sizeLimit, check(), additions(), compare() (+14 more)

### Community 88 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (69): read(), NOTIFY_HELPER, notifyHelperResolution(), BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), readOwnedSessionArtifact() (+61 more)

### Community 89 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+25 more)

### Community 90 - "pr-metadata.ts"
Cohesion: 0.18
Nodes (21): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+13 more)

### Community 91 - "github-delivery.ts"
Cohesion: 0.05
Nodes (73): BasePreflightBoardRetry, exhaustBasePreflight(), writerRestartInstruction(), writerRestartCounts(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), notOwned() (+65 more)

### Community 92 - "writer-admission.ts"
Cohesion: 0.18
Nodes (28): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+20 more)

### Community 93 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 94 - "readBoundedNoFollowSync"
Cohesion: 0.08
Nodes (29): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+21 more)

### Community 95 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+15 more)

### Community 96 - "ref_node_crypto"
Cohesion: 0.11
Nodes (53): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS (+45 more)

### Community 97 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (72): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), markerReceipt(), readMarkerEvidence(), HandoffEvidence, LOCAL_BINDINGS, readCodexRollout(), attributedCliVersions (+64 more)

### Community 98 - "service-health.ts"
Cohesion: 0.10
Nodes (26): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+18 more)

### Community 99 - "follow-up-alerts.ts"
Cohesion: 0.13
Nodes (21): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+13 more)

### Community 100 - "github-readiness.ts"
Cohesion: 0.14
Nodes (24): findingsBlock(), approveMerge(), AdoptionBinding, guardBoardMerge(), finishLeadReview(), merge(), verifyPR(), assertHarnessMayMerge() (+16 more)

### Community 101 - "daily-cto.ts"
Cohesion: 0.05
Nodes (45): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+37 more)

### Community 102 - "cms-handoff/ledger.ts"
Cohesion: 0.14
Nodes (22): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+14 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "handsOff"
Cohesion: 0.05
Nodes (110): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), currentCheckoutOwner(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards() (+102 more)

### Community 105 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (50): harperRequests(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase() (+42 more)

### Community 106 - "route-activation.ts"
Cohesion: 0.07
Nodes (64): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+56 more)

### Community 107 - "Inspector.tsx"
Cohesion: 0.17
Nodes (22): createConversationDrafts(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+14 more)

### Community 108 - "original-writer.ts"
Cohesion: 0.13
Nodes (21): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+13 more)

### Community 109 - "dependency-bots/adopt.ts"
Cohesion: 0.07
Nodes (46): AlertContext, coveredSubjects(), alertIssueBody(), alertMarker(), ensureAlertIssue(), findAlertIssue(), issueTarget(), listOwnIssues() (+38 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "link-draft-issue.ts"
Cohesion: 0.16
Nodes (22): publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication(), ExistingPublicationConflict (+14 more)

### Community 112 - "verify-retirement.ts"
Cohesion: 0.20
Nodes (17): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+9 more)

### Community 113 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.06
Nodes (68): DATA, projectData(), StoreDatabase, controllerEffects(), readControllerPin(), alive(), ControllerMachine, option() (+60 more)

### Community 115 - "ref_zod"
Cohesion: 0.07
Nodes (32): Fetch, NpmPublication, statementSchema, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+24 more)

### Community 116 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 117 - "checkout-ownership.ts"
Cohesion: 0.32
Nodes (13): assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource, recordCheckoutHold(), checkCompetingCheckout(), CheckoutCandidate (+5 more)

### Community 118 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 119 - "delivery-evidence.ts"
Cohesion: 0.20
Nodes (21): followupAction(), activationContext(), bindDeliveryRequest(), currentQASelection(), deliveryEvidence(), directStage(), exactRequestVisit(), hasNativeVisit() (+13 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "Execute"
Cohesion: 0.21
Nodes (7): boundedOutput(), HistoryBudget, coveredIssueReadback(), closure(), comment(), ClassifyInput, Execute

### Community 122 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 123 - "action-facts.ts"
Cohesion: 0.21
Nodes (12): ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+4 more)

### Community 124 - "Store"
Cohesion: 0.04
Nodes (58): ConversationRetry, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+50 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "return-to-pickup.ts"
Cohesion: 0.17
Nodes (19): commentAuthor(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+11 more)

### Community 127 - "OfficeProject"
Cohesion: 0.09
Nodes (40): IntakeView, githubPRDescription(), az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+32 more)

### Community 128 - "board-preflight.ts"
Cohesion: 0.14
Nodes (41): hasOrdinaryLaneWrite(), laneEffectKey(), blockEffects(), BlockReadPhase, blockedBoardHistory(), blockedOwnerRefusal(), proveBlockedBoard(), boardAttemptId() (+33 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "automation-merge.ts"
Cohesion: 0.19
Nodes (26): majorBranch(), majorTurn(), assertAutomationEffects(), observeAutomationMerge(), routeAutomationMerge(), majorCandidate(), majorOwner(), needsMajorReview() (+18 more)

### Community 131 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 132 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 133 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 134 - "recoverMergeCI"
Cohesion: 0.23
Nodes (11): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt(), WorkflowLogAssignment (+3 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+9 more)

### Community 136 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 138 - "module-facts.ts"
Cohesion: 0.27
Nodes (9): browser, contractGlobals(), Dependency, dependencyOf(), definitions(), moduleFacts(), visit(), literal() (+1 more)

### Community 139 - "readBoundedBytesNoFollowSync"
Cohesion: 0.14
Nodes (23): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+15 more)

### Community 140 - "requests.ts"
Cohesion: 0.04
Nodes (70): rememberProviderRecoverySuccess(), recoverCTOInput(), admitPublisherRecovery(), CloseoutSupervisionProofRef, Envelope, hash, head, identity (+62 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.10
Nodes (32): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+24 more)

### Community 142 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (55): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), cmsHandoffCommand() (+47 more)

### Community 143 - "offices.ts"
Cohesion: 0.07
Nodes (20): resumablePilots(), reconcileConversation(), connectInitiative(), attemptedFiling(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror(), proposeOfficeLessons() (+12 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "incidents.ts"
Cohesion: 0.04
Nodes (70): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+62 more)

### Community 147 - "ref_node_path"
Cohesion: 0.03
Nodes (242): removeAdoptedClone(), closeoutReceipt(), majorSeal(), Step, correctionSource(), Entry, assertCoreCloseoutCoverage(), Assessment (+234 more)

### Community 148 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+32 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 151 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), APPROVED_REFUSAL (+47 more)

### Community 152 - "follow-up-tools.ts"
Cohesion: 0.09
Nodes (36): cardSchema, commentSchema, followUpReceipt(), FollowUpReceipt, followUpWrite(), FollowUpWrite, id, providerId (+28 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "change-scope.ts"
Cohesion: 0.09
Nodes (39): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+31 more)

### Community 155 - "validation-recheck.ts"
Cohesion: 0.17
Nodes (25): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+17 more)

### Community 156 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), ObservedPR, readOpenPRs(), commitOf() (+39 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 160 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.11
Nodes (24): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline(), exitFailure() (+16 more)

### Community 163 - "inspect.ts"
Cohesion: 0.18
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 165 - "linked-pr.ts"
Cohesion: 0.40
Nodes (7): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), RecoveryReadBinding, withRecoveryReadList()

### Community 166 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 167 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): Attempt, commit, date, files, id, pull, ref, refresh (+3 more)

### Community 168 - "deploy.ts"
Cohesion: 0.08
Nodes (54): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+46 more)

### Community 169 - "Engine"
Cohesion: 0.06
Nodes (21): defaultPickupStatus(), maintenanceVerifiedDraft(), returnDraftToPromotion(), ResumeProject, closingPull(), assignProducedIssue(), Result, unrelatedStoppedNightly() (+13 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), recordLink(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+8 more)

### Community 172 - "MaintenanceRun"
Cohesion: 0.09
Nodes (51): ProducedIssue, captureFollowUpFailure(), missingFollowUpReport(), originalFollowUp(), check(), requireEvidence(), stoppedFollowUpWithoutReport(), readFollowUpOperations() (+43 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.10
Nodes (36): recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+28 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.16
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+11 more)

### Community 175 - "readArtifact"
Cohesion: 0.07
Nodes (58): actionInputs(), ActionInputs, extract(), changedAction(), pins(), artifactInstructions, artifactTransport, Candidate (+50 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 177 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 178 - "observeAutomaticReturn"
Cohesion: 1.00
Nodes (4): observeAutomaticReturn(), recheck(), recordMove(), stopOnMove()

### Community 180 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (34): assertConversationReadback(), consultDeliveryTeam(), Result, validateDiscussionHelp(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs() (+26 more)

### Community 181 - "TicketJob"
Cohesion: 0.03
Nodes (154): currentBoundWorker(), readBoundRecovery(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+146 more)

### Community 183 - "DailyCTO.tsx"
Cohesion: 0.15
Nodes (17): TeamView, officeDate(), Briefing(), ReviewTable(), Thread(), useTeam(), evidenceText(), field() (+9 more)

### Community 184 - "scan.ts"
Cohesion: 0.06
Nodes (80): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+72 more)

### Community 185 - "observe-prs.ts"
Cohesion: 0.05
Nodes (99): queueMergeNotice(), resumeProviderReviews(), observeFailedMergeChecks(), observe(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus() (+91 more)

### Community 186 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 187 - "observed.ts"
Cohesion: 0.05
Nodes (88): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+80 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (42): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+34 more)

### Community 190 - "proof-comment.ts"
Cohesion: 0.22
Nodes (19): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+11 more)

### Community 191 - "reconcile-ci-diagnosis.ts"
Cohesion: 0.13
Nodes (32): verifyMergeActions(), assertNoCIAuditConflict(), Audit, AuditResult, completedCIAuditReaders(), decision(), Observation, retainCIAudits() (+24 more)

### Community 193 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 196 - "lessons-view.ts"
Cohesion: 0.24
Nodes (14): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Group, summarize(), LessonsView, lessonsView(), newest() (+6 more)

### Community 197 - "useLiveTiming.ts"
Cohesion: 0.16
Nodes (18): args, build, buildDisplay, confirmed, LiveAnchor, AzureBuild, lastWall, sample() (+10 more)

### Community 198 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "work.ts"
Cohesion: 0.07
Nodes (42): deliveryRetryDecisions(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), writerRestartCandidate(), WriterEvidence, writerRecoveryView() (+34 more)

### Community 202 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 203 - "project-holds.ts"
Cohesion: 0.08
Nodes (31): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), publisherReviewEvidence() (+23 more)

### Community 204 - "telemetry/report.ts"
Cohesion: 0.11
Nodes (27): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, TelemetryRow (+19 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (58): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+50 more)

### Community 208 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 210 - "verified-ci-retry.ts"
Cohesion: 0.14
Nodes (21): graphifyPath, shaPattern, assertQualitySourceBound(), Binding, entry, inventory, qualityBytes(), qualityScriptEvidence() (+13 more)

### Community 211 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (85): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+77 more)

### Community 212 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 219 - "publisher/checkout.ts"
Cohesion: 0.50
Nodes (7): readCandidate(), Candidate, invalid(), owned(), publisherCheckout(), registration(), Repo

### Community 222 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 239 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 243 - "ref_node_child_process"
Cohesion: 0.13
Nodes (11): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+3 more)

### Community 247 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 250 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.emit`, `digest`, `knowledge.ts`, `write-boundary.ts`, `.activeClaims`, `run-retrospective.ts`, `resume-arrivals.ts`, `provider-observation.ts`, `decide-review.ts`, `security.ts`, `assertDeliveryMayMutate`, `vendor-readback-action.ts`, `promotion-pr.ts`, `activeEffectId`, `enrollment-gate.ts`, `incidents/routes.ts`, `.getEffect`, `Ticket`, `redactEvidence`, `.save`, `EffectIntent`, `effect.ts`, `resume-arrivals.ts`, `repair-redo-link.ts`, `ref_node_util`, `ref_node_sqlite`, `checkedProjectKey`, `marker-correction.ts`, `investigations/ledger.ts`, `assignment-prompt.ts`, `CommandFailure`, `scheduled-captures.ts`, `original-git.ts`, `supplemental-assignment.ts`, `admit-improvement.ts`, `outbox.ts`, `JiraIssuePublisher`, `agents.ts`, `store/effects.ts`, `delivery-task.ts`, `jira-stage.ts`, `cms-handoff/capture.ts`, `classify-marked-commits.ts`, `record-push.ts`, `bot-redo/reconcile.ts`, `owner-merged-stopped.ts`, `ticket-stage-runner.ts`, `command`, `release-marker-stop.ts`, `reconcileGitHubWrite`, `time-scope.ts`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `authorization.ts`, `observe-reservations.ts`, `stop-reason.ts`, `sanitize`, `project-graphql.ts`, `shared.ts`, `scheduled-work.ts`, `trial-comment.ts`, `.transaction`, `run.ts`, `it/context.ts`, `trial-pr-edit.ts`, `brain/brain-maintenance.ts`, `statusField`, `process.ts`, `owned-artifact.ts`, `read-only-stop.ts`, `pr-metadata.ts`, `github-delivery.ts`, `writer-admission.ts`, `readBoundedNoFollowSync`, `identity-runtime.ts`, `ref_node_crypto`, `worker-runtime.ts`, `github-readiness.ts`, `daily-cto.ts`, `cms-handoff/ledger.ts`, `state-parts.ts`, `handsOff`, `failed-native-archive.ts`, `route-activation.ts`, `original-writer.ts`, `dependency-bots/adopt.ts`, `link-draft-issue.ts`, `verify-retirement.ts`, `deploy-command.ts`, `ref_zod`, `checkout-ownership.ts`, `delivery-evidence.ts`, `Execute`, `action-facts.ts`, `observe-github-merges.ts`, `return-to-pickup.ts`, `OfficeProject`, `board-preflight.ts`, `automation-merge.ts`, `original-evidence.ts`, `dependabot-tracker-timeline.ts`, `requests.ts`, `session-bridge.ts`, `maintenance/maintenance.ts`, `offices.ts`, `cost-ledger.ts`, `incidents.ts`, `ref_node_path`, `blocker-followups.ts`, `validation-recheck.ts`, `poll-timings.ts`, `pr-observation-graphql.ts`, `source-comparison-packet.ts`, `inspect.ts`, `deploy.ts`, `Engine`, `QuestionNotifications`, `MaintenanceRun`, `remove-candidate.ts`, `source-review-boundary.ts`, `readArtifact`, `it-request.ts`, `team-conversation-pump.ts`, `TicketJob`, `observe-prs.ts`, `observed.ts`, `proof-comment.ts`, `reconcile-ci-diagnosis.ts`, `work.ts`, `delivery-scratch.ts`, `telemetry/report.ts`, `covered-alert/observe.ts`, `accessibility-sources.ts`, `ticket-evidence.ts`, `push-credentials.ts`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `.emit` be split into smaller, more focused modules?**
  _Cohesion score 0.043703085904920766 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `board-preflight.ts`, `automation-merge.ts`, `original-evidence.ts`, `recoverMergeCI`, `.activeClaims`, `release-marker-policy.ts`, `decide-review.ts`, `requests.ts`, `assertDeliveryMayMutate`, `maintenance/maintenance.ts`, `vendor-readback-action.ts`, `activeEffectId`, `ref_node_path`, `follow-up-tools.ts`, `validation-recheck.ts`, `effect.ts`, `resume-arrivals.ts`, `ref_node_util`, `checkedProjectKey`, `marker-correction.ts`, `investigations/ledger.ts`, `CommandFailure`, `MaintenanceRun`, `remove-candidate.ts`, `supplemental-assignment.ts`, `outbox.ts`, `TicketJob`, `observe-prs.ts`, `observed.ts`, `record-push.ts`, `workflow-audit/audit.ts`, `reconcile-ci-diagnosis.ts`, `authorization.ts`, `sanitize`, `project-graphql.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `trial-comment.ts`, `trial-pr-edit.ts`, `accessibility-sources.ts`, `pr-metadata.ts`, `github-delivery.ts`, `publisher/checkout.ts`, `worker-runtime.ts`, `follow-up-alerts.ts`, `cms-handoff/ledger.ts`, `failed-native-archive.ts`, `original-writer.ts`, `verify-retirement.ts`, `delivery-evidence.ts`, `Store`, `return-to-pickup.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.051349414855505135 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `.emit`, `digest`, `index.tsx`, `run-retrospective.ts`, `resume-arrivals.ts`, `decide-review.ts`, `metered-runner.ts`, `assertDeliveryMayMutate`, `vendor-readback-action.ts`, `Outbox.tsx`, `activeEffectId`, `enrollment-gate.ts`, `effect.ts`, `resume-arrivals.ts`, `repair-redo-link.ts`, `ref_node_util`, `marker-correction.ts`, `CommandFailure`, `stopped-record.ts`, `original-git.ts`, `supplemental-assignment.ts`, `outbox.ts`, `agents.ts`, `store/effects.ts`, `delivery-task.ts`, `record-push.ts`, `bot-redo/reconcile.ts`, `owner-merged-stopped.ts`, `ticket-stage-runner.ts`, `release-marker-stop.ts`, `reconcileGitHubWrite`, `coordination.ts`, `scheduler.ts`, `delivery-retry.ts`, `authorization.ts`, `observe-reservations.ts`, `stop-reason.ts`, `project-graphql.ts`, `shared.ts`, `scheduled-work.ts`, `it/context.ts`, `statusField`, `github-delivery.ts`, `writer-admission.ts`, `worker-runtime.ts`, `github-readiness.ts`, `handsOff`, `failed-native-archive.ts`, `original-writer.ts`, `dependency-bots/adopt.ts`, `link-draft-issue.ts`, `verify-retirement.ts`, `checkout-ownership.ts`, `delivery-evidence.ts`, `Store`, `observe-github-merges.ts`, `return-to-pickup.ts`, `board-preflight.ts`, `automation-merge.ts`, `original-evidence.ts`, `requests.ts`, `ref_node_path`, `validation-recheck.ts`, `inspect.ts`, `linked-pr.ts`, `Engine`, `remove-candidate.ts`, `readArtifact`, `team-conversation-pump.ts`, `scan.ts`, `observe-prs.ts`, `proof-comment.ts`, `reconcile-ci-diagnosis.ts`, `work.ts`, `delivery-scratch.ts`, `project-holds.ts`, `covered-alert/observe.ts`, `verified-ci-retry.ts`, `publisher/checkout.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.06859806859806859 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04943166798836902 - nodes in this community are weakly interconnected._