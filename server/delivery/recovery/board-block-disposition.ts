import { priorMove } from '../stopped-card/board-write';
import { blockedBoardId } from './board-block-history';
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
    if (!proof || !saved || proof.acceptedHead || saved.writerClaim || job.stage !== 'update-base' ||
        job.status !== 'working' && job.status !== 'queued' || job.head !== proof.head || job.pr !== proof.pr ||
        job.steps.length !== proof.stepCount || !job.stoppedCard || blockedBoardId(job) !== saved.id ||
        store.state.coordination?.jobs?.find(j => j.id === job.id) !== job) return false;
    if (!Array.isArray(store.state.workLog)) return false;
    try { assertNoBoardPreflightWriter(store, job, proof.dispatchAt); } catch { return false; }
    const claims = store.activeClaims(), assignment = currentAssignment()?.claim;
    const owns = (claim: typeof claims[number]) => {
        const subject = resolveDeliveryWork(store, claim.work);
        return subject.kind === 'job' && subject.job === job && (
            claim.work.kind === 'delivery' && claim.stage === 'update-base' ||
            subject.request?.action === 'reconcile-stopped-card' && subject.request.head === job.stoppedCard!.id);
    };
    if (mode === 'claim' && (!assignment || !claims.some(claim => isDeepStrictEqual(claim, assignment) && owns(claim)))) return false;
    if (mode === 'startup') {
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
        saved.refusal ??= reason;
        job.status = 'blocked';
        job.stop = structuredClone(saved.stop);
        job.detail = saved.detail;
    }, 'pm', job.key);
    return true;
}
