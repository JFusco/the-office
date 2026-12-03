import type { DailyCheckpoint, HarnessRequest } from '../../../src/shared';
import { workKey, type WorkRef } from '../../../src/contracts/work';
import type { Store } from '../../store/store';
import { holdReason } from '../../office/project-holds';
import { waitKey } from '../../incidents/repair/repair-wait';
import { checkpointActionId } from './receipt';
import { verifyNoCheckpointDispatch } from './dispatch';

export function verifyCheckpointInventory(store: Store, checkpoint: DailyCheckpoint, request?: HarnessRequest) {
    const { state, project } = store;
    const ids = new Set([checkpoint.id, checkpointActionId(checkpoint.id), ...(request ? [request.id] : [])]);
    const related = (id: string | undefined) => !!id && ids.has(id);
    const work = (ref: WorkRef | undefined) => ref?.projectId === project.id && related(ref.id);
    const coordination = state.coordination!;
    const repairs = coordination.repairWaits ?? {};
    verifyNoCheckpointDispatch(store, checkpoint);
    if (holdReason(project, checkpoint.id) || holdReason(project, checkpointActionId(checkpoint.id)) ||
        Object.keys(repairs).some(key => key === waitKey({ kind: 'checkpoint', id: checkpoint.id }) ||
            request && key === waitKey({ kind: 'reconciliation', id: request.id })))
        throw Error('A competing checkpoint hold prevents disposition');
    for (const run of state.maintenance?.runs ?? []) {
        const others = coordination.checkpoints.filter(row => row.id === run.checkpointId && row.runId === run.id);
        if (related(run.id) || related(run.checkpointId) || others.length !== 1 || others[0].id === checkpoint.id ||
            !(others[0].requestedAt > checkpoint.endedAt && run.requestedAt > checkpoint.endedAt))
            throw Error('A maintenance run belongs to or cannot be excluded from the checkpoint');
    }
    if (coordination.continuations?.some(row => related(row.checkpointId) || related(row.runId) || work(row.original) || work(row.repair)) ||
        coordination.requests?.some(row => row !== request && (related(row.id) || related(row.key) || related(row.head) ||
            related(row.checkpointDisposition?.intent.checkpointId))) ||
        coordination.jobs?.some(job => related(job.id) || related(job.key)) ||
        state.messages.some(message => related(message.id) || related(message.requestId) || related(message.actionId)) ||
        state.it?.investigations?.some(row => related(row.source.id) || related(row.source.requestId) || row.source.workerIds.some(related)) ||
        state.workLog?.some(row => related(row.id) || related(row.requestId) || related(row.originalId) || related(row.claimId)))
        throw Error('Related local work or follow-up prevents disposition');

    const effects = store.db.prepare('SELECT work_key,body FROM effects').all() as { work_key: string; body: string }[];
    for (const row of effects) {
        const effect = JSON.parse(row.body) as { work?: WorkRef; attemptId?: string; target?: string };
        if (!effect.work || workKey(effect.work) !== row.work_key)
            throw Error('An Effect cannot be attributed to its recorded work');
        if (work(effect.work) || related(effect.attemptId) || related(effect.target))
            throw Error('Related Effect history prevents checkpoint disposition');
    }
    const claims = store.db.prepare('SELECT work_key,body FROM work_claims').all() as { work_key: string; body: string }[];
    for (const row of claims) {
        const claim = JSON.parse(row.body) as { work?: WorkRef };
        if (!claim.work || workKey(claim.work) !== row.work_key)
            throw Error('A scheduler claim cannot be attributed to its recorded work');
        if (work(claim.work) && !(request && claim.work.kind === 'reconciliation' && claim.work.id === request.id))
            throw Error('Related claim history prevents checkpoint disposition');
    }
}
