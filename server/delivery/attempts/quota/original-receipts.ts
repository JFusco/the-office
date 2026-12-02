import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, WorkClaim, WorkTime } from '../../../../src/shared';
import { readOwnedSessionArtifact } from '../../../store/owned-artifact';
import type { Store } from '../../../store/store';

/** Compare the stopped run with the candidate, claim and native identity recorded before dispatch. */
export function readWriterReceipts(store: Store, job: TicketJob, work: WorkTime, claim: WorkClaim) {
    function read(name: string, limit: number) {
        const artifact = readOwnedSessionArtifact(store.dataRoot,work.id,name,limit);
        if ('reason' in artifact) throw new Error('Original writer receipt is unreadable: ' + name);
        try {
            const data = JSON.parse(artifact.text);
            if (data && typeof data === 'object' && !Array.isArray(data)) return {data, sha256:artifact.sha256};
        } catch { /* Raw JSON diagnostics may contain private receipt contents. */ }
        throw new Error('Invalid original writer receipt: ' + name);
    }
    const assignment = read('assignment.json',256*1024), identity = read('assignment-identity.json',8*1024);
    const a = assignment.data, i = identity.data;
    if (a.id !== work.id || a.claimId !== claim.id || !isDeepStrictEqual(a.work,claim.work) ||
        a.lane !== claim.lane || a.role !== work.role || a.stage !== work.stage ||
        a.scope?.repository !== store.project.repository || a.scope?.worktree !== job.worktree ||
        i.attemptId !== work.id || i.threadId !== work.sessionId || i.requestId !== job.id ||
        i.projectId !== store.project.id || i.role !== work.role || i.repository !== store.project.repository)
        throw new Error('Original writer assignment, native identity or accepted candidate changed');
    const completion = read('provider-completion.json',2*1024*1024), packet = completion.data, result = packet?.result;
    if (packet?.expectedSession !== work.id || result?.session_id !== work.id || result.type !== 'result' || result.is_error !== true ||
        result.terminal_reason !== 'api_error' || result.api_error_origin !== 'first_party' || result.api_error_status !== 429 ||
        result.api_error_type !== 'rate_limit_error' || result.api_error !== 'usage_limit_reached')
        throw new Error('Original Claude terminal receipt changed');
    return {assignment:a, result, at:packet.at, hashes:{assignment:assignment.sha256,identity:identity.sha256,completion:completion.sha256}};
}

export function requireAssignedCandidate(job: TicketJob, candidate: unknown) {
    if (!isDeepStrictEqual(candidate,{worktree:job.worktree,branch:job.branch,head:job.head || job.candidateBase}))
        throw new Error('Original writer assignment, native identity or accepted candidate changed');
}

export function originalQuotaReceipts(store: Store, job: TicketJob, work: WorkTime, claim: WorkClaim) {
    const packet = readWriterReceipts(store, job, work, claim);
    requireAssignedCandidate(job, packet.assignment.candidate);
    return packet.hashes;
}
