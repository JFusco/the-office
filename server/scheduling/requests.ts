import { checkHistoricalFollowUp, historicalReader } from '../maintenance/historical-follow-up';
import { recheckMarker } from '../delivery/recovery/marker/recheck';
import { assertSupervisedWriter } from './saved-writer';
import { recoverCompletedQuota } from '../delivery/attempts/quota/recover-completed';
import { resumeStaleBaseUpdate, savedStaleBaseWriter } from '../delivery/recovery/stale-base-update';
import { hasWikiContinuation } from '../delivery/recovery/wiki-base/verify';
import { readObservation, type ReadAttempt } from './read-observation';
import { rememberProviderRecoverySuccess } from '../conversations/provider-refresh';
import { reconcileQACase } from '../delivery/recovery/qa-case/reconcile';
import { currentAssignment } from '../workers/assignment-context';
import { completedReviewCitation } from '../delivery/recovery/review-citation/reconcile';
import { completedTechnicalReviewRecovery } from '../delivery/recovery/technical-review/reconcile';
import { reconcileDiagnosis } from '../delivery/recovery/repair-diagnosis/reconcile-diagnosis';
import { retireIncompleteHistory } from '../operations/retire-history';
import { stopReason } from '../delivery/pipeline/stop-reason';
import { admitImprovement } from '../knowledge/admit-improvement';
import { blockedBoardId } from '../delivery/recovery/board-block-history';
import { reconcileBoardPreflight } from '../delivery/recovery/board-preflight';
import {hasSavedPrerequisiteResult,handoffSavedPrerequisites} from '../delivery/recovery/implementation/saved-prerequisite-handoff';
import { reconcileDraftHandoff } from '../delivery/recovery/preparation/reconcile-draft-handoff';
import {publishedDraftConflictCandidate,reconcilePublishedDraftConflict} from '../delivery/recovery/preparation/published-draft-conflict';
import {completedConflictDraftCandidate,reconcileCompletedConflictDraft} from '../delivery/recovery/preparation/post-conflict-preparation';
import {reconcileActivation} from '../delivery/recovery/implementation/activation-recovery';
import {reconcileScopeRepairReadback} from '../delivery/recovery/scope-repair/scope-repair-readback';
import {reconcileOriginalCloseout} from '../delivery/recovery/closeout/closeout-recovery';
import {cleanupMergedCandidate,resumeCloseoutCleanup} from '../delivery/recovery/closeout/merged-candidate-cleanup';
import {postConflictReadbackCandidate,preparationReadbackCandidate,reconcilePreparationReadback} from '../delivery/recovery/preparation/preparation-readback';
import { reconcileValidation } from '../delivery/recovery/validation/validation-readback';
import { correctRecoveryClassification } from '../time/time-classification';
import { applyTimeScope } from '../time/time-scope';
import { reconcileCost, type CostDecision } from '../telemetry/reconcile-cost';
import { closeNativeRefresh } from '../maintenance/brain/brain-refresh-closeout';
import { recoverDiscovery } from '../delivery/recovery/implementation/discovery-recovery';
import { recoverImplementation } from '../delivery/recovery/implementation/implementation-recovery';
import { observePrerequisites } from '../delivery/pipeline/dependencies';
import { jobMayRun } from '../triage/work-authority';
import { azureInventoryMatchesProject, githubInventoryMatchesProject, type HarnessRequest } from '../../src/shared';
import type { Store } from '../store/store';
import type { Engine } from './engine';
import type { Coordinator } from './coordination';
import { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import { fileLessonIssue } from '../knowledge/file-lesson-issue';
import { readyPendingLessonIssues } from '../knowledge/lesson-issue-ready';
import { graduateLessons } from '../knowledge/lesson-exits';
import { command } from '../workers/process';
import { runStoppedCardRequest } from '../delivery/stopped-card/reconcile';
import { reconcilePRMetadata } from '../delivery/recovery/pr-metadata-recovery';
import { requireBoundCheckpointRun } from '../incidents/repair/bound-checkpoint-run';
import { currentGitHubSource, withGitHubSource } from '../github/call-scope';
import { quotaLow, type QuotaHold } from '../github/quota-governor';
import { itRecoveryRequest } from '../it/recovery-request';
import { ReleaseMarkerRefusal } from '../delivery/publication/release-marker-stop';

export { deterministicActions, enqueueCloseoutReconciliation, enqueueRequest } from './enqueue-request';

export async function executeRequest(store: Store, engine: Engine, coordinator: Coordinator, request: HarnessRequest, checkIT?: () => Promise<void>): Promise<void> {
    // A request IT saved as its recovery is IT's work, whatever it calls (server/github/call-scope.ts).
    // Otherwise a cost reconciliation no scope owns is counted as cost.
    const pin = itRecoveryRequest(store.state, request.id), current = currentGitHubSource();
    const source = pin ? 'it' : current === 'other' && request.action === 'reconcile-cost' ? 'cost' : current;
    return withGitHubSource(source, () => runRequest(store, engine, coordinator, request, checkIT), { project: store.project.id, pin });
}
async function runRequest(store: Store, engine: Engine, coordinator: Coordinator, request: HarnessRequest, checkIT?: () => Promise<void>): Promise<void> {
    if (request.status !== 'queued')
        return;
    const attempt: ReadAttempt | undefined = request.action === 'refresh' ? { requestId: request.id } :
        request.action === 'poll' ? {} : undefined;
    const prior = attempt && (request.action === 'poll' ? store.state.coordination?.listener?.lastCheckedAt :
        store.project.provider === 'github' ?
            (githubInventoryMatchesProject({ github: store.state.github, project: store.project }) ? store.state.github?.observedAt : undefined) :
            (azureInventoryMatchesProject({ azure: store.state.azure, project: store.project }) ? store.state.azure.observedAt : undefined));
    if (attempt) delete request.observation;
    request.status = 'working';
    delete request.stop;
    store.save();
    // A GitHub quota hold that deferred a refresh or a poll's background reads; recorded on the request, never as an error.
    let deferred: QuotaHold | undefined;
    try {
        const delivery = new GitHubDelivery(store, engine, coordinator?.execute, coordinator?.sessionBridge);
        assertSupervisedWriter(store, request);
        switch (request.action) {
            case 'retire-incomplete-history':
                await retireIncompleteHistory(store, request, undefined, coordinator?.execute, ticket =>
                    coordinator?.sessionBridge?.forProject(store, ticket, request.id));
                break;
            // The delivery's session bridge supplies checkout ownership under the job ID.
            // These callbacks keep the board continuation bound to the request.
            case 'reconcile-stopped-card': await runStoppedCardRequest(delivery, request, async () => {
                await coordinator.sessionBridge?.refresh();
                return coordinator.sessionBridge?.forProject(store, request.key, request.id);
            }, () => coordinator.sessionBridge?.forProject(store, request.key, request.id)); break;
            case 'reconcile-pr-metadata': await reconcilePRMetadata(delivery, request); break;
            case 'reconcile-activation': await reconcileActivation(delivery,request.key,request.head); break;
            case 'correct-recovery-time': correctRecoveryClassification(store, request); break;
            case 'apply-time-scope': applyTimeScope(store, request); break;
            case 'admit-improvement': await admitImprovement(store, request.head); break;
            case 'file-lesson-issue': await fileLessonIssue(store, command, request.head, request.lessonRevision, undefined, { repository: request.lessonRepository, coverageId: request.lessonCoverageId, readBackOnly: request.lessonReadBackOnly }); break;
            case 'check-lesson-issues':
                await readyPendingLessonIssues(store, command);
                if (store.state.knowledge?.enabled) await graduateLessons(store, command);
                break;
            case 'reconcile-native-delivery':
                await delivery.reconcileNativeDelivery(request.key);
                break;
            case 'reconcile-native-checkpoint':
                requireBoundCheckpointRun(store.state, request);
                await coordinator.readBackCheckpoint(request.key);
                break;
            case 'reconcile-native-refresh':
                await closeNativeRefresh(store, engine, request.key, request.head, request.id);
                break;
            case 'resume-discovery':
            case 'reconcile-implementation':
            case 'reconcile-validation': {
                const ownership = async () => {
                    await coordinator.sessionBridge?.refresh();
                    const value = coordinator.sessionBridge?.forProject(store, request.key, request.id);
                    if (!value) throw new Error('Implementation ownership inventory is unavailable');
                    return value;
                };
                if (request.action === 'resume-discovery') await recoverDiscovery(delivery, request, ownership as any);
                else if (request.action === 'reconcile-validation' && request.qaCaseSelection) return await reconcileQACase(delivery,request);
                else if (request.action === 'reconcile-validation') await reconcileValidation(delivery, request.key, request.head, ownership as any, request.id);
                else {
                    const saved=delivery.jobs.find(j=>j.key===request.key&&j.status!=='cancelled');
                    if (request.markerReview) return await recheckMarker(delivery, request);
                    if (await recoverCompletedQuota(delivery, request)) break;
                    if (request.supervisedWriter) throw Error('Supervised implementation proof unavailable');
                    if(saved&&hasSavedPrerequisiteResult(store,saved,request.head))await handoffSavedPrerequisites(delivery,saved,request.head,ownership as any,request.id);
                    else await recoverImplementation(delivery, request.key, request.head, ownership as any);
                }
                break;
            }
            case 'refresh': {
                const binding = request.providerRefresh, project = store.project;
                if (!binding || binding.project === project.id && binding.provider === project.provider && binding.repository === project.repository)
                    deferred = await engine.observe(attempt);
                break;
            }
            case 'observe-dependencies':
                await withGitHubSource('dependency-refresh', () => observePrerequisites(
                    // Under runtime-only triage a dormant job's prerequisite is not read (jobMayRun allows every job otherwise).
                    [...coordinator.state.listener.reviews.flatMap(review => review.prerequisites || []), ...(coordinator.state.jobs || []).filter(job => jobMayRun(coordinator.state, job)).flatMap(job => job.prerequisites || [])],
                    coordinator.dependencyStores(),
                ));
                break;
            case 'poll':
                deferred = await coordinator.poll(undefined, coordinator.pollTimings?.begin(request, currentAssignment()?.claim), attempt);
                break;
            case 'check-it':
                await checkIT?.();
                break;
            case 'reconcile-time':
                // A request persisted before retirement may finish without dispatch.
                break;
            case 'reconcile-cost':
                await reconcileCost(store, request.key, request.head as CostDecision);
                break;
            case 'retry-checkpoint':
                await coordinator.retryCheckpoint(request.key);
                break;
            case 'reconcile-maintenance':
                if (request.head === historicalReader) await checkHistoricalFollowUp(store, request.key, delivery.execute);
                else await engine.reconcileMaintenance(request.key);
                break;
            case 'defer-non-ready':
                await coordinator.deferNonReady(request.key);
                break;
            case 'reconcile-scope-repair':
                await reconcileScopeRepairReadback(delivery,request.key,request.head,async()=>{
                    await coordinator.sessionBridge?.refresh();
                    const ownership=coordinator.sessionBridge?.forProject(store,request.key,request.id);
                    if(!ownership)throw new Error('Scope repair ownership inventory is unavailable');
                    return ownership as any;
                },request.id);
                break;
            case 'reconcile-preparation': {
                const job=delivery.jobs.find(job=>job.key===request.key&&job.status!=='cancelled');
                if(request.head || job && (publishedDraftConflictCandidate(store,job)||completedConflictDraftCandidate(store,job)||postConflictReadbackCandidate(store,job)||preparationReadbackCandidate(store,job))){
                    const ownership=async()=>{
                        await coordinator.sessionBridge?.refresh();
                        const value=coordinator.sessionBridge?.forProject(store,request.key,request.id);
                        if(!value)throw new Error('Preparation ownership inventory is unavailable');
                        return value;
                    };
                    // Native-checkpoint recovery requires a new exact-original intent; legacy empty-head recovery stays unchanged.
                    if(!request.head)throw new Error('An exact original preparation worker intent is required');
                    if (job?.stage === 'draft' && request.head === job.stoppedCard?.id) await reconcileDraftHandoff(delivery, job, request, ownership);
                    else if(job?.stage==='draft'&&publishedDraftConflictCandidate(store,job))await reconcilePublishedDraftConflict(delivery,job,request.head,request.id,ownership as any);
                    else if(job?.stage==='draft')await reconcileCompletedConflictDraft(delivery,request.key,request.head,ownership as any,request.id);
                    else await reconcilePreparationReadback(delivery,request.key,request.head,ownership as any,request.id);
                }else await delivery.reconcilePreparation(request.key);
                break;
            }
            case 'approve-merge':
                await delivery.approveMerge(request.key, request.head);
                break;
            case 'reconcile-review':
                if (!await reconcileDiagnosis(delivery, request)) await delivery.reconcileReview(request.key,request.head);
                break;
            case 'repair-pr-conflicts': {
                const job = delivery.jobs.find(job => job.key === request.key && job.status !== 'cancelled');
                if (request.head && job?.head !== request.head) throw new Error('Conflict repair requested head changed');
                await delivery.queueConflictRepair(request.key);
                break;
            }
            case 'reconcile-base-update': {
                const ownership = async (refresh = true) => {
                    if (refresh) await coordinator.sessionBridge?.refresh();
                    const owner = coordinator.sessionBridge?.forProject(store, request.key, request.id);
                    if (!owner) throw new Error('Base-update ownership inventory is unavailable');
                    return owner;
                };
                const original = delivery.jobs.find(job => job.key === request.key && job.status !== 'cancelled');
                if (original && blockedBoardId(original) && request.boardPreflightId !== blockedBoardId(original))
                    throw new Error('The original board recovery cannot authorize this later stop');
                if (request.publisherBase) {
                    const { resumePublisher } = await import('../delivery/recovery/publisher/request');
                    await resumePublisher(delivery, request);
                    break;
                }
                if (original?.baseRefreshResume?.publisherDecision) throw Error('The original approved publisher writer is required');
                if (request.wikiBase) {
                    if (!original || request.boardPreflightId || request.supervisedWriter || request.repairResume)
                        throw Error('The original operator wiki recovery is required');
                    await resumeStaleBaseUpdate(delivery,request,original);
                    break;
                }
                if (delivery.jobs.some(job => job.key === request.key && job.status !== 'cancelled' && hasWikiContinuation(store,job)))
                    throw Error('The approved wiki merge must pass its original result acceptance before reconciliation');
                const recovered = !request.boardPreflightId && await recoverCompletedQuota(delivery, request);
                if (request.boardPreflightId) await reconcileBoardPreflight(delivery, request, ownership,
                    () => coordinator.sessionBridge?.forProject(store, request.key, request.id));
                else if (original && savedStaleBaseWriter(store, original)?.worker.id === request.head) {
                    if (!await resumeStaleBaseUpdate(delivery, request, original)) await delivery.reconcileBaseUpdate(request.key);
                }
                else if (request.supervisedWriter && !recovered) throw Error('Supervised base update proof unavailable');
                else if (!await reconcileBoardPreflight(delivery,request,ownership)) await delivery.reconcileBaseUpdate(request.key);
                break;
            }
            case 'cleanup-merged-candidate':
            case 'reconcile-closeout': {
                const ownership=async()=>{await coordinator.sessionBridge?.refresh();const value=coordinator.sessionBridge?.forProject(store,request.key,request.id);if(!value)throw new Error('Closeout ownership inventory unavailable');return value as any;};
                if(request.action==='cleanup-merged-candidate')await cleanupMergedCandidate(delivery,request,ownership);
                else if(request.head){if(delivery.jobs.some(j=>j.key===request.key&&j.closeoutRecovery?.status==='cleanup-pending'))await resumeCloseoutCleanup(delivery,request,ownership);else await reconcileOriginalCloseout(delivery,request.key,request.head,ownership,request.id);}
                else await delivery.reconcileCloseout(request.key);
                break;
            }
            case 'reconcile-pr-link':
                await delivery.reconcileWrongLink(request.key);
                break;
            default: throw new Error('Operation has no registered handler');
        }
        const completedReviewRecovery = request.action === 'reconcile-review' && request.head &&
            (completedTechnicalReviewRecovery(store, request.key, request.head) === request ||
                completedReviewCitation(store, request.key, request.head) === request);
        if (!completedReviewRecovery && (request.action !== 'reconcile-base-update' || request.status === 'working')) {
            request.status = 'completed';
            request.detail = request.action === 'reconcile-time' ? 'External time logging retired. No provider action taken.' : deferred ? quotaLow(deferred) : 'Harness operation finished; provider and work records contain the verified disposition.';
        }
    }
    catch (error) {
        request = store.state.coordination!.requests?.find(current => current.id === request.id) || request;
        // A release-marker refusal waits on a person whether or not the Office is paused, as its job does.
        request.status = store.state.paused && !(error instanceof ReleaseMarkerRefusal) ? 'interrupted' : 'blocked';
        request.detail = String(error);
        request.stop = stopReason(error, store.state.paused, store.clock.now());
    }
    if (attempt) {
        if (request.providerRefresh && deferred) request.providerRefresh.quotaUntil = deferred.until;
        request.observation = readObservation(request, store.project.id, currentAssignment()?.claim, store.activeClaims(), prior ?? '', attempt, !!deferred);
        if (request.action === 'refresh') rememberProviderRecoverySuccess(store.state, store.project, store.clock.now());
        if (request.status === 'completed' && !deferred)
            request.detail = (request.action === 'poll' ? 'Assignment read' : 'Provider read') + ' outcome is ' + request.observation.outcome + '. Independent work needs its own evidence.';
    }
    store.emit('operation-finished', request.detail, undefined, request.key);
}
