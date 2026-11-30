import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import { digest, readArtifact } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { workKey, type TicketJob, type WorkClaim } from '../../../../src/shared';
import type { Store } from '../../../store/store';

/** Historical steps without a named worker must agree with the only original worker, claim and native result. */
export function dashboardWorkers(store: Store, job: TicketJob) {
    const { key, id } = job;
    const workers = (store.state.workLog || []).filter(w => w.ticket === key || w.requestId === id);
    const originals = workers.filter(w => w.requestId === id), worker = originals[0];
    const originalClaims = store.db.prepare('SELECT body FROM work_claims WHERE work_key=?').all(workKey({ projectId: store.project.id, kind: 'delivery', id })) as { body: string }[];
    const originalClaim = originalClaims.length === 1 && JSON.parse(originalClaims[0].body) as WorkClaim;
    const native = worker && completedExecution(store, worker) && readArtifact(store, resolve(store.dataRoot, 'sessions', worker.id, 'result.json'));
    const nativeResult = native && JSON.parse(native.bytes.toString()).result;
    const step = job.steps[0];
    if (originals.length !== 1 || worker.ticket !== key || worker.stage !== 'github-implement' || worker.role !== 'developer' ||
        worker.lane !== 'delivery' || worker.status !== 'blocked' || !native || step.workerId && step.workerId !== worker.id ||
        step.nativeResultSha256 && step.nativeResultSha256 !== digest(nativeResult) ||
        !originalClaim || originalClaim.id !== worker.claimId || originalClaim.status !== 'completed' || originalClaim.stage !== 'implement' ||
        originalClaim.work.kind !== 'delivery' || originalClaim.work.projectId !== store.project.id || originalClaim.work.id !== id ||
        originalClaim.lane !== 'delivery' || !originalClaim.endedAt || !isDeepStrictEqual(nativeResult, step.result) ||
        workers.some(w => !w.endedAt || ['running', 'stopping'].includes(w.status))) throw new Error('Original workers and their checkouts must be settled');
    return workers;
}
