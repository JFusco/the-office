import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { reviewedImplementer } from './reviewed-implementer';
import { originalQuotaReceipts } from './original-receipts';
import { ownedPath, terminationObservation } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { writerRestarted } from '../restart-writer';

const outputs = ['result.json','unaccepted-result.json','completed-output.json','execution-completion.json','output-error.json'];
const writer = (row: WorkTime) => ['github-implement','github-update-base','github-scope-repair'].includes(row.stage);

/** Establish the exact retired subject and its read authority before considering any replay. */
export function quotaObserver(store: Store, job: TicketJob, work: WorkTime) {
    const marked = work.provider === 'codex' ? work.quotaWriter : work.provider === 'claude' &&
        work.quotaRefusal?.worker === work.id && work.quotaRefusal.project === store.project.id && work.sessionId === work.id;
    if (!marked || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(work.id) || work.role !== 'developer' ||
        work.ticket !== job.key || work.requestId !== job.id || work.stage !== 'github-' + job.stage ||
        ['running','stopping'].includes(work.status) || !work.endedAt || work.lane !== 'delivery' || !work.claimId ||
        !['implement','update-base'].includes(job.stage) || !['blocked','interrupted'].includes(job.status) ||
        job.quotaAdoption || job.steps.some(step => step.workerId === work.id))
        throw new Error('The marked original worker and stopped job do not match');
    const workers = store.state.workLog?.filter(w => w.requestId === job.id && writer(w)) ?? [];
    if (workers.at(-1) !== work || workers.filter(w => w.claimId === work.claimId).length !== 1 ||
        workers.some(w => w !== work && !job.steps.some(s => s.workerId === w.id) && !writerRestarted(job,w.id) && w.failure?.dispatched !== false &&
            !reviewedImplementer(store,job,w)) ||
        store.state.coordination?.jobs?.some(j => j !== job && j.key === job.key && !['cancelled','completed'].includes(j.status)) ||
        store.state.coordination?.requests?.some(r => r.key === job.key && (r.head === work.id || ['working','queued'].includes(r.status))) ||
        store.state.it?.investigations?.some(i => (i.source.requestId === job.id || i.source.workerIds?.includes(work.id)) && ['queued','working'].includes(i.status)))
        throw new Error('A competing writer, investigation or recovery owns this ticket');
    const assessment = assessDeliveryEligibility(store,job);
    if (assessment.blockers.some(b => !['Original incomplete worker needs readback','Original quota writer needs result readback'].includes(b))) throw new Error(assessment.blockers.join('; '));
    const now = store.clock.now();
    if (repairFreeze(store.state,{kind:'delivery',id:job.id},now,freezeReads(store,now))) throw new Error('A repair wait covers this writer');
    const claim = retiredStageClaim(store,job,job.stage,work.claimId);
    terminationObservation(store,work);
    return {claim,worker:structuredClone(work),job:structuredClone(job)};
}

/** Only a proven refusal with no tool use, partial output or conflicting repair may be adopted or restarted. */
export function quotaOriginal(store: Store, job: TicketJob, work: WorkTime) {
    const original = quotaObserver(store,job,work);
    if (work.quotaRefusal?.replaySafe !== true || job.stoppedCard)
        throw new Error('Original writer has unresolved work, authority, or completion evidence');
    requireEmptyWriter(store, job, work);
    const receipts = originalQuotaReceipts(store,job,work,original.claim);
    return {...original,receipts};
}

/** A necessary condition for either route. This check alone never authorizes a replay. */
export function requireEmptyWriter(store: Store, job: TicketJob, work: WorkTime) {
    if (work.provider !== 'claude' || !['failed','interrupted'].includes(work.status) ||
        work.executionStatus || work.failure?.dispatched !== true || job.parked ||
        job.prMetadataRepair || job.repairCycle ||
        job.mergeAttempt || job.prerequisites?.length || !job.worktree || !job.branch || !job.admittedAssignees?.length ||
        !/^[a-f0-9]{40}$/.test(job.head || job.candidateBase || '') || job.steps.some(s => s.result.receipts.some(r => !r.verified || r.uncertain)) ||
        job.writerRestartDeclined?.workId === work.id || Object.values(job.releaseMarkerReturns ?? {}).some(r => r.status === 'pending'))
        throw new Error('Original writer has unresolved work, authority, or completion evidence');
    const dir = resolve(store.dataRoot,'sessions',work.id);
    ownedPath(store,dir);
    const files = readdirSync(dir);
    if (!files.includes('provider-completion.json') || files.some(file => outputs.includes(file)))
        throw new Error('Original provider evidence is incomplete or a saved result needs acceptance');
}

export function sameQuotaOriginal(store: Store, job: TicketJob, work: WorkTime, before: ReturnType<typeof quotaOriginal>) {
    try { return isDeepStrictEqual(before,quotaOriginal(store,job,work)); }
    catch { return false; }
}
