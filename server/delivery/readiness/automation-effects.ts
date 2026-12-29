import { boardMissRequest, missedBoardSettlement } from '../recovery/missed-board-settlement';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { workKey, type TicketJob } from '../../../src/shared';
import { redoEffects, settledRequest } from '../repairs/bot-redo/ledger';
import type { Store } from '../../store/store';

export class UnresolvedAutomationWrites extends Error {}

/** Ordinary jobs with an operator settlement must retain the same evidence through merge dispatch. */
export function guardBoardMerge(store: Store, job: TicketJob) {
    const request = boardMissRequest(store, job);
    if (!request && !job.baseBoardPreflight?.missed) return;
    const check = () => {
        const effect = request?.boardMiss && store.getEffect(request.boardMiss.effect);
        if (!effect || boardMissRequest(store, job) !== request || !job.baseBoardPreflight?.acceptedHead ||
            !missedBoardSettlement(store, job, effect)?.writer)
            throw Error('Original board settlement and accepted writer proof required before merge');
        // Preserve the existing exception for the current head's own unsent merge intent.
        assertAutomationEffects(store, job, true);
    };
    check();
    return check;
}

/**
 * Unsettled writes and conflicting preparations block this job, including bot redo requests on its PR from other
 * jobs. The current merge's own single Effect may be in preflight, and `activeEffectId` names the one unsent
 * preparation now being guarded. An attempted redo request is history only once a qualified replacement settled it.
 */
export function assertAutomationEffects(store: Store, job: TicketJob, currentMerge = false, activeEffectId?: string) {
    const refusal = automationEffectsRefusal(store, job, currentMerge, activeEffectId);
    if (refusal) throw refusal;
}

export function automationEffectsRefusal(store: Store, job: TicketJob, currentMerge = false, activeEffectId?: string) {
    const own = (store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { body: string }[]).map(row => JSON.parse(row.body));
    const rows = new Map([...own, ...(job.pr ? redoEffects(store, job.pr) : [])].map(e => [e.id, e]));
    const blockers = [...rows.values()].filter(e => e.status !== 'verified' && !(e.status === 'rejected' && !e.dispatchedAt) &&
        !(job.baseBoardPreflight?.acceptedHead && missedBoardSettlement(store, job, e)?.writer) &&
        !(currentMerge && !job.mergeAttempt && e.id === job.mergeIntentId && e.operation === 'github-merge' &&
            e.payload?.sha === job.head && !e.dispatchedAt && ['prepared', 'dispatching'].includes(e.status)) &&
        !(activeEffectId && e.id === activeEffectId && e.status === 'prepared' && !e.dispatchedAt) && !settledRequest(store, e));
    if (blockers.some(e => e.status !== 'prepared' || e.dispatchedAt) ||
        job.mergeAttempt && !job.mergeCommit || job.boardUpdates?.some(u => u.status !== 'verified') ||
        job.steps.some(s => hasUncertainEffects(s.stage, s.result)))
        return new UnresolvedAutomationWrites('Unresolved external writes require readback; no replay is authorized');
    if (job.steps.some(s => s.result.receipts.some(r => r.uncertain || !r.verified)))
        return Error('Unresolved external writes check requires a complete review receipt');
    if (blockers.length) return Error('Unresolved external writes guard found a conflicting automation intent that was prepared but never dispatched');
}
