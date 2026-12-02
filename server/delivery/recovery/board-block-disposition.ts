import { priorMove } from '../stopped-card/board-write';
import { blockedBoardId, completedBoardContinuation, historicalBlockDecision } from './board-block-history';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { holdReason } from '../../office/project-holds';
import { currentAssignment } from '../../workers/assignment-context';
import { resolveDeliveryWork } from '../harness/delivery-authority';
import { assertNoBoardPreflightWriter } from './board-preflight-history';

/** Restore only the pending, consumed episode. A dispatched writer or newer disposition has its own owner. */
export function restoreBlockedDecision(store: Store, job: TicketJob, reason: string, mode: 'claim' | 'startup' | 'waiting') {
    const proof = job.baseBoardPreflight, saved = proof?.blockedContinuation;
    if (job.stage !== 'update-base' || !job.stoppedCard || saved?.writerClaim ||
        job.status !== 'working' && job.status !== 'queued' || store.state.coordination?.jobs?.find(j => j.id === job.id) !== job) return false;
    const admitted = completedBoardContinuation(store, job), link = admitted?.boardBlockAdmission;
    const decision = historicalBlockDecision(job);
    const dispatchAt = proof?.dispatchAt ?? link?.dispatchAt ?? decision?.stop.at;
    if (admitted?.boardBlockWriterClaim || !decision || !dispatchAt || !Array.isArray(store.state.workLog) ||
        !admitted && (!proof || !saved || blockedBoardId(job) !== saved.id) ||
        proof && (job.head !== proof.head || job.pr !== proof.pr || proof.stepCount !== job.steps.length)) return false;
    try { assertNoBoardPreflightWriter(store, job, dispatchAt); } catch { return false; }
    const claims = store.activeClaims(), assignment = currentAssignment()?.claim;
    const owns = (claim: typeof claims[number], inFlightOnly = false) => {
        const subject = resolveDeliveryWork(store, claim.work);
        return subject.kind === 'job' && subject.job === job && (
            claim.work.kind === 'delivery' && claim.stage === 'update-base' ||
            subject.request?.action === 'reconcile-stopped-card' && subject.request.head === job.stoppedCard!.id &&
            !(inFlightOnly && subject.request.status === 'completed' && job.stoppedCard!.phase === 'released'));
    };
    if (mode === 'claim' && (!assignment || !claims.some(claim => isDeepStrictEqual(claim, assignment) && owns(claim)))) return false;
    const competing = () => claims.some(claim => {
        const subject = resolveDeliveryWork(store, claim.work);
        if (subject.kind === 'job' && admitted && subject.request === admitted && claim.id === link?.claim &&
            claim.stage === admitted.action && claim.status === 'running' && claim.lane === 'delivery') return false;
        if (subject.kind === 'job') return subject.job === job && !owns(claim);
        return subject.kind === 'unresolved' && (mode === 'waiting' ||
            claim.work.projectId === store.project.id && claim.work.kind === 'reconciliation' &&
            !!store.state.coordination?.requests?.some(r => r.id === claim.work.id && r.key === job.key));
    });
    if (mode === 'startup' && !(job.status === 'queued' && competing())) {
        const original = claims.filter(claim => owns(claim));
        if (original.length !== 1) return false;
        const subject = resolveDeliveryWork(store, original[0].work);
        const interruptedWriterGate = job.status === 'working' && original[0].work.kind === 'delivery';
        const interruptedReturn = job.status === 'queued' && subject.kind === 'job' && subject.request?.status === 'working' &&
            subject.request.action === 'reconcile-stopped-card' && !!priorMove(store, job, job.stoppedCard, true)?.dispatchedAt;
        if (!interruptedWriterGate && !interruptedReturn) return false;
    }
    if (mode === 'waiting' && (job.status !== 'queued' || claims.some(claim => owns(claim, true)) ||
        !holdReason(store.project, job.key) && !holdReason(store.project, `GH-${job.pr}`) && !competing() &&
        !store.state.workLog.some(w => w.requestId === job.id && ['running', 'stopping'].includes(w.status)))) return false;
    store.transition('board-continuation-refused', `${job.key}: Morgan retains the original ownership stop. ${reason}`, () => {
        if (saved) saved.refusal ??= reason;
        if (admitted) admitted.boardBlockRefusal ??= reason;
        job.status = 'blocked';
        job.stop = decision.stop;
        job.detail = decision.detail;
    }, 'pm', job.key);
    return true;
}
