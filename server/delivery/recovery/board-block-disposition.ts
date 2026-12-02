import { priorMove } from '../stopped-card/board-write';
import { blockedBoardId, completedBoardContinuation, historicalBlockDecision } from './board-block-history';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { holdReason } from '../../office/project-holds';
import { currentAssignment } from '../../workers/assignment-context';
import { assessDeliveryEligibility, resolveDeliveryWork } from '../harness/delivery-authority';
import { assertNoBoardPreflightWriter } from './board-preflight-history';

/** Restore only the pending, consumed episode. A dispatched writer or newer disposition has its own owner. */
export function restoreBlockedDecision(store: Store, job: TicketJob, reason: string, mode: 'claim' | 'startup' | 'waiting') {
    const proof = job.baseBoardPreflight, saved = proof?.blockedContinuation;
    if (job.stage !== 'update-base' || !job.stoppedCard || saved?.writerClaim ||
        job.status !== 'working' && job.status !== 'queued' || store.state.coordination?.jobs?.find(j => j.id === job.id) !== job) return false;
    const admitted = completedBoardContinuation(store, job), link = admitted?.boardBlockAdmission;
    const legacy = admitted && !link?.stop && !saved?.stop ? historicalBlockDecision(job) : undefined;
    const stop = link?.stop ?? saved?.stop ?? legacy?.stop, detail = link?.detail ?? saved?.detail ?? legacy?.detail;
    const dispatchAt = link?.dispatchAt ?? proof?.dispatchAt ?? legacy?.stop.at;
    if (admitted?.boardBlockWriterClaim || !stop || !detail || !dispatchAt || !Array.isArray(store.state.workLog) ||
        !admitted && (!proof || !saved || blockedBoardId(job) !== saved.id) ||
        proof && (job.head !== proof.head || job.pr !== proof.pr || proof.stepCount !== job.steps.length)) return false;
    try { assertNoBoardPreflightWriter(store, job, dispatchAt); } catch { return false; }
    const claims = store.activeClaims(), assignment = currentAssignment()?.claim;
    const owns = (claim: typeof claims[number]) => {
        const subject = resolveDeliveryWork(store, claim.work);
        return subject.kind === 'job' && subject.job === job && (
            claim.work.kind === 'delivery' && claim.stage === 'update-base' ||
            subject.request?.action === 'reconcile-stopped-card' && subject.request.head === job.stoppedCard!.id);
    };
    if (mode === 'claim' && (!assignment || !claims.some(claim => isDeepStrictEqual(claim, assignment) && owns(claim)))) return false;
    const competingAtStartup = mode === 'startup' && job.status === 'queued' && claims.some(claim => {
        const subject = resolveDeliveryWork(store, claim.work);
        if (subject.kind === 'job' && admitted && subject.request === admitted && claim.stage === admitted.action &&
            claim.lane === 'delivery') return false;
        if (subject.kind === 'job') return subject.job === job && !owns(claim);
        return subject.kind === 'unresolved' && claim.work.projectId === store.project.id && claim.work.kind === 'reconciliation' &&
            !!store.state.coordination?.requests?.some(r => r.id === claim.work.id && r.key === job.key);
    });
    if (mode === 'startup' && !competingAtStartup) {
        const original = claims.filter(owns);
        if (original.length !== 1) return false;
        const subject = resolveDeliveryWork(store, original[0].work);
        const interruptedWriterGate = job.status === 'working' && original[0].work.kind === 'delivery';
        const interruptedReturn = job.status === 'queued' && subject.kind === 'job' && subject.request?.status === 'working' &&
            subject.request.action === 'reconcile-stopped-card' && !!priorMove(store, job, job.stoppedCard, true)?.dispatchedAt;
        if (!interruptedWriterGate && !interruptedReturn) return false;
    }
    if (mode === 'waiting' && (job.status !== 'queued' || claims.some(owns) ||
        !holdReason(store.project, job.key) && !holdReason(store.project, `GH-${job.pr}`) && !assessDeliveryEligibility(store, job).conflicts.length)) return false;
    store.transition('board-continuation-refused', `${job.key}: Morgan retains the original ownership stop. ${reason}`, () => {
        if (saved) saved.refusal ??= reason;
        if (admitted) admitted.boardBlockRefusal ??= reason;
        job.status = 'blocked';
        job.stop = structuredClone(stop);
        job.detail = detail;
    }, 'pm', job.key);
    return true;
}
