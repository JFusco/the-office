import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { currentAssignment } from '../../../workers/assignment-context';
import { completedExecution } from '../../../workers/worker-completion';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { artifact, digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob, HarnessRequest } from '../../../../src/shared';
import type { originalCase } from './original';

export const readerStage = 'qa-case-attestation';
const sha = z.string().regex(/^[a-f0-9]{64}$/);
const commit = z.string().regex(/^[a-f0-9]{40}$/);
const text = z.string().trim().min(1).max(3000);
const assessment = z.object({ id:text, sha256:sha, supported:z.boolean(), reason:text }).strict();
export const caseAssessment = z.object({ packet:sha, caseId:text, caseSha256:sha, criterionId:text.nullable(), head:commit, parent:commit,
    control:assessment, checks:z.array(assessment).length(2), outcome:z.enum(['confirmed','blocked']), summary:text }).strict();

/** Bind the attestation to the exact reserved claim. An incomplete or missing reserved worker stays held on restart. */
export function readCaseAssessment(store: Store, job: TicketJob, request: HarnessRequest, original: ReturnType<typeof originalCase>) {
    const reserved = job.qaCaseReadback!, selected = request.qaCaseSelection!;
    const rows = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === readerStage) || [];
    const reader = rows[0];
    if (rows.length !== 1 || reader.role !== 'qa' || reader.claimId !== reserved.claim ||
        !['completed','blocked'].includes(reader.status) || !completedExecution(store,reader))
        throw new Error('The one reserved Riley read-back has no verifiable completed response');
    const proof = continuationWorkerProof(store,job,reader,true,job.worktree,'reconciliation');
    const first = store.state.coordination?.requests?.find(r => r.id === reserved.request);
    const row = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(reserved.claim) as {body:string}|undefined;
    const claim = row && JSON.parse(row.body);
    if (!claim || claim.id !== reserved.claim || claim.stage !== request.action || claim.lane !== 'delivery' ||
        !isDeepStrictEqual(claim.work,proof.assignment.work) || proof.assignment.work.id !== reserved.request ||
        !['running','completed','interrupted'].includes(claim.status) || claim.status === 'running' && claim.id !== currentAssignment()?.claim.id ||
        first?.action !== request.action || first.key !== job.key || first.head !== request.head ||
        !isDeepStrictEqual(first.qaCaseSelection,selected)) throw new Error('Riley belongs to another claim or selection');
    const verdict = caseAssessment.parse(proof.result);
    if (verdict.packet !== reserved.packet || verdict.caseId !== selected.caseId || verdict.caseSha256 !== digest(original.qaCase) ||
        verdict.criterionId !== original.qaCase.criterionId || verdict.head !== job.head || verdict.parent !== selected.parent ||
        ![verdict.control,...verdict.checks].every((v,i) => {
            const expected = [selected.control,...selected.checks][i];
            return v.id === expected.id && v.sha256 === expected.sha256 && (verdict.outcome === 'blocked' || v.supported);
        })) throw new Error('The saved Riley assessment does not verify the selected comparison and both receipts');
    const completion = artifact(store,resolve(store.dataRoot,'sessions',reader.id,'execution-completion.json'));
    return { id:reader.id, verdict, proof:digest([proof,completion]) };
}
