import { z } from 'zod';
import { digest } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { currentAssignment } from '../../../workers/assignment-context';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { readDiagnosis } from './read-diagnosis';
import { verifyDiagnosisCandidate } from './verify-candidate';
import type { HarnessRequest } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

const assessment = z.object({
    packet: z.string().regex(/^[0-9a-f]{64}$/), outcome: z.enum(['confirmed', 'blocked']),
    summary: z.string().trim().min(1).max(6000),
}).strict();
const stage = 'repair-diagnosis-readback';

/** Reconcile one historical diagnosis. Only the normal update-base stage can dispatch Alex. */
export async function reconcileDiagnosis(delivery: GitHubDelivery, request: HarnessRequest) {
    const { store } = delivery;
    const job = delivery.jobs.find(j => j.key === request.key && j.status !== 'cancelled');
    if (!request.head || !job || !(job.diagnosisReadback?.original === request.head || job.stage === 'review' && job.steps.at(-1)?.stage === 'repair-diagnosis'))
        return false;
    const prior = job.diagnosisReadback;
    if (prior?.original !== undefined && prior.original !== request.head) throw new Error('A different original diagnosis owns this recovery');
    if (prior?.verdict === 'confirmed') return true;
    if (prior?.verdict === 'blocked') throw new Error('Sam held the diagnosis on the revalidated inputs');

    const before = await verifyDiagnosisCandidate(delivery, job);
    const original = readDiagnosis(store, job, request);
    const fingerprint = digest([original.digest, before]);
    const claim = currentAssignment()!.claim;
    const packet = () => {
        const current = readDiagnosis(store, job, request);
        if (current.digest !== original.digest || job.diagnosisReadback?.packet !== fingerprint ||
            job.diagnosisReadback.original !== request.head) throw new Error('The saved diagnosis, human inputs, or original evidence changed');
        return current;
    };
    let reservation = job.diagnosisReadback;
    if (!reservation) {
        reservation = { original: request.head, request: request.id, claim: claim.id, packet: fingerprint, input: original.packet.input };
        job.diagnosisReadback = reservation;
        store.save(); // The reservation survives an interruption before or during the one permitted reader.
        const prompt = `As Sam, independently revalidate this saved repair diagnosis against today's human instructions and the exact candidate.
Read the original review, diagnosis, named diagnostic files, current evidence and current issue contents. Verify substantive applicability of the proposed change and validation for ALL selected findings, with EVERY advisory retained for later independent review. Verify the current human scope permits this source repair. A changed or unsupported diagnosis must be blocked. This is read-only. No source changes, provider writes, ticket changes, nested workers or publication. Confirm only the proposed repair strategy, never source or release readiness.
Return the exact packet hash ${fingerprint} and your reason. Current inputs, original execution receipts and retained diagnosis: ${JSON.stringify({ ...original.packet, provider: before })}`;
        await delivery.engine.agents.run('lead', prompt, assessment, {
            readOnly: true, cwd: job.worktree, stage, ticket: job.key, requestId: job.id,
        });
    }
    packet();
    const readers = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === stage) || [];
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
        readerClaim.status === 'running' && readerClaim.id !== claim.id)
        throw new Error('The reserved reader claim cannot be reconciled');
    const verdict = assessment.parse(proof.result);
    if (verdict.packet !== fingerprint) throw new Error('The reader assessed a different diagnosis packet');
    const after = await verifyDiagnosisCandidate(delivery, job);
    if (digest(after) !== digest(before)) throw new Error('The remote target or issue changed during diagnosis');
    store.transaction(() => {
        const current = packet();
        if (!completedExecution(store, reader) || digest(continuationWorkerProof(store, job, reader, true, job.worktree, 'reconciliation').result) !== digest(proof.result))
            throw new Error('The independent diagnosis read-back changed');
        reservation.reader = reader.id;
        reservation.verdict = verdict.outcome;
        reservation.summary = verdict.summary;
        if (verdict.outcome === 'confirmed') {
            job.repairCycle = current.revised;
            job.stage = 'update-base';
            job.status = 'queued';
            job.detail = 'Sam revalidated the retained diagnosis on current inputs. Alex owns the bounded revised repair.';
        }
        store.save();
    });
    if (verdict.outcome === 'blocked') throw new Error('Sam held the revalidated diagnosis: ' + verdict.summary);
    return true;
}
