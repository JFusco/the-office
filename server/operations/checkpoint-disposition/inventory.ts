import type { DailyCheckpoint, HarnessRequest } from '../../../src/shared';
import { workKey, type EffectIntent, type WorkClaim, type WorkRef } from '../../../src/contracts/work';
import { subjectKey } from '../../../src/contracts/incidents';
import type { Store } from '../../store/store';
import { holdReason } from '../../office/project-holds';
import { waitKey } from '../../incidents/repair/repair-wait';
import { checkpointActionId, instant } from './receipt';
import { verifyDispositionDispatch, verifyNoCheckpointDispatch, verifyOwnAdmission } from './dispatch';
import { verifyAdmissionInventory } from './admission-inventory';

export function verifyCheckpointInventory(store: Store, checkpoint: DailyCheckpoint, request?: HarnessRequest, applying = false) {
    const { state, project } = store;
    verifyNoCheckpointDispatch(store, checkpoint);
    if (request) verifyOwnAdmission(store, 'request', request.id, request.requestedAt);
    const currentClaim = request && verifyDispositionDispatch(store, request, applying);
    const actionId = checkpointActionId(checkpoint.id);
    const ids = new Set([checkpoint.id, actionId, ...(request ? [request.id] : []), ...(currentClaim ? [currentClaim.id] : [])]);
    const related = (id: string | undefined) => !!id && ids.has(id);
    const work = (ref: WorkRef | undefined) => ref?.projectId === project.id && related(ref.id);
    const subjects = new Set([
        subjectKey({ projectId: project.id, kind: 'checkpoint', id: checkpoint.id }),
        ...(request ? [subjectKey({ projectId: project.id, kind: 'reconciliation', id: request.id })] : []),
    ]);
    const relatedRepair = (subject: string | undefined) => !!subject && subjects.has(subject);
    const coordination = state.coordination!;
    const repairs = coordination.repairWaits ?? {};
    if (holdReason(project, checkpoint.id) || holdReason(project, actionId) || (request && holdReason(project, request.id)) ||
        Object.keys(repairs).some(key => key === waitKey({ kind: 'checkpoint', id: checkpoint.id }) ||
            request && key === waitKey({ kind: 'reconciliation', id: request.id })))
        throw Error('A competing checkpoint hold prevents disposition');
    const afterEpisode = (at: string) => instant.safeParse(at).success && at > checkpoint.endedAt;
    for (const run of state.maintenance?.runs ?? []) {
        const others = coordination.checkpoints.filter(row => row.id === run.checkpointId && row.runId === run.id);
        if (related(run.id) || related(run.checkpointId) || others.length !== 1 || others[0].id === checkpoint.id ||
            !afterEpisode(others[0].requestedAt) || !afterEpisode(run.requestedAt))
            throw Error('A maintenance run belongs to or cannot be excluded from the checkpoint');
    }
    if (coordination.continuations?.some(row => related(row.id) || related(row.checkpointId) || related(row.runId) ||
            related(row.nativeRunId) || work(row.original) || work(row.repair)) ||
        coordination.requests?.some(row => row !== request && (related(row.id) || related(row.key) || related(row.head) ||
            related(row.checkpointDisposition?.intent.checkpointId) || relatedRepair(row.repairResume?.subject))) ||
        state.deliveryQueue?.some(row => related(row.id) || related(row.key) || relatedRepair(row.repairResume?.subject)) ||
        coordination.jobs?.some(job => related(job.id) || related(job.key)) ||
        state.messages.some(message => related(message.id) || related(message.requestId) || related(message.actionId)) ||
        state.it?.investigations?.some(row => related(row.source.id) || related(row.source.requestId) || row.source.workerIds.some(related)) ||
        state.workLog?.some(row => related(row.id) || related(row.requestId) || related(row.originalId) || related(row.claimId)))
        throw Error('Related local work or follow-up prevents disposition');

    const effects = ledger(store, 'effects', (row, effect: EffectIntent) => {
        if (!effect.work || workKey(effect.work) !== row.work_key || effect.id !== row.id || effect.status !== row.status)
            throw Error('An Effect cannot be attributed to its recorded work');
        if (typeof effect.attemptId !== 'string' || !effect.attemptId || effect.attemptId.trim() !== effect.attemptId)
            throw Error('A retained Effect attempt identity is unreadable');
        if (work(effect.work) || related(effect.id) || related(effect.attemptId) || related(effect.target))
            throw Error('Related Effect history prevents checkpoint disposition');
        return effect;
    });
    const claims = ledger(store, 'work_claims', (row, claim: WorkClaim) => {
        if (!claim.work || workKey(claim.work) !== row.work_key || claim.id !== row.id || claim.status !== row.status)
            throw Error('A scheduler claim cannot be attributed to its recorded work');
        if (claim.id !== currentClaim?.id && (work(claim.work) || related(claim.id)))
            throw Error('Related claim history prevents checkpoint disposition');
        return claim;
    });
    verifyAdmissionInventory(store, checkpoint.requestedAt, effects, claims);
}

type LedgerRow = { id: string; work_key: string; status: string; body: string };

function ledger<T>(store: Store, table: 'effects' | 'work_claims', verify: (row: LedgerRow, body: T) => T): T[] {
    const rows = store.db.prepare(`SELECT id,work_key,status,body FROM ${table}`).all() as LedgerRow[];
    return rows.map(row => verify(row, JSON.parse(row.body) as T));
}
