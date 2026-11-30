import { z } from 'zod';
import { resolve } from 'node:path';
import { artifact } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { currentAssignment } from '../../../workers/assignment-context';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob, HarnessRequest } from '../../../../src/shared';

export const diagnosisAssessment = z.object({
    packet: z.string().regex(/^[0-9a-f]{64}$/), outcome: z.enum(['confirmed', 'blocked']),
    summary: z.string().trim().min(1).max(6000),
}).strict();
export const diagnosisReaderStage = 'repair-diagnosis-readback';

/** Select the live worker row again at commitment, including its receipt, reserved claim and owning request. */
export function reservedDiagnosisReader(store: Store, job: TicketJob, request: HarnessRequest) {
    const reservation = job.diagnosisReadback!;
    const readers = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === diagnosisReaderStage) || [];
    const reader = readers[0];
    if (readers.length !== 1 || reader.role !== 'lead' || reader.claimId !== reservation.claim || !completedExecution(store, reader))
        throw new Error('The reserved independent reader needs a completed execution receipt');
    const proof = continuationWorkerProof(store, job, reader, true, job.worktree, 'reconciliation');
    const originalRequest = store.state.coordination!.requests?.find(r => r.id === reservation.request);
    if (proof.assignment.work.id !== reservation.request || originalRequest?.action !== request.action ||
        originalRequest.key !== job.key || originalRequest.head !== request.head)
        throw new Error('The reader belongs to another reconciliation request');
    const row = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(reservation.claim) as { body: string } | undefined;
    const readerClaim = row && JSON.parse(row.body);
    if (!readerClaim || readerClaim.id !== reservation.claim || readerClaim.work.kind !== 'reconciliation' ||
        readerClaim.work.id !== reservation.request || readerClaim.work.projectId !== store.project.id || readerClaim.lane !== 'delivery' ||
        !['running', 'completed', 'interrupted'].includes(readerClaim.status) ||
        readerClaim.status === 'running' && readerClaim.id !== currentAssignment()!.claim.id)
        throw new Error('The reserved reader claim cannot be reconciled');
    const verdict = diagnosisAssessment.parse(proof.result);
    if (verdict.packet !== reservation.packet) throw new Error('The reader assessed a different diagnosis packet');
    const completion = artifact(store, resolve(store.dataRoot, 'sessions', reader.id, 'execution-completion.json'));
    return { reader: reader.id, worker: proof.worker, files: [...proof.files, completion], claim: readerClaim, verdict };
}
