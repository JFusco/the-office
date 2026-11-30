import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, WorkClaim, WorkTime } from '../../../../src/shared';
import { readOwnedSessionArtifact } from '../../../store/owned-artifact';
import type { Store } from '../../../store/store';

/** Compare the stopped run with the candidate, claim and native identity recorded before dispatch. */
export function originalQuotaReceipts(store: Store, job: TicketJob, work: WorkTime, claim: WorkClaim) {
    function read(name: string, limit: number) {
        const artifact = readOwnedSessionArtifact(store.dataRoot,work.id,name,limit);
        if ('reason' in artifact) throw new Error('Original writer receipt is unreadable: ' + name);
        return {data:JSON.parse(artifact.text),sha256:artifact.sha256};
    }
    const assignment = read('assignment.json',256*1024), identity = read('assignment-identity.json',8*1024);
    const a = assignment.data, i = identity.data;
    if (a.id !== work.id || a.claimId !== claim.id || !isDeepStrictEqual(a.work,claim.work) ||
        a.lane !== claim.lane || a.role !== work.role || a.stage !== work.stage ||
        a.scope?.repository !== store.project.repository || a.scope?.worktree !== job.worktree ||
        !isDeepStrictEqual(a.candidate,{worktree:job.worktree,branch:job.branch,head:job.head || job.candidateBase}) ||
        i.attemptId !== work.id || i.threadId !== work.sessionId || i.requestId !== job.id ||
        i.projectId !== store.project.id || i.role !== work.role || i.repository !== store.project.repository)
        throw new Error('Original writer assignment, native identity or accepted candidate changed');
    const completion = read('provider-completion.json',2*1024*1024), packet = completion.data, result = packet?.result;
    if (packet?.expectedSession !== work.id || result?.session_id !== work.id || result.type !== 'result' || result.is_error !== true ||
        result.terminal_reason !== 'api_error' || result.api_error_origin !== 'first_party' || result.api_error_status !== 429 ||
        result.api_error_type !== 'rate_limit_error' || result.api_error !== 'usage_limit_reached')
        throw new Error('Original Claude terminal receipt changed');
    return {assignment:assignment.sha256,identity:identity.sha256,completion:completion.sha256};
}
