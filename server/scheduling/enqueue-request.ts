import { isDeepStrictEqual } from 'node:util';
import type { HarnessRequest } from '../../src/shared';
import type { Store } from '../store/store';
import { recordAdmission } from '../store/admission-journal';
import { completedReviewCitation } from '../delivery/recovery/review-citation/reconcile';
import { completedTechnicalReviewRecovery } from '../delivery/recovery/technical-review/reconcile';
import { blockedBoardId } from '../delivery/recovery/board-block-history';
import { boardPreflightCandidate } from '../delivery/recovery/board-preflight';
import { CloseoutSupervisionProofRef, readCloseoutSupervisionProof } from '../delivery/recovery/closeout/closeout-supervision-proof';
import { bindDeliveryRequest } from './delivery-evidence';

const actions = new Set(['admit-improvement', 'apply-time-scope', 'reconcile-activation', 'repair-pr-conflicts', 'reconcile-scope-repair', 'cleanup-merged-candidate', 'reconcile-validation', 'resume-discovery', 'correct-recovery-time', 'reconcile-implementation', 'refresh', 'poll', 'observe-dependencies', 'check-it', 'reconcile-cost', 'retry-checkpoint', 'reconcile-maintenance', 'reconcile-preparation', 'approve-merge', 'reconcile-review', 'reconcile-base-update', 'reconcile-closeout', 'reconcile-pr-link', 'defer-non-ready', 'reconcile-native-refresh', 'reconcile-native-delivery', 'reconcile-native-checkpoint', 'check-lesson-issues', 'file-lesson-issue']);
export const deterministicActions = new Set([ 'retire-incomplete-history', 'admit-improvement', 'apply-time-scope', 'correct-recovery-time', 'refresh', 'poll', 'observe-dependencies', 'reconcile-time', 'reconcile-cost', 'check-lesson-issues', 'file-lesson-issue']);
export function enqueueRequest(store: Store, action: string, key = '', head = '', lane: HarnessRequest['lane'] = 'delivery', admittedAssignees?: string[], expectedBoardId?: string, lessonRevision?: number, lessonCoverageId?: string, lessonReadBackOnly?: boolean): HarnessRequest {
    if (!actions.has(action))
        throw new Error('Unknown harness operation');
    if (deterministicActions.has(action))
        lane = 'operations';
    const recoveredReview = action === 'reconcile-review' && head &&
        (completedTechnicalReviewRecovery(store, key, head) || completedReviewCitation(store, key, head));
    if (recoveredReview) return recoveredReview;
    const requests = store.state.coordination!.requests ??= [];
    const job = action === 'reconcile-base-update' && /^[a-f0-9]{40}$/.test(head)
        ? store.state.coordination?.jobs?.find(candidate => candidate.key === key && candidate.head === head && candidate.status !== 'cancelled') : undefined;
    const episode = job && blockedBoardId(job);
    if (episode) {
        const saved = requests.find(r => r.boardPreflightId === episode && r.action === action && r.key === key && r.head === head);
        if (saved) return saved;
        if (!expectedBoardId || expectedBoardId !== episode) throw new Error('Morgan must bind the exact stopped-board episode');
    }
    const board = job && (episode || job.boardUpdates?.some(update => update.status !== 'verified')) ? boardPreflightCandidate(store, job) : undefined;
    if (expectedBoardId && board?.id !== expectedBoardId) throw new Error('The original board-preflight admission changed');
    const pendingCleanup = store.state.coordination?.jobs?.some(job => job.key === key && job.closeoutRecovery?.status === 'cleanup-pending');
    const completedDiagnosis = action === 'reconcile-review' && !!head && store.state.coordination?.jobs?.some(job => job.key === key && job.diagnosisReadback?.original === head && job.diagnosisReadback.verdict === 'confirmed');
    const completedIsDuplicate = completedDiagnosis || action === 'reconcile-implementation' && !!head && !!store.state.coordination?.jobs?.some(job=>job.key===key&&job.savedPrerequisiteHandoff?.originalWorkId===head) || action === 'reconcile-activation' || action === 'reconcile-validation' || !!head && (['reconcile-preparation','reconcile-scope-repair'].includes(action) || action === 'reconcile-closeout' && !pendingCleanup);
    const lessonRepository = action === 'file-lesson-issue' ? store.project.repository : undefined;
    const providerRefresh = action === 'refresh' ?
        { project: store.project.id, provider: store.project.provider, repository: store.project.repository } : undefined;
    const old = requests.find(request => request.action === action && request.key === key && request.head === head &&
        (!providerRefresh || !request.providerRefresh || request.providerRefresh.project === providerRefresh.project &&
            request.providerRefresh.provider === providerRefresh.provider && request.providerRefresh.repository === providerRefresh.repository) &&
        (action !== 'file-lesson-issue' || request.lessonRevision === lessonRevision && request.lessonRepository === lessonRepository && request.lessonCoverageId === lessonCoverageId && request.lessonReadBackOnly === lessonReadBackOnly) &&
        request.boardPreflightId === board?.id && (['queued', 'working'].includes(request.status) || completedIsDuplicate && request.status === 'completed'));
    if (old)
        return old;
    const request: HarnessRequest = { id: crypto.randomUUID(), action, key, head, lane,
        ...(providerRefresh && { providerRefresh }),
        ...(action === 'file-lesson-issue' ? { lessonRevision, lessonRepository, lessonCoverageId, lessonReadBackOnly } : {}),
        ...(board ? { boardPreflightId: board.id } : {}),
        ...(action === 'reconcile-native-refresh' && admittedAssignees ? { admittedAssignees: [...admittedAssignees] } : {}), requestedAt: store.clock.now().toISOString(), status: 'queued', detail: 'Waiting for scheduler ownership.' };
    // One transaction: the request, its admission row and the event commit together (emit already opened one).
    return store.transaction(() => {
        if (episode) {
            const admitted = requests.find(r => r.boardPreflightId === episode);
            if (admitted) return admitted;
            if (!job || boardPreflightCandidate(store, job)?.id !== expectedBoardId) throw new Error('The stopped-board episode changed before admission');
        }
        requests.push(request);
        bindDeliveryRequest(store, request);
        recordAdmission(store.db, 'request', request.id, request.requestedAt);
        store.emit('operation-queued', `${action} queued for the harness.`, undefined, key);
        return request;
    });
}
/** A deliberately supplied historical proof belongs to this new exact-original read intent only. */
export function enqueueCloseoutReconciliation(store:Store,key:string,head:string,input?:unknown){
 const descriptor=input===undefined?undefined:CloseoutSupervisionProofRef.parse(input),pendingCleanup=store.state.coordination?.jobs?.some(j=>j.key===key&&j.closeoutRecovery?.status==='cleanup-pending');
 const old=store.state.coordination?.requests?.find(r=>r.action==='reconcile-closeout'&&r.key===key&&r.head===head&&(['queued','working'].includes(r.status)||!!head&&!pendingCleanup&&r.status==='completed'));
 if(old){if(!isDeepStrictEqual(old.closeoutSupervisionProof,descriptor))throw Error('Existing closeout intent has different historical supervision proof');return old;}
 if(descriptor){
  const jobs=store.state.coordination?.jobs?.filter(j=>j.key===key&&j.status!=='cancelled'),work=store.state.workLog?.find(w=>w.id===head);
  if(!head||pendingCleanup||jobs?.length!==1||!work)throw Error('Exact original closeout required for historical supervision proof');
  readCloseoutSupervisionProof(store,jobs[0],work,descriptor);
 }
 return store.transaction(()=>{const request=enqueueRequest(store,'reconcile-closeout',key,head);if(descriptor)request.closeoutSupervisionProof=descriptor;store.save();return request;});
}
